import type { DatabaseClient } from "@s-hirano-ist/s-infrastructure/database";
import {
	createRssSyncRepository,
	pruneRssChanges,
	recordChanges,
} from "@s-hirano-ist/s-infrastructure/rss/sync";
import { expect, test, vi } from "vitest";

const owner = "owner";
const date = new Date("2026-11-01T12:00:00.000Z");
const feed = {
	id: "feed",
	url: "https://example.com/feed",
	title: "Feed",
	folder: "",
	error: null,
	lastFetchedAt: date,
};
const articles = Array.from({ length: 51 }, (_, index) => ({
	id: `article-${index}`,
	title: `Article ${index}`,
	url: `https://example.com/article/${index}`,
	imageUrl: null,
	publishedAt: index === 0 ? date : null,
	receivedAt: date,
	savedAt: date,
	feedId: feed.id,
}));

function fixture() {
	const tx = {
		rssUnread: { findMany: vi.fn(), count: vi.fn() },
		rssSaved: { findMany: vi.fn(), count: vi.fn() },
		rssFeed: { findMany: vi.fn().mockResolvedValue([feed]) },
		rssState: { findUnique: vi.fn(), updateMany: vi.fn() },
		rssChange: { findMany: vi.fn(), createMany: vi.fn(), deleteMany: vi.fn() },
	};
	const transaction = vi.fn(
		async <T>(work: (client: typeof tx) => Promise<T>) => work(tx),
	);
	const db = { ...tx, $transaction: transaction } as unknown as DatabaseClient;
	return {
		db,
		tx,
		transaction,
		rss: createRssSyncRepository(db, (work) => work()),
	};
}

test("unread bootstrap includes stars and keeps the continuation independent of the first-page count", async () => {
	const { rss, tx } = fixture();
	tx.rssUnread.findMany
		.mockResolvedValueOnce(articles)
		.mockResolvedValueOnce([articles[50]]);
	tx.rssUnread.count.mockResolvedValue(51);
	tx.rssSaved.findMany
		.mockResolvedValueOnce([{ id: "favorite", url: articles[0].url }])
		.mockResolvedValueOnce([]);

	const first = await rss.bootstrap(owner, "unread");
	expect(first.count).toBe(51);
	expect(first.unread).toHaveLength(50);
	expect(first.unread[0]).toMatchObject({
		savedId: "favorite",
		publishedAt: date.toISOString(),
	});
	expect(first.unread[1].savedId).toBeNull();
	expect(first.nextCursor).toBe(`${date.toISOString()}|article-49`);

	const last = await rss.bootstrap(owner, "unread", first.nextCursor!);
	expect(last.nextCursor).toBeNull();
	expect(last.unread.map(({ id }) => id)).toEqual(["article-50"]);
	expect(tx.rssUnread.count).toHaveBeenCalledExactlyOnceWith({
		where: { userId: owner },
	});
	expect(tx.rssUnread.findMany).toHaveBeenLastCalledWith({
		where: {
			userId: owner,
			OR: [
				{ receivedAt: { lt: date } },
				{ receivedAt: date, id: { lt: "article-49" } },
			],
		},
		orderBy: [{ receivedAt: "desc" }, { id: "desc" }],
		take: 51,
	});
});

test("saved bootstrap uses saved timestamps and never queries the unread list", async () => {
	const { rss, tx } = fixture();
	tx.rssSaved.findMany
		.mockResolvedValueOnce(articles)
		.mockResolvedValueOnce([]);
	tx.rssSaved.count.mockResolvedValue(51);

	const first = await rss.bootstrap(owner, "saved");
	expect(first.count).toBe(51);
	expect(first.saved).toHaveLength(50);
	expect(first.saved[0].savedAt).toBe(date.toISOString());
	expect(first.nextCursor).toBe(`${date.toISOString()}|article-49`);
	expect(await rss.bootstrap(owner, "saved", first.nextCursor!)).toMatchObject({
		nextCursor: null,
		saved: [],
	});
	expect(tx.rssUnread.findMany).not.toHaveBeenCalled();
	expect(tx.rssSaved.findMany).toHaveBeenLastCalledWith({
		where: {
			userId: owner,
			OR: [
				{ savedAt: { lt: date } },
				{ savedAt: date, id: { lt: "article-49" } },
			],
		},
		orderBy: [{ savedAt: "desc" }, { id: "desc" }],
		take: 51,
	});
});

test("unchanged sync returns feed diagnostics without reading the journal", async () => {
	const { rss, tx } = fixture();
	tx.rssState.findUnique.mockResolvedValue(null);
	tx.rssFeed.findMany.mockResolvedValue([
		feed,
		{ ...feed, id: "pending", lastFetchedAt: null },
	]);
	expect(await rss.changes(owner, 0)).toEqual({
		throughRevision: 0,
		reset: false,
		nextCursor: null,
		changes: [],
		feeds: [
			{ ...feed, lastFetchedAt: date.toISOString() },
			{ ...feed, id: "pending", lastFetchedAt: null },
		],
	});
	expect(tx.rssChange.findMany).not.toHaveBeenCalled();
});

test("journal continuations retain the initial high-water mark when another write commits", async () => {
	const { rss, tx } = fixture();
	tx.rssState.findUnique
		.mockResolvedValueOnce({ revision: 7, syncFloor: 2 })
		.mockResolvedValueOnce({ revision: 8, syncFloor: 2 });
	const deletion = { kind: "unreadDelete", id: "read-article" };
	const rows = [
		{ revision: 7, position: 0, payload: { kind: "checkpoint" } },
		...Array.from({ length: 100 }, (_, index) => ({
			revision: 7,
			position: index + 1,
			payload: deletion,
		})),
	];
	tx.rssChange.findMany
		.mockResolvedValueOnce(rows)
		.mockResolvedValueOnce(rows.slice(100));
	const first = await rss.changes(owner, 6);
	expect(first).toMatchObject({
		throughRevision: 7,
		nextCursor: "7:99",
		reset: false,
	});
	expect(first.changes).toHaveLength(99);
	expect(
		await rss.changes(owner, 6, first.throughRevision, first.nextCursor!),
	).toEqual({
		throughRevision: 7,
		nextCursor: null,
		reset: false,
		changes: [deletion],
		feeds: [],
	});
	expect(tx.rssFeed.findMany).toHaveBeenCalledTimes(1);
	expect(tx.rssChange.findMany).toHaveBeenLastCalledWith(
		expect.objectContaining({
			where: {
				userId: owner,
				revision: { lte: 7 },
				OR: [{ revision: { gt: 7 } }, { revision: 7, position: { gt: 99 } }],
			},
		}),
	);
});

test.each([
	[3, undefined, undefined],
	[5, 4, "5:0"],
	[5, 9, "6:0"],
	[5, 8, "4:0"],
	[5, 7, "8:0"],
] as const)(
	"resets unsupported journal bounds %i %s %s",
	async (after, through, cursor) => {
		const { rss, tx } = fixture();
		tx.rssState.findUnique.mockResolvedValue({ revision: 8, syncFloor: 4 });
		expect(await rss.changes(owner, after, through, cursor)).toMatchObject({
			reset: true,
			throughRevision: 8,
			nextCursor: null,
			changes: [],
		});
		expect(tx.rssChange.findMany).not.toHaveBeenCalled();
	},
);

test.each([6, 7])(
	"resets a journal missing a revision at or around %i",
	async (revision) => {
		const { rss, tx } = fixture();
		tx.rssState.findUnique.mockResolvedValue({ revision: 8, syncFloor: 4 });
		tx.rssChange.findMany.mockResolvedValue([
			{ revision, position: 0, payload: { kind: "checkpoint" } },
		]);
		expect(await rss.changes(owner, 5)).toMatchObject({
			reset: true,
			throughRevision: 8,
		});
		expect(tx.rssFeed.findMany).not.toHaveBeenCalled();
	},
);

test("journal batches share one revision and preserve event positions", async () => {
	const { db, tx } = fixture();
	await recordChanges(
		db,
		owner,
		7,
		Array.from({ length: 500 }, (_, index) => ({
			kind: "unreadDelete",
			id: `article-${index}`,
		})),
	);
	expect(tx.rssChange.createMany).toHaveBeenCalledTimes(2);
	expect(tx.rssChange.createMany.mock.calls[0][0].data).toHaveLength(500);
	expect(tx.rssChange.createMany.mock.calls[0][0].data[0]).toEqual({
		userId: owner,
		revision: 7,
		position: 0,
		payload: { kind: "checkpoint" },
	});
	expect(tx.rssChange.createMany).toHaveBeenLastCalledWith({
		data: [
			{
				userId: owner,
				revision: 7,
				position: 500,
				payload: { kind: "unreadDelete", id: "article-499" },
			},
		],
	});
});

test("pruning advances each owner's floor and deletes only expired changes in the same transaction", async () => {
	const { db, tx, transaction } = fixture();
	tx.rssChange.findMany.mockResolvedValue([
		{ userId: owner, revision: 7 },
		{ userId: owner, revision: 6 },
		{ userId: "other", revision: 8 },
	]);
	await pruneRssChanges(db, new Date("2026-12-01T12:00:00.000Z"));
	expect(transaction).toHaveBeenCalledTimes(2);
	expect(tx.rssState.updateMany).toHaveBeenNthCalledWith(1, {
		where: { userId: owner, syncFloor: { lt: 7 } },
		data: { syncFloor: 7 },
	});
	expect(tx.rssChange.deleteMany).toHaveBeenNthCalledWith(1, {
		where: { userId: owner, revision: { lte: 7 }, recordedAt: { lt: date } },
	});
	expect(tx.rssChange.deleteMany).toHaveBeenNthCalledWith(2, {
		where: { userId: "other", revision: { lte: 8 }, recordedAt: { lt: date } },
	});
});
