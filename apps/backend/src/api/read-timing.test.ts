import type { PoolClient } from "pg";
import { PrismaClient, PrismaPg } from "@s-hirano-ist/s-database";
import { extendDatabase } from "@s-hirano-ist/s-infrastructure/database";
import { Client, Pool } from "pg";
import {
	recordReadDbOperation,
	recordReadRssRetry,
	startReadDbAcquire,
	timeApiRead,
	timeReadAuth,
} from "s-private-backend/api/read-timing";
import { TimedPgPool } from "s-private-backend/api/timed-pg-pool";
import { afterEach, expect, test, vi } from "vite-plus/test";

afterEach(() => vi.restoreAllMocks());

test("records timings separately for overlapping API reads", async () => {
	const log = vi.spyOn(console, "info").mockImplementation(() => {});
	const pending = Promise.withResolvers<undefined>();
	const requestId = "a86da8b4-da32-4e5b-b353-3b076a1b1548";
	const rss = timeApiRead(
		new Request(
			"https://api.example/api/v1/rss/changes?cursor=private-cursor",
			{
				headers: {
					authorization: "Bearer private-token",
					"x-s-private-timing-id": requestId,
				},
			},
		),
		async () => {
			await timeReadAuth("bearer", async () => {
				const finishAcquire = startReadDbAcquire();
				await pending.promise;
				finishAcquire?.(true);
			});
			recordReadRssRetry({ retries: 1, outcome: "recovered", durationMs: 5 });
			recordReadDbOperation("RssChange", "findMany", 2);
			return Response.json({ item: "private-response" });
		},
	);
	const articles = await timeApiRead(
		new Request("https://api.example/api/v1/articles", {
			headers: { "x-s-private-timing-id": "private-header" },
		}),
		async () => {
			await timeReadAuth("web", () => Promise.resolve());
			startReadDbAcquire()?.(false);
			recordReadDbOperation("Article", "count", 3);
			return Response.json({});
		},
	);
	pending.resolve(undefined);
	expect(articles.status).toBe(200);
	expect((await rss).status).toBe(200);
	expect(log).toHaveBeenCalledTimes(2);
	const [articleLine, rssLine] = log.mock.calls.map(([line]: [string]) => line);
	expect(JSON.parse(articleLine)).toMatchObject({
		event: "api.read.timing",
		layer: "backend",
		requestId: expect.stringMatching(/^[\da-f-]{36}$/u),
		route: "/api/v1/articles",
		status: 200,
		auth: { kind: "web" },
		dbAcquisitions: 1,
		dbAcquireFailures: 0,
		dbOperations: [{ model: "Article", operation: "count", durationMs: 3 }],
	});
	expect(articleLine).not.toContain("rssRetry");
	expect(JSON.parse(rssLine)).toMatchObject({
		requestId,
		route: "/api/v1/rss/changes",
		status: 200,
		auth: { kind: "bearer" },
		dbAcquisitions: 1,
		dbAcquireFailures: 1,
		dbOperations: [
			{ model: "RssChange", operation: "findMany", durationMs: 2 },
		],
		rssRetry: { retries: 1, outcome: "recovered", durationMs: 5 },
	});
	expect(articleLine + rssLine).not.toContain("private-");
});

test("reports a failed measured read and ignores unselected routes and methods", async () => {
	const log = vi.spyOn(console, "info").mockImplementation(() => {});
	await timeApiRead(new Request("https://api.example/api/v1/rss/read"), () =>
		Promise.resolve(new Response()),
	);
	await timeApiRead(
		new Request("https://api.example/api/v1/rss", { method: "POST" }),
		() => Promise.resolve(new Response()),
	);
	const failure = new Error("private-failure");
	await expect(
		timeApiRead(new Request("https://api.example/api/v1/rss"), () =>
			timeReadAuth("web", () => Promise.reject(failure)),
		),
	).rejects.toBe(failure);
	expect(log).toHaveBeenCalledOnce();
	const [[line]] = log.mock.calls;
	expect(line).toContain('"status":500');
	expect(line).toContain('"kind":"web"');
	expect(line).not.toContain(failure.message);
});

test("observes both pool acquisition styles and preserves driver errors", async () => {
	const log = vi.spyOn(console, "info").mockImplementation(() => {});
	const release = vi.fn();
	const client: PoolClient = Object.assign(new Client(), { release });
	const failure = new Error("connection failed");
	const pool = new TimedPgPool();
	const connectWithCallback = vi.spyOn(Pool.prototype, "connect");
	const connectWithPromise = vi.mocked<() => Promise<PoolClient>>(
		Pool.prototype.connect,
	);
	connectWithPromise.mockResolvedValueOnce(client);
	await expect(pool.connect()).resolves.toBe(client);
	const outsideRead = vi.fn();
	connectWithCallback.mockImplementationOnce((callback) => {
		callback(undefined, client, release);
	});
	pool.connect(outsideRead);
	expect(outsideRead).toHaveBeenCalledExactlyOnceWith(
		undefined,
		client,
		release,
	);
	await timeApiRead(new Request("https://api.example/api/v1/rss"), async () => {
		connectWithPromise.mockResolvedValueOnce(client);
		await expect(pool.connect()).resolves.toBe(client);
		const callback = vi.fn();
		connectWithCallback.mockImplementationOnce((onConnect) => {
			onConnect(undefined, client, release);
		});
		pool.connect(callback);
		expect(callback).toHaveBeenCalledExactlyOnceWith(
			undefined,
			client,
			release,
		);
		connectWithPromise.mockRejectedValueOnce(failure);
		await expect(pool.connect()).rejects.toBe(failure);
		connectWithCallback.mockImplementationOnce((onConnect) => {
			onConnect(failure, undefined, release);
		});
		pool.connect(callback);
		expect(callback).toHaveBeenLastCalledWith(failure, undefined, release);
		return new Response();
	});
	const [[line]] = log.mock.calls;
	expect(JSON.parse(line as string)).toMatchObject({
		dbAcquisitions: 4,
		dbAcquireFailures: 2,
		dbAcquireMs: expect.any(Number),
	});
});

const connectionString = process.env.READ_TIMING_TEST_DATABASE_URL;
test.skipIf(!connectionString)(
	"records pg acquisition and Prisma timing on real CockroachDB",
	async () => {
		const log = vi.spyOn(console, "info").mockImplementation(() => {});
		const pool = new TimedPgPool({ connectionString });
		const client = new PrismaClient({
			adapter: new PrismaPg(pool, { disposeExternalPool: true }),
		});
		const db = extendDatabase(
			client,
			(_model, _operation, args) => args,
			recordReadDbOperation,
		);
		try {
			await timeApiRead(
				new Request("https://api.example/api/v1/rss"),
				async () => {
					await db.$queryRaw`SELECT 1`;
					await db.$transaction(async (tx) => tx.$queryRaw`SELECT 1`);
					return new Response();
				},
			);
			const [[line]] = log.mock.calls;
			expect(JSON.parse(line as string)).toMatchObject({
				dbAcquisitions: 2,
				dbAcquireFailures: 0,
				dbOperations: [
					{ model: "raw", operation: "$queryRaw" },
					{ model: "raw", operation: "$queryRaw" },
				],
			});
		} finally {
			await client.$disconnect();
		}
	},
);
