import type { ApiAuth, ApiEnvironment } from "s-private-backend/api/types";
import { OpenAPIHono } from "@hono/zod-openapi";
import {
	createRssCommands,
	createRssQueries,
} from "@s-hirano-ist/s-application/rss/service";
import { randomUUID } from "node:crypto";
import { apiErrorResponse } from "s-private-backend/api/error-handler";
import { registerApiMiddleware } from "s-private-backend/api/middleware";
import {
	registerRssCommandRoutes,
	registerRssReadRoutes,
} from "s-private-backend/api/rss-routes";
import { createRssRefreshCron } from "s-private-backend/rss/refresh-cron";
import { expect, test, vi } from "vitest";
function readRepository() {
	return {
		bootstrap: vi.fn(),
		changes: vi.fn(),
		page: vi.fn().mockResolvedValue({
			snapshotRevision: 0,
			newerCount: 0,
			offset: 0,
			feeds: [],
			unread: [],
			saved: [],
			unreadCount: 0,
			savedCount: 0,
		}),
	};
}
function commandRepository() {
	return {
		subscribe: vi.fn().mockResolvedValue(true),
		unsubscribe: vi.fn(),
		read: vi.fn(),
		save: vi.fn().mockResolvedValue({
			added: true,
			saved: {
				id: "00000000-0000-4000-8000-000000000001",
				url: "https://example.com/one",
				title: "One",
				publishedAt: null,
				savedAt: "2026-11-18T00:00:00Z",
			},
		}),
		unsave: vi.fn(),
		saveMany: vi.fn().mockResolvedValue(1),
		claim: vi.fn().mockResolvedValue(null),
		complete: vi.fn(),
		fail: vi.fn(),
	};
}
function fixture() {
	const auth: ApiAuth = {
		authenticateBearer: vi.fn().mockResolvedValue("owner"),
		getWebSession: vi.fn().mockResolvedValue({ session: null }),
		isTrustedOrigin: () => true,
		reportError: vi.fn(),
	};
	const app = new OpenAPIHono<ApiEnvironment>({
		defaultHook: (result, c) =>
			result.success
				? undefined
				: c.json({ error: { code: "VALIDATION_ERROR" } }, 422),
	}).basePath("/api/v1");
	registerApiMiddleware(app, auth);
	app.onError((error) => apiErrorResponse(error, auth.reportError));
	return { app, auth };
}
function readFixture() {
	const { app, auth } = fixture();
	const repository = readRepository();
	registerRssReadRoutes(app, createRssQueries(repository));
	return { app, repository, auth };
}
function commandFixture() {
	const { app } = fixture();
	const repository = commandRepository();
	const commands = createRssCommands(repository, vi.fn(), vi.fn());
	registerRssCommandRoutes(app, commands);
	return { app, repository, commands };
}
test("unauthenticated RSS calls are rejected before repository access", async () => {
	const { app, repository } = readFixture();
	const response = await app.request("https://web.example/api/v1/rss");
	expect(response.status).toBe(401);
	expect(repository.page).not.toHaveBeenCalled();
});
test("RSS pages use the authenticated owner and never cache private metadata", async () => {
	const { app, repository } = readFixture();
	const response = await app.request(
		"https://web.example/api/v1/rss?offset=50",
		{ headers: { authorization: "Bearer valid" } },
	);
	expect(response.status).toBe(200);
	expect(response.headers.get("cache-control")).toBe("private, no-store");
	expect(repository.page).toHaveBeenCalledWith(
		"owner",
		50,
		undefined,
		"all",
		undefined,
		undefined,
	);
});
test("RSS sync validates cursors and scopes changes to the authenticated owner", async () => {
	const { app, repository } = readFixture();
	const headers = { authorization: "Bearer valid" };
	repository.bootstrap.mockResolvedValue({
		count: 0,
		nextCursor: null,
		unread: [],
		saved: [],
	});
	repository.changes.mockResolvedValue({
		throughRevision: 7,
		nextCursor: null,
		reset: false,
		feeds: [],
		changes: [],
	});
	const request = (path: string) =>
		app.request(`https://web.example/api/v1/rss/${path}`, { headers });
	expect((await request("bootstrap?view=unread&cursor=bad")).status).toBe(422);
	expect((await request("changes?afterRevision=3&cursor=5:1")).status).toBe(
		422,
	);
	expect((await request("bootstrap?view=unread")).status).toBe(200);
	expect(repository.bootstrap).toHaveBeenCalledExactlyOnceWith(
		"owner",
		"unread",
		undefined,
	);
	const response = await request(
		"changes?afterRevision=3&throughRevision=7&cursor=5:1",
	);
	expect(response.status).toBe(200);
	expect(response.headers.get("cache-control")).toBe("private, no-store");
	expect(repository.changes).toHaveBeenCalledExactlyOnceWith(
		"owner",
		3,
		7,
		"5:1",
	);
});
test("mark-all requires an explicit snapshot boundary and refresh batches are bounded", async () => {
	const { app, repository } = commandFixture();
	const init = {
		method: "POST",
		headers: {
			authorization: "Bearer valid",
			"content-type": "application/json",
		},
	};
	expect(
		(
			await app.request("https://web.example/api/v1/rss/read", {
				...init,
				body: "{}",
			})
		).status,
	).toBe(422);
	expect(
		(
			await app.request("https://web.example/api/v1/rss/refresh", {
				...init,
				body: JSON.stringify({
					ids: Array.from(
						{ length: 6 },
						() => "00000000-0000-4000-8000-000000000001",
					),
				}),
			})
		).status,
	).toBe(422);
	expect(repository.read).not.toHaveBeenCalled();
	expect(repository.claim).not.toHaveBeenCalled();
});
test.each([
	[{ status: "lease_lost" }, { status: "skipped" }],
	[
		{ status: "applied", changed: false },
		{ status: "updated", changed: false },
	],
])(
	"RSS refresh maps completion %j to %j in the API and cron summary",
	async (completion, expected) => {
		const { app, repository, commands } = commandFixture();
		const id = randomUUID();
		repository.claim.mockResolvedValue({ id });
		repository.complete.mockResolvedValue(completion);

		const response = await app.request(
			"https://web.example/api/v1/rss/refresh",
			{
				method: "POST",
				headers: {
					authorization: "Bearer valid",
					"content-type": "application/json",
				},
				body: JSON.stringify({ ids: [id] }),
			},
		);
		expect(response.status).toBe(200);
		expect(await response.json()).toEqual({ data: [{ id, ...expected }] });

		const cron = createRssRefreshCron(
			{ BACKEND_CRON_ENABLED: true, CRON_SECRET: "secret" },
			{
				due: async () => [{ id, userId: "owner" }],
				refresh: (owner, feedId) => commands.refresh(owner, [feedId]),
				report: vi.fn(),
			},
		);
		const summary = await cron(
			new Request("https://backend.example/api/cron/rss-refresh", {
				headers: { authorization: "Bearer secret" },
			}),
		);
		expect(summary.status).toBe(200);
		expect(await summary.json()).toEqual({
			processed: 1,
			updated: Number(expected.status === "updated"),
			skipped: Number(expected.status === "skipped"),
			failed: 0,
			deferred: 0,
		});
	},
);

test("invalid exports return a validation error rather than partially writing arbitrary data", async () => {
	const { app, repository } = commandFixture();
	const response = await app.request("https://web.example/api/v1/rss/import", {
		method: "POST",
		headers: {
			authorization: "Bearer valid",
			"content-type": "application/json",
		},
		body: JSON.stringify({ kind: "starred", content: "{}" }),
	});
	expect(response.status).toBe(422);
	expect(repository.save).not.toHaveBeenCalled();
});

test("authenticated RSS mutations forward the owner and parsed input", async () => {
	const { app, repository } = commandFixture();
	const id = "00000000-0000-4000-8000-000000000001";
	const call = (path: string, method: string, body?: unknown) =>
		app.request(`https://web.example/api/v1/rss${path}`, {
			method,
			headers: {
				authorization: "Bearer valid",
				"content-type": "application/json",
			},
			body: JSON.stringify(body),
		});
	const feed = {
		url: "https://example.com/feed",
		title: "News",
		folder: "Tech",
	};
	const entry = {
		url: "https://example.com/one",
		title: "One",
		publishedAt: null,
	};
	expect((await call("/feeds", "POST", feed)).status).toBe(200);
	expect(repository.subscribe).toHaveBeenCalledWith("owner", feed);
	expect((await call(`/feeds/${id}`, "DELETE")).status).toBe(204);
	expect(repository.unsubscribe).toHaveBeenCalledWith("owner", id);
	expect((await call("/read", "POST", { ids: [id] })).status).toBe(204);
	expect(repository.read).toHaveBeenCalledWith("owner", { ids: [id] });
	expect((await call("/saved", "POST", entry)).status).toBe(200);
	expect(repository.save).toHaveBeenCalledWith("owner", entry);
	expect((await call(`/saved/${id}`, "DELETE")).status).toBe(204);
	expect(repository.unsave).toHaveBeenCalledWith("owner", id);
	expect(
		(await call("/refresh", "POST", { ids: [id], force: true })).status,
	).toBe(200);
	expect(repository.claim).toHaveBeenCalledWith("owner", id, true);
	const response = await call("/import", "POST", {
		kind: "starred",
		content: JSON.stringify([entry]),
	});
	expect(response.status).toBe(200);
	expect(await response.json()).toEqual({
		added: 1,
		duplicates: 0,
		invalid: 0,
	});
});

test("starred import writes one metadata batch for the authenticated owner and reports duplicates", async () => {
	const { app, repository } = commandFixture();
	const items = Array.from({ length: 100 }, (_, index) => ({
		title: `Saved ${index}`,
		canonical: [{ href: `https://example.com/${index}` }],
		published: 1795299907,
	}));
	repository.saveMany.mockResolvedValueOnce(98).mockResolvedValueOnce(0);
	const request = () =>
		app.request("https://web.example/api/v1/rss/import", {
			method: "POST",
			headers: {
				authorization: "Bearer valid",
				"content-type": "application/json",
			},
			body: JSON.stringify({
				kind: "starred",
				content: JSON.stringify({
					items: [...items, { url: "javascript:invalid" }],
				}),
			}),
		});
	const first = await request();
	expect(first.status).toBe(200);
	expect(await first.json()).toEqual({ added: 98, duplicates: 2, invalid: 1 });
	expect(repository.saveMany).toHaveBeenCalledExactlyOnceWith(
		"owner",
		items.map((item, index) => ({
			title: item.title,
			url: `https://example.com/${index}`,
			publishedAt: new Date(item.published * 1000).toISOString(),
		})),
	);
	expect(repository.save).not.toHaveBeenCalled();
	const repeated = await request();
	expect(repeated.status).toBe(200);
	expect(await repeated.json()).toEqual({
		added: 0,
		duplicates: 100,
		invalid: 1,
	});
});

test("snapshot query and mark-all boundary are forwarded only for the authenticated owner", async () => {
	const { app, repository } = commandFixture();
	const reads = readRepository();
	registerRssReadRoutes(app, createRssQueries(reads));
	const headers = {
		authorization: "Bearer valid",
		"content-type": "application/json",
	};
	expect(
		(
			await app.request(
				"https://web.example/api/v1/rss?view=unread&snapshotRevision=7&sort=feed-oldest",
				{ headers },
			)
		).status,
	).toBe(200);
	expect(reads.page).toHaveBeenLastCalledWith(
		"owner",
		0,
		undefined,
		"unread",
		7,
		"feed-oldest",
	);
	expect(
		(
			await app.request("https://web.example/api/v1/rss?sort=unknown", {
				headers,
			})
		).status,
	).toBe(422);
	expect(
		(
			await app.request("https://web.example/api/v1/rss/read", {
				method: "POST",
				headers,
				body: JSON.stringify({ snapshotRevision: 0 }),
			})
		).status,
	).toBe(204);
	expect(repository.read).toHaveBeenLastCalledWith("owner", {
		snapshotRevision: 0,
	});
	for (const snapshotRevision of [-1, 1.5, 2147483648, "invalid"]) {
		expect(
			(
				await app.request(
					`https://web.example/api/v1/rss?snapshotRevision=${snapshotRevision}`,
					{ headers },
				)
			).status,
		).toBe(422);
		expect(
			(
				await app.request("https://web.example/api/v1/rss/read", {
					method: "POST",
					headers,
					body: JSON.stringify({ snapshotRevision }),
				})
			).status,
		).toBe(422);
	}
	expect(repository.read).toHaveBeenCalledTimes(1);
});

test("a single request can mark more than 100 explicit RSS article IDs as read", async () => {
	const { app, repository } = commandFixture();
	const ids = Array.from({ length: 201 }, () => randomUUID());
	const response = await app.request("https://web.example/api/v1/rss/read", {
		method: "POST",
		headers: {
			authorization: "Bearer valid",
			"content-type": "application/json",
		},
		body: JSON.stringify({ ids }),
	});
	expect(response.status).toBe(204);
	expect(repository.read).toHaveBeenCalledExactlyOnceWith("owner", { ids });
});

test("final database failures reach the HTTP reporter once and never expose database details", async () => {
	const { app, repository, auth } = readFixture();
	const error = Object.assign(new Error("private database detail"), {
		code: "P2034",
	});
	repository.page.mockRejectedValue(error);
	const response = await app.request("https://web.example/api/v1/rss", {
		headers: { authorization: "Bearer valid" },
	});
	expect(response.status).toBe(500);
	expect(await response.json()).toEqual({ error: { code: "INTERNAL_ERROR" } });
	expect(auth.reportError).toHaveBeenCalledExactlyOnceWith(error);
});
