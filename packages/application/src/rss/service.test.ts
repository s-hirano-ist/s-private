import type {
	RssCommandRepository,
	FeedLease,
} from "@s-hirano-ist/s-application/rss/ports";
import { RssFetchError } from "@s-hirano-ist/s-application/rss/failure";
import {
	createRssCommands,
	createRssQueries,
} from "@s-hirano-ist/s-application/rss/service";
import { expect, test, vi } from "vitest";
const lease: FeedLease = {
	id: "feed",
	url: "https://example.com",
	title: "Feed",
	folder: "",
	lastFetchedAt: null,
	error: null,
	token: "token",
	etag: null,
	lastModified: null,
	validatorUrlHash: null,
};
function repository() {
	return {
		subscribe: vi.fn(),
		unsubscribe: vi.fn(),
		read: vi.fn(),
		save: vi.fn(),
		saveMany: vi.fn(),
		unsave: vi.fn(),
		claim: vi.fn(),
		complete: vi
			.fn<RssCommandRepository["complete"]>()
			.mockResolvedValue({ status: "applied", changed: true }),
		fail: vi.fn(),
	} satisfies RssCommandRepository;
}
test("a claimed feed failure releases its lease without preventing another feed completing", async () => {
	const repo = repository();
	repo.claim
		.mockResolvedValueOnce({ ...lease, id: "bad" })
		.mockResolvedValueOnce({ ...lease, id: "good" })
		.mockResolvedValueOnce(null);
	const fetch = vi
		.fn()
		.mockRejectedValueOnce(new Error("network"))
		.mockResolvedValueOnce({
			entries: [],
			notModified: false,
			title: "Feed",
			etag: null,
			lastModified: null,
		});
	const service = createRssCommands(repo, fetch, vi.fn());
	expect(await service.refresh("owner", ["bad", "good", "busy"])).toEqual([
		{ id: "bad", status: "failed" },
		{ id: "good", status: "updated", changed: true },
		{ id: "busy", status: "skipped" },
	]);
	expect(repo.fail).toHaveBeenCalledWith("owner", { ...lease, id: "bad" });
	expect(repo.complete).toHaveBeenCalledTimes(1);
	expect(fetch).toHaveBeenCalledTimes(2);
});
test("import reports invalid and duplicate metadata without creating unread entries", async () => {
	const repo = repository();
	repo.subscribe.mockResolvedValueOnce(true).mockResolvedValueOnce(false);
	repo.saveMany.mockResolvedValue(0);
	const service = createRssCommands(repo, vi.fn(), vi.fn());
	expect(
		await service.import("owner", {
			feeds: [lease, lease],
			saved: [
				{ title: "Saved", url: "https://example.com", publishedAt: null },
			],
			invalid: 1,
		}),
	).toEqual({ added: 1, duplicates: 2, invalid: 1 });
	expect(repo.complete).not.toHaveBeenCalled();
});

test("imports 1000 saved entries with ten bulk writes and counts duplicate rows", async () => {
	const repo = repository();
	repo.saveMany.mockResolvedValueOnce(98).mockResolvedValue(100);
	const saved = Array.from({ length: 1000 }, (_, index) => ({
		title: `Saved ${index}`,
		url: `https://example.com/${index}`,
		publishedAt: null,
	}));
	const service = createRssCommands(repo, vi.fn(), vi.fn());
	expect(
		await service.import("owner", { feeds: [], saved, invalid: 2 }),
	).toEqual({
		added: 998,
		duplicates: 2,
		invalid: 2,
	});
	expect(repo.saveMany).toHaveBeenCalledTimes(10);
	for (let index = 0; index < 10; index++) {
		expect(repo.saveMany).toHaveBeenNthCalledWith(
			index + 1,
			"owner",
			saved.slice(index * 100, (index + 1) * 100),
		);
	}
	expect(repo.save).not.toHaveBeenCalled();
});

test("an empty or entirely invalid import performs no saved writes", async () => {
	const repo = repository();
	const service = createRssCommands(repo, vi.fn(), vi.fn());
	expect(
		await service.import("owner", { feeds: [], saved: [], invalid: 3 }),
	).toEqual({
		added: 0,
		duplicates: 0,
		invalid: 3,
	});
	expect(repo.saveMany).not.toHaveBeenCalled();
});

test("a failed bulk write stops the import before later batches", async () => {
	const repo = repository();
	const error = new Error("database unavailable");
	repo.saveMany.mockResolvedValueOnce(100).mockRejectedValueOnce(error);
	const saved = Array.from({ length: 201 }, (_, index) => ({
		title: "Saved",
		url: `https://example.com/${index}`,
		publishedAt: null,
	}));
	await expect(
		createRssCommands(repo, vi.fn(), vi.fn()).import("owner", {
			feeds: [],
			saved,
			invalid: 0,
		}),
	).rejects.toBe(error);
	expect(repo.saveMany).toHaveBeenCalledTimes(2);
});

test("owner-scoped queries forward filters", async () => {
	const page = vi.fn();
	const queries = createRssQueries({
		page,
		bootstrap: vi.fn(),
		changes: vi.fn(),
	});
	await queries.page("owner", 50, "feed");
	expect(page).toHaveBeenCalledWith("owner", 50, "feed");
	await queries.page("owner", 0, "feed", "unread", 7, "oldest");
	expect(page).toHaveBeenLastCalledWith(
		"owner",
		0,
		"feed",
		"unread",
		7,
		"oldest",
	);
});

test("owner-scoped commands forward mutations", async () => {
	const repo = repository();
	const service = createRssCommands(repo, vi.fn(), vi.fn());
	await service.subscribe("owner", lease);
	expect(repo.subscribe).toHaveBeenCalledWith("owner", lease);
	await service.unsubscribe("owner", "feed");
	expect(repo.unsubscribe).toHaveBeenCalledWith("owner", "feed");
	await service.read("owner", { ids: ["one"] });
	expect(repo.read).toHaveBeenCalledWith("owner", { ids: ["one"] });
	const entry = {
		title: "One",
		url: "https://example.com/one",
		publishedAt: null,
	};
	await service.save("owner", entry);
	expect(repo.save).toHaveBeenCalledWith("owner", entry);
	await service.unsave("owner", "one");
	expect(repo.unsave).toHaveBeenCalledWith("owner", "one");
	repo.saveMany.mockResolvedValue(1);
	expect(
		await service.import("owner", { feeds: [], saved: [entry], invalid: 0 }),
	).toEqual({ added: 1, duplicates: 0, invalid: 0 });
});

test("reports safe feed context and continues refreshing when diagnostics are unavailable", async () => {
	const repo = repository();
	repo.claim.mockResolvedValue(lease);
	const raw = Object.assign(new Error("secret SQL and token"), {
		url: "https://private.example?token=secret",
	});
	const report = vi
		.fn()
		.mockRejectedValue(new Error("diagnostics unavailable"));
	const service = createRssCommands(
		repo,
		vi.fn().mockRejectedValue(raw),
		report,
	);
	expect(await service.refresh("owner", ["feed"])).toEqual([
		{ id: "feed", status: "failed" },
	]);
	expect(repo.fail).toHaveBeenCalledOnce();
	expect(report).toHaveBeenCalledWith({
		feedId: "feed",
		stage: "fetch",
		reason: "unknown_error",
		storageCode: undefined,
		hostname: "example.com",
		durationMs: expect.any(Number),
	});
	expect(JSON.stringify(report.mock.calls)).not.toMatch(
		/secret|owner|token|SQL/u,
	);
});
test("distinguishes database claim, commit and release errors without serializing database contents", async () => {
	const repo = repository();
	const report = vi.fn();
	const raw = Object.assign(new Error("private database query"), {
		code: "P2034",
	});
	const fetch = vi.fn().mockResolvedValue({
		entries: [],
		notModified: false,
		title: "",
		etag: null,
		lastModified: null,
	});
	const service = createRssCommands(repo, fetch, report);
	repo.claim.mockRejectedValueOnce(raw);
	await expect(service.refresh("owner", ["feed"])).rejects.toThrow(raw);
	expect(report).toHaveBeenLastCalledWith(
		expect.objectContaining({ stage: "claim", reason: "storage_error" }),
	);
	repo.claim.mockResolvedValue(lease);
	repo.complete.mockRejectedValue(raw);
	expect(await service.refresh("owner", ["feed"])).toEqual([
		{ id: "feed", status: "failed" },
	]);
	expect(report).toHaveBeenLastCalledWith(
		expect.objectContaining({
			stage: "complete",
			reason: "storage_error",
			storageCode: "P2034",
		}),
	);
	repo.fail.mockRejectedValue(raw);
	await expect(service.refresh("owner", ["feed"])).rejects.toThrow(raw);
	expect(report).toHaveBeenLastCalledWith(
		expect.objectContaining({ stage: "release", reason: "storage_error" }),
	);
	expect(JSON.stringify(report.mock.calls)).not.toContain(
		"private database query",
	);
});

test("preserves structured fetch diagnostics and identifies the failed subscription", async () => {
	const repo = repository();
	repo.claim.mockResolvedValue(lease);
	const report = vi.fn();
	const diagnostic = {
		stage: "http" as const,
		reason: "http_status" as const,
		hostname: "redirect.example",
		httpStatus: 429,
		redirects: 1,
		bytes: 0,
		durationMs: 99,
	};
	await createRssCommands(
		repo,
		vi.fn().mockRejectedValue(new RssFetchError(diagnostic)),
		report,
	).refresh("owner", ["feed"]);
	expect(report).toHaveBeenCalledWith(
		expect.objectContaining({ ...diagnostic, feedId: "feed" }),
	);
	expect(repo.fail).toHaveBeenCalledOnce();
});

test("manual refresh bypasses old validators and requests metadata repair", async () => {
	const repo = repository();
	const withValidators = { ...lease, etag: "old", lastModified: "yesterday" };
	repo.claim.mockResolvedValue(withValidators);
	const result = {
		entries: [],
		notModified: false,
		title: "Correct",
		etag: "new",
		lastModified: null,
	};
	const fetch = vi.fn().mockResolvedValue(result);
	await createRssCommands(repo, fetch, vi.fn()).refresh(
		"owner",
		["feed"],
		true,
	);
	expect(fetch).toHaveBeenCalledWith({
		...withValidators,
		etag: null,
		lastModified: null,
	});
	expect(repo.complete).toHaveBeenCalledWith("owner", withValidators, {
		...result,
		repairMetadata: true,
	});
});

test("records stage durations without exposing content or changing outcomes when metrics fail", async () => {
	const repo = repository();
	repo.claim.mockResolvedValue(lease);
	repo.complete.mockResolvedValue({ status: "applied", changed: false });
	const observe = vi.fn((_stage: string, _duration: number) => {
		throw new Error("metrics unavailable");
	});
	const fetch = vi.fn().mockResolvedValue({
		notModified: true,
		entries: [],
		etag: null,
		lastModified: null,
		title: "",
	});
	const service = createRssCommands(repo, fetch, vi.fn(), observe);
	expect(await service.refresh("owner", [lease.id])).toEqual([
		{ id: lease.id, status: "updated", changed: false },
	]);
	expect(observe.mock.calls.map((call) => call[0])).toEqual([
		"claim",
		"fetch",
		"complete",
	]);
});

test("skips a refresh when its lease is lost before completion", async () => {
	const repo = repository();
	repo.claim.mockResolvedValue(lease);
	repo.complete.mockResolvedValue({ status: "lease_lost" });
	const report = vi.fn();
	const service = createRssCommands(
		repo,
		vi.fn().mockResolvedValue({}),
		report,
	);

	expect(await service.refresh("owner", [lease.id])).toEqual([
		{ id: lease.id, status: "skipped" },
	]);
	expect(repo.fail).not.toHaveBeenCalled();
	expect(report).not.toHaveBeenCalled();
});

test("returns a page even if recording its duration throws", async () => {
	const page = vi.fn().mockResolvedValue({
		feeds: [],
		unread: [],
		saved: [],
		unreadCount: 0,
		savedCount: 0,
	});
	const observe = vi.fn(() => {
		throw new Error("metrics unavailable");
	});
	const queries = createRssQueries(
		{ bootstrap: vi.fn(), changes: vi.fn(), page },
		observe,
	);
	expect(await queries.page("owner", 0)).toMatchObject({ unreadCount: 0 });
	expect(observe).toHaveBeenCalledExactlyOnceWith("page", expect.any(Number));
});
