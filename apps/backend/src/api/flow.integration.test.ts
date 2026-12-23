import type { ApiAuth } from "s-private-backend/api/types";
import * as schemas from "@s-hirano-ist/s-api-contracts/schemas";
import { createPrismaClient } from "@s-hirano-ist/s-database";
import { extendDatabase } from "@s-hirano-ist/s-infrastructure/database";
import { createMobileChunkStore } from "@s-hirano-ist/s-infrastructure/mobile/s3-chunk-store";
import { createBooksStorageService } from "@s-hirano-ist/s-infrastructure/shared/books-storage-service";
import { createImagesStorageService } from "@s-hirano-ist/s-infrastructure/shared/images-storage-service";
import { tenantContext } from "@s-hirano-ist/s-infrastructure/shared/tenant-context";
import { applyTenantFilter } from "@s-hirano-ist/s-infrastructure/shared/tenant-filter";
import { createObjectStorageClient } from "@s-hirano-ist/s-storage";
import { randomUUID } from "node:crypto";
import { createApiApp } from "s-private-backend/api/app";
import { createApiServices } from "s-private-backend/api/composition";
import { afterAll, beforeAll, describe, expect, test, vi } from "vitest";

const url = process.env.TEST_DATABASE_URL;
const enabled = !!url && process.env.TEST_UPLOAD_INTEGRATION === "1";
if (url && !["localhost", "127.0.0.1"].includes(new URL(url).hostname))
	throw new Error("Local database required");
const client = createPrismaClient(
	url ?? "postgresql://root@127.0.0.1:26257/issue2951?sslmode=disable",
);
const owner = `http-flow-${randomUUID()}`;
const bucket = `issue2951-http-${randomUUID()}`;
const png = Buffer.from(
	"iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAEElEQVR4AQEFAPr/AP8AAP8FAAH/+lyI0QAAAABJRU5ErkJggg==",
	"base64",
);
const minio = enabled
	? createObjectStorageClient({
			endpoint: "http://127.0.0.1:9000",
			region: "us-east-1",
			forcePathStyle: true,
			accessKeyId: process.env.MINIO_ROOT_USER ?? "",
			secretAccessKey: process.env.MINIO_ROOT_PASSWORD ?? "",
		})
	: null;
const reporter = { captureException: vi.fn() };
function appFixture() {
	if (!minio) throw new Error("Integration storage is disabled");
	const database = extendDatabase(
		client,
		(model, operation, args) =>
			applyTenantFilter(model, operation, args, tenantContext.getStore()),
		() => {},
	);
	const services = createApiServices({
		flushReports: async () => true,
		database,
		chunks: createMobileChunkStore(minio, bucket),
		storage: {
			images: createImagesStorageService(minio, bucket),
			books: createBooksStorageService(minio, bucket),
		},
		eventDispatcher: {
			async dispatch() {
				throw new Error("Expected notification failure after commit");
			},
		},
		reporter,
		push: {},
		searchVectors: async (query) => ({ query, results: [], totalResults: 0 }),
	});
	const auth: ApiAuth = {
		authenticateBearer: async (incoming) =>
			incoming.headers.get("authorization") === "Bearer foreign"
				? "foreign"
				: owner,
		getWebSession: async () => ({ session: null }),
		isTrustedOrigin: () => false,
		reportError: reporter.captureException,
	};
	return createApiApp(
		auth,
		services.reads,
		services.rssReads,
		services.mutations,
	);
}
function request(
	app: ReturnType<typeof appFixture>,
	path: string,
	method = "GET",
	body?: unknown,
	token = "test-owner",
) {
	return app.request(`/api/v1${path}`, {
		method,
		headers: {
			authorization: `Bearer ${token}`,
			...(body === undefined ? {} : { "content-type": "application/json" }),
		},
		...(body === undefined ? {} : { body: JSON.stringify(body) }),
	});
}
async function expectContent(
	app: ReturnType<typeof appFixture>,
	domain: "articles" | "notes" | "images" | "books",
	expected: { id: string }[],
	query = "",
	token = "test-owner",
) {
	const page = await request(
		app,
		`/${domain}${query}`,
		"GET",
		undefined,
		token,
	);
	const count = await request(
		app,
		`/${domain}/count${query}`,
		"GET",
		undefined,
		token,
	);
	expect(page.status).toBe(200);
	expect(count.status).toBe(200);
	const data =
		domain === "articles"
			? expected.map((record) =>
					Object.assign({}, record, { categoryName: "integration" }),
				)
			: expected;
	expect(await page.json()).toMatchObject({
		data,
		totalCount: expected.length,
	});
	expect(await count.json()).toEqual({ count: expected.length });
}
async function createText(
	app: ReturnType<typeof appFixture>,
	domain: "articles" | "notes",
) {
	const operationId = randomUUID();
	const input =
		domain === "articles"
			? {
					operationId,
					title: operationId,
					url: `https://example.com/${operationId}`,
					category: "integration",
					quote: "quote",
				}
			: { operationId, title: operationId, markdown: "# Body" };
	const response = await request(app, `/${domain}`, "POST", input);
	expect(response.status).toBe(201);
	const result = schemas.createResultSchema.parse(await response.json());
	const replay = await request(app, `/${domain}`, "POST", input);
	expect(replay.status).toBe(201);
	expect(await replay.json()).toEqual(result);
	expect(
		(await request(app, `/${domain}`, "POST", { ...input, title: "changed" }))
			.status,
	).toBe(409);
	expect(
		(await request(app, `/${domain}`, "POST", input, "foreign")).status,
	).toBe(404);
	return result;
}
async function createMedia(
	app: ReturnType<typeof appFixture>,
	domain: "images" | "books",
) {
	const operationId = randomUUID();
	const input = {
		operationId,
		domain,
		contentType: "image/png",
		fileSize: png.byteLength,
		metadata:
			domain === "images"
				? { filename: "image.png" }
				: {
						filename: "cover.png",
						isbn: "9784873119038",
						title: "Book",
						rating: 3,
						tags: ["a,b", "c"],
					},
	};
	const start = await request(app, "/uploads", "POST", input);
	expect(start.status).toBe(200);
	const session = schemas.uploadSessionSchema.parse(await start.json());
	expect(
		(await request(app, `/uploads/${session.uploadId}/complete`, "POST"))
			.status,
	).toBe(409);
	const chunk = await app.request(
		`/api/v1/uploads/${session.uploadId}/chunks/0`,
		{
			method: "PUT",
			headers: {
				authorization: "Bearer test-owner",
				"content-type": "application/octet-stream",
			},
			body: png,
		},
	);
	expect(chunk.status).toBe(200);
	const completion = await request(
		app,
		`/uploads/${session.uploadId}/complete`,
		"POST",
	);
	expect(completion.status).toBe(201);
	const result = schemas.createResultSchema.parse(await completion.json());
	const replay = await request(
		app,
		`/uploads/${session.uploadId}/complete`,
		"POST",
	);
	expect(replay.status).toBe(201);
	expect(await replay.json()).toEqual(result);
	expect(
		(await request(app, `/uploads/${session.uploadId}`, "DELETE")).status,
	).toBe(409);
	expect(
		(
			await request(
				app,
				`/uploads/${session.uploadId}`,
				"GET",
				undefined,
				"foreign",
			)
		).status,
	).toBe(404);
	const original = await request(
		app,
		`/media/${domain}/${result.resource.id}/original`,
	);
	expect(original.status).toBe(200);
	expect(Buffer.from(await original.arrayBuffer())).toEqual(png);
	const thumbnail = await request(
		app,
		`/media/${domain}/${result.resource.id}/thumbnail`,
	);
	expect(thumbnail.status).toBe(200);
	expect(thumbnail.headers.get("content-type")).toBe("image/webp");
	return result;
}
function create(
	app: ReturnType<typeof appFixture>,
	domain: "articles" | "notes" | "images" | "books",
) {
	if (domain === "articles" || domain === "notes")
		return createText(app, domain);
	return createMedia(app, domain);
}

async function setStatus(
	domain: "articles" | "notes" | "images" | "books",
	id: string,
	status: "UNEXPORTED" | "LAST_UPDATED" | "EXPORTED",
) {
	const where = { id };
	const data = { status };
	switch (domain) {
		case "articles":
			await client.article.update({ where, data });
			return;
		case "notes":
			await client.note.update({ where, data });
			return;
		case "images":
			await client.image.update({ where, data });
			return;
		case "books":
			await client.book.update({ where, data });
			break;
	}
}
async function mediaKeys(
	domain: "articles" | "notes" | "images" | "books",
	id: string,
) {
	let path: string | null = null;
	if (domain === "images")
		path = (await client.image.findUniqueOrThrow({ where: { id } })).path;
	if (domain === "books")
		path = (await client.book.findUniqueOrThrow({ where: { id } })).imagePath;
	return path
		? [`${domain}/original/${path}`, `${domain}/thumbnail/${path}`]
		: [];
}
async function storedObjects() {
	if (!minio) throw new Error("Integration storage required");
	return minio.listObjects(bucket, "");
}

beforeAll(async () => {
	if (minio) await minio.createBucket(bucket);
});
afterAll(async () => {
	if (enabled && minio) {
		const objects = await minio.listObjects(bucket, "");
		if (objects.length > 0)
			await Promise.all(objects.map((key) => minio.removeObject(bucket, key)));
		await minio.deleteBucket(bucket);
		await client.article.deleteMany({ where: { userId: owner } });
		await client.note.deleteMany({ where: { userId: owner } });
		await client.image.deleteMany({ where: { userId: owner } });
		await client.book.deleteMany({ where: { userId: owner } });
		await client.category.deleteMany({ where: { userId: owner } });
		await client.mediaDeletion.deleteMany({ where: { userId: owner } });
		await client.mobileUpload.deleteMany({ where: { userId: owner } });
		await client.mobileOperation.deleteMany({ where: { userId: owner } });
		await client.mobileSyncChange.deleteMany({ where: { userId: owner } });
		await client.mobileSyncVersion.deleteMany({ where: { userId: owner } });
	}
	await client.$disconnect();
});
describe.skipIf(!enabled)(
	"real HTTP → Application → CockroachDB/MinIO → HTTP flow",
	() => {
		test.each(["articles", "notes", "images", "books"] as const)(
			"%s commits, replays, reads, syncs and deletes even when notification delivery fails",
			async (domain) => {
				const app = appFixture();
				const head = schemas.syncHeadSchema.parse(
					await (await request(app, "/sync/head")).json(),
				);
				const result = await create(app, domain);
				expect(
					(
						await client.mobileOperation.findUniqueOrThrow({
							where: { id: result.operationId },
						})
					).status,
				).toBe("SUCCEEDED");
				expect(
					(await request(app, `/${domain}/${result.resource.id}`)).status,
				).toBe(200);
				expect(
					(
						await request(
							app,
							`/${domain}/${result.resource.id}`,
							"GET",
							undefined,
							"foreign",
						)
					).status,
				).toBe(404);
				await expectContent(app, domain, [{ id: result.resource.id }]);
				await expectContent(app, domain, [], "", "foreign");
				const changes = schemas.changesPageSchema.parse(
					await (
						await request(
							app,
							`/sync/changes?cursor=${encodeURIComponent(head.cursor)}`,
						)
					).json(),
				);
				expect(changes.data.map((change) => change.action)).toContain("upsert");
				expect(
					(await request(app, `/${domain}/${result.resource.id}`, "DELETE"))
						.status,
				).toBe(204);
				expect(
					(await request(app, `/${domain}/${result.resource.id}`)).status,
				).toBe(404);
				expect(reporter.captureException).toHaveBeenCalled();
			},
		);
		test.each(
			(["articles", "notes", "images", "books"] as const).flatMap((domain) =>
				(["UNEXPORTED", "LAST_UPDATED", "EXPORTED"] as const).map((status) => ({
					domain,
					status,
				})),
			),
		)(
			"$domain $status deletes only the owner, removes stored media and emits a sync deletion",
			async ({ domain, status }) => {
				const app = appFixture();
				const result = await create(app, domain);
				const id = result.resource.id;
				await setStatus(domain, id, status);
				for (const filter of schemas.statusSchema.options) {
					const expected = [{ id, status }].filter(
						(record) => record.status === filter,
					);
					await expectContent(app, domain, expected, `?status=${filter}`);
				}
				const deletedKeys = await mediaKeys(domain, id);
				const beforeObjects = await storedObjects();
				expect(
					(
						await request(
							app,
							`/${domain}/${id}`,
							"DELETE",
							undefined,
							"foreign",
						)
					).status,
				).toBe(404);
				expect((await request(app, `/${domain}/${id}`)).status).toBe(200);
				expect((await request(app, `/${domain}/${id}`, "DELETE")).status).toBe(
					204,
				);
				expect((await request(app, `/${domain}/${id}`, "DELETE")).status).toBe(
					404,
				);
				expect(
					await client.mobileSyncChange.count({
						where: { recordId: id, action: "delete" },
					}),
				).toBe(1);
				expect((await storedObjects()).toSorted()).toEqual(
					beforeObjects.filter((key) => !deletedKeys.includes(key)).toSorted(),
				);
				expect(
					await client.mediaDeletion.count({ where: { userId: owner } }),
				).toBe(0);
			},
		);

		test("pagination keeps the filtered total and lists newest notes first", async () => {
			const app = appFixture();
			const older = await createText(app, "notes");
			const newer = await createText(app, "notes");
			for (const [offset, data] of [
				[{ id: newer.resource.id }],
				[{ id: older.resource.id }],
				[],
			].entries()) {
				const page = await request(
					app,
					`/notes?status=UNEXPORTED&limit=1&offset=${offset}`,
				);
				expect(await page.json()).toMatchObject({
					data,
					totalCount: 2,
					limit: 1,
					offset,
				});
			}
		});

		test("expired uploads return 410 through the HTTP boundary", async () => {
			const app = appFixture();
			const response = await request(app, "/uploads", "POST", {
				operationId: randomUUID(),
				domain: "images",
				contentType: "image/png",
				fileSize: png.byteLength,
				metadata: { filename: "image.png" },
			});
			const session = schemas.uploadSessionSchema.parse(await response.json());
			await client.mobileUpload.update({
				where: { id: session.uploadId },
				data: { expiresAt: new Date(0) },
			});
			expect((await request(app, `/uploads/${session.uploadId}`)).status).toBe(
				410,
			);
		});
	},
);
