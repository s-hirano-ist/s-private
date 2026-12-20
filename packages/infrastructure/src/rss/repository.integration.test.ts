import type {
	FeedLease,
	FeedResult,
} from "@s-hirano-ist/s-application/rss/ports";
import { createRssCommands } from "@s-hirano-ist/s-application/rss/service";
import { PrismaClient, PrismaPg } from "@s-hirano-ist/s-database";
import { extendDatabase } from "@s-hirano-ist/s-infrastructure/database";
import {
	createRssCommandRepository,
	createRssDueQuery,
	createRssQueryRepository,
} from "@s-hirano-ist/s-infrastructure/rss/repository";
import { pruneRssChanges } from "@s-hirano-ist/s-infrastructure/rss/sync";
import { tenantContext } from "@s-hirano-ist/s-infrastructure/shared/tenant-context";
import { applyTenantFilter } from "@s-hirano-ist/s-infrastructure/shared/tenant-filter";
import { randomUUID } from "node:crypto";
import {
	afterAll,
	assert,
	beforeAll,
	describe,
	expect,
	test,
	vi,
} from "vitest";
const connectionString = process.env.RSS_TEST_DATABASE_URL;
const client = new PrismaClient({
	adapter: new PrismaPg({
		connectionString:
			connectionString ??
			"postgresql://root@localhost:26257/rss_worktree_410f?sslmode=disable",
	}),
});
const db = extendDatabase(
	client,
	(model, operation, args) =>
		applyTenantFilter(model, operation, args, tenantContext.getStore()),
	() => {},
);
const commands = createRssCommandRepository(db);
const rss = { ...createRssQueryRepository(db), ...commands };
const due = createRssDueQuery(db);
const owner = "rss-integration-owner";
const asOwner = <T>(work: () => Promise<T>) =>
	tenantContext.run({ userId: owner }, work);
const source = {
	url: "https://example.com/feed",
	title: "Feed",
	folder: "Tech",
};
const result: FeedResult = {
	title: "Feed",
	notModified: false,
	etag: "v1",
	lastModified: null,
	validatorUrlHash: "a".repeat(64),
	entries: [
		{
			identity: "stable-guid",
			url: "https://example.com/one",
			title: "One",
			publishedAt: null,
		},
	],
};
async function ownedLease(): Promise<FeedLease> {
	const feed = (await rss.page(owner, 0)).feeds[0];
	await client.rssFeed.update({
		where: { id: feed.id },
		data: { lastFetchedAt: null },
	});
	const lease = await asOwner(() => rss.claim(owner, feed.id, false));
	if (!lease) throw new Error("Missing lease");
	return lease;
}
describe.skipIf(!connectionString)("RSS CockroachDB integration", () => {
	beforeAll(async () => {
		if (
			!new URL(connectionString!).pathname.startsWith("/rss_worktree_") ||
			!["localhost", "127.0.0.1"].includes(new URL(connectionString!).hostname)
		)
			throw new Error("Use a dedicated RSS test database");
		await client.rssFeed.deleteMany({ where: { userId: owner } });
		await client.rssSaved.deleteMany({ where: { userId: owner } });
	});
	afterAll(async () => {
		await client.rssFeed.deleteMany({ where: { userId: owner } });
		await client.rssSaved.deleteMany({ where: { userId: owner } });
		await client.$disconnect();
	});
	test("orders RSS across page boundaries with a deterministic date tie-breaker", async () => {
		const userId = `rss-sort-${randomUUID()}`;
		const firstFeed = randomUUID();
		const secondFeed = randomUUID();
		const feedIds = Array.from({ length: 4 }, () => [
			secondFeed,
			...Array.from({ length: 14 }, () => firstFeed),
		]).flat();
		const items = feedIds.map((feedId, index) => ({
			id: randomUUID(),
			userId,
			feedId,
			url: `https://example.com/${index}`,
			title: `Article ${index}`,
			receivedAt: new Date(Date.UTC(2026, 0, 1, 0, 0, Math.floor(index / 2))),
		}));
		const oldest = items
			.toSorted((a, b) => a.id.localeCompare(b.id))
			.toSorted((a, b) => a.receivedAt.getTime() - b.receivedAt.getTime());
		const read = (
			offset: number,
			sort: "oldest" | "feed-oldest" | "feed-newest",
			feedId?: string,
		) =>
			tenantContext.run({ userId }, () =>
				rss.page(userId, offset, feedId, "all", 0, sort),
			);
		try {
			await client.rssFeed.createMany({
				data: [
					{
						id: firstFeed,
						folder: "A",
						title: "Z",
						userId,
						url: "https://example.com/first",
					},
					{
						id: secondFeed,
						folder: "B",
						title: "A",
						userId,
						url: "https://example.com/second",
					},
				],
			});
			await client.rssUnread.createMany({ data: items });
			await client.rssSaved.createMany({
				data: items.map(({ id, title, url, receivedAt }) => ({
					id,
					userId,
					title,
					url,
					savedAt: receivedAt,
				})),
			});
			const first = await read(0, "feed-oldest");
			const second = await read(50, "feed-oldest");
			const groupA = oldest.filter(({ feedId }) => feedId === firstFeed);
			const groupB = oldest.filter(({ feedId }) => feedId === secondFeed);
			const ids = (entries: { id: string }[]) => entries.map(({ id }) => id);
			expect(ids([...first.unread, ...second.unread])).toEqual(
				ids([...groupA, ...groupB]),
			);
			expect(ids([...first.saved, ...second.saved])).toEqual(ids(oldest));
			const newest = await read(0, "feed-newest");
			expect(ids(newest.unread)).toEqual(ids(groupA.toReversed().slice(0, 50)));
			expect(ids(newest.saved)).toEqual(ids(oldest.toReversed().slice(0, 50)));
			expect(ids((await read(0, "feed-newest", secondFeed)).unread)).toEqual(
				ids(groupB.toReversed()),
			);
			expect(ids((await read(0, "oldest")).unread)).toEqual(
				ids(oldest.slice(0, 50)),
			);
		} finally {
			await client.rssFeed.deleteMany({ where: { userId } });
			await client.rssSaved.deleteMany({ where: { userId } });
		}
	});
	test("bulk imports skip existing and intra-file duplicates and can be repeated without overwriting", async () => {
		const userId = "rss-bulk-integration-owner";
		const other = "rss-bulk-integration-other";
		const saved = Array.from({ length: 201 }, (_, index) => ({
			url: `https://example.com/bulk/${index}`,
			title: `Saved ${index}`,
			publishedAt: "2026-11-22T00:00:00Z",
		}));
		const service = createRssCommands(commands, vi.fn(), vi.fn());
		const run = <T>(work: () => Promise<T>) =>
			tenantContext.run({ userId }, work);
		try {
			await run(() =>
				rss.saveMany(userId, [
					{
						...saved[0],
						title: "Existing",
						imageUrl: "https://example.com/image.jpg",
					},
				]),
			);
			const existing = await client.rssSaved.findFirstOrThrow({
				where: { userId, url: saved[0].url },
			});
			await tenantContext.run({ userId: other }, () =>
				rss.saveMany(other, [saved[1]]),
			);
			const data = {
				feeds: [],
				saved: [...saved, saved[0], saved[100]],
				invalid: 1,
			};
			expect(await run(() => service.import(userId, data))).toEqual({
				added: 200,
				duplicates: 3,
				invalid: 1,
			});
			expect(await run(() => service.import(userId, data))).toEqual({
				added: 0,
				duplicates: 203,
				invalid: 1,
			});
			expect(await client.rssSaved.count({ where: { userId } })).toBe(201);
			expect(await client.rssSaved.count({ where: { userId: other } })).toBe(1);
			expect(await client.rssUnread.count({ where: { userId } })).toBe(0);
			expect(
				await client.rssSaved.findFirstOrThrow({
					where: { userId, url: saved[0].url },
				}),
			).toEqual(existing);
		} finally {
			await client.rssSaved.deleteMany({
				where: { userId: { in: [userId, other] } },
			});
		}
	});

	test("scheduled selection returns owners for due feeds, excluding fresh attempts and active leases", async () => {
		const now = new Date();
		const ids = Array.from({ length: 4 }, () => crypto.randomUUID());
		const userId = "rss-cron-owner";
		await client.rssFeed.createMany({
			data: [
				{
					id: ids[0],
					userId,
					url: `https://example.com/cron/${ids[0]}`,
					title: "Due",
					folder: "",
				},
				{
					id: ids[1],
					userId: "rss-cron-other",
					url: `https://example.com/cron/${ids[1]}`,
					title: "Other due",
					folder: "",
				},
				{
					id: ids[2],
					userId,
					url: `https://example.com/cron/${ids[2]}`,
					title: "Fresh",
					folder: "",
					lastFetchedAt: now,
				},
				{
					id: ids[3],
					userId,
					url: `https://example.com/cron/${ids[3]}`,
					title: "Leased",
					folder: "",
					leaseExpiresAt: new Date(now.getTime() + 60000),
				},
			],
		});
		try {
			const dueFeeds = await tenantContext.run(
				{ userId: "rss-cron", system: true },
				() => due(now, 100),
			);
			expect(dueFeeds).toEqual(
				expect.arrayContaining([
					{ id: ids[0], userId },
					{ id: ids[1], userId: "rss-cron-other" },
				]),
			);
			expect(dueFeeds.map((feed) => feed.id)).not.toContain(ids[2]);
			expect(dueFeeds.map((feed) => feed.id)).not.toContain(ids[3]);
			expect(await due(now, 1)).toHaveLength(1);
		} finally {
			await client.rssFeed.deleteMany({ where: { id: { in: ids } } });
		}
	});

	test("duplicate subscriptions, concurrent leases, and owner isolation", async () => {
		expect(await asOwner(() => rss.subscribe(owner, source))).toBe(true);
		expect(await asOwner(() => rss.subscribe(owner, source))).toBe(false);
		const lease = await ownedLease();
		expect(await asOwner(() => rss.claim(owner, lease.id, true))).toBeNull();
		expect(
			await tenantContext.run({ userId: "other" }, () =>
				rss.claim("other", lease.id, true),
			),
		).toBeNull();
		await asOwner(() => rss.complete(owner, lease, result));
		expect((await rss.page("other", 0)).unread).toEqual([]);
	});
	test("reading deletes metadata but refetching reordered or changed items never resurrects it", async () => {
		const page = await rss.page(owner, 0);
		expect(page.unreadCount).toBe(1);
		await asOwner(() => rss.save(owner, page.unread[0]));
		await tenantContext.run({ userId: "other" }, () =>
			rss.read("other", { ids: [page.unread[0].id] }),
		);
		expect((await rss.page(owner, 0)).unreadCount).toBe(1);
		await asOwner(() => rss.read(owner, { ids: [page.unread[0].id] }));
		const lease = await ownedLease();
		await asOwner(() =>
			rss.complete(owner, lease, {
				...result,
				entries: [
					{
						...result.entries[0],
						title: "Changed",
						publishedAt: "2020-01-01T00:00:00.000Z",
					},
					result.entries[0],
				],
			}),
		);
		expect((await rss.page(owner, 0)).unreadCount).toBe(0);
		expect((await rss.page(owner, 0)).savedCount).toBe(1);
		expect(await client.rssSeen.count({ where: { feedId: lease.id } })).toBe(1);
	});
	test("stale lease cannot commit after recovery, failure preserves entries and validators", async () => {
		const stale = await ownedLease();
		const before = await rss.page(owner, 0);
		await client.rssFeed.update({
			where: { id: stale.id },
			data: { leaseExpiresAt: new Date(0) },
		});
		const completion = () =>
			asOwner(() =>
				rss.complete(owner, stale, {
					...result,
					entries: [{ ...result.entries[0], identity: "stale" }],
				}),
			);
		expect(await completion()).toEqual({ status: "lease_lost" });
		const current = await ownedLease();
		expect(await completion()).toEqual({ status: "lease_lost" });
		const after = await rss.page(owner, 0);
		expect(after.unread).toEqual(before.unread);
		expect(after.snapshotRevision).toBe(before.snapshotRevision);
		await asOwner(() => rss.fail(owner, current));
		expect((await rss.page(owner, 0)).feeds[0].error).toBe("FETCH_FAILED");
		const retry = await ownedLease();
		expect(retry).toMatchObject({
			etag: "v1",
			validatorUrlHash: result.validatorUrlHash,
		});
		await asOwner(() => rss.fail(owner, retry));
	});
	test("backs off failed automatic refreshes while allowing manual recovery", async () => {
		const userId = `rss-refresh-${randomUUID()}`;
		const healthy = randomUUID();
		const failed = randomUUID();
		const now = Date.now();
		const twoHoursAgo = new Date(now - 2 * 60 * 60 * 1000);
		const sevenHoursAgo = new Date(now - 7 * 60 * 60 * 1000);
		const claim = (id: string, force: boolean) =>
			tenantContext.run({ userId }, () => rss.claim(userId, id, force));
		const dueIds = async () =>
			(await tenantContext.run({ userId }, () => due(new Date(now), 100)))
				.filter((feed) => feed.userId === userId)
				.map(({ id }) => id);

		try {
			await client.rssFeed.createMany({
				data: [
					{ ...source, id: healthy, userId, lastFetchedAt: twoHoursAgo },
					{
						...source,
						url: "https://example.com/failed",
						id: failed,
						userId,
						error: "FETCH_FAILED",
						lastFetchedAt: twoHoursAgo,
					},
				],
			});
			expect(await dueIds()).toEqual([healthy]);
			expect(await claim(failed, false)).toBeNull();
			expect(await claim(healthy, false)).not.toBeNull();

			await client.rssFeed.update({
				where: { id: failed },
				data: { lastFetchedAt: sevenHoursAgo },
			});
			expect(await dueIds()).toEqual([failed]);
			const automatic = await claim(failed, false);
			assert(automatic, "Missing automatic refresh lease");
			await tenantContext.run({ userId }, () => rss.fail(userId, automatic));
			expect(await claim(failed, true)).toBeNull();

			await client.rssFeed.update({
				where: { id: failed },
				data: { lastFetchedAt: twoHoursAgo },
			});
			const manual = await claim(failed, true);
			assert(manual, "Missing manual refresh lease");
			await tenantContext.run({ userId }, () =>
				rss.complete(userId, manual, { ...result, entries: [] }),
			);
			expect(
				await client.rssFeed.findUnique({ where: { id: failed } }),
			).toMatchObject({
				error: null,
			});
			await client.rssFeed.update({
				where: { id: failed },
				data: { lastFetchedAt: twoHoursAgo },
			});
			expect(await dueIds()).toEqual([failed]);
		} finally {
			await client.rssFeed.deleteMany({ where: { userId } });
		}
	});
	test("unsubscription cascades receipts and unread while saved links survive; saves deduplicate", async () => {
		const lease = await ownedLease();
		await asOwner(() =>
			rss.complete(owner, lease, {
				...result,
				entries: [{ ...result.entries[0], identity: "new" }],
			}),
		);
		const page = await rss.page(owner, 0);
		expect(await asOwner(() => rss.save(owner, page.unread[0]))).toMatchObject({
			added: false,
			saved: { id: page.saved[0].id },
		});
		await tenantContext.run({ userId: "other" }, () =>
			rss.unsubscribe("other", lease.id),
		);
		expect((await rss.page(owner, 0)).feeds).toHaveLength(1);
		await asOwner(() => rss.unsubscribe(owner, lease.id));
		expect(await rss.page(owner, 0)).toMatchObject({
			feeds: [],
			unread: [],
			savedCount: 1,
		});
		expect(await client.rssSeen.count()).toBe(0);
		await asOwner(() => rss.unsave(owner, page.saved[0].id));
		expect((await rss.page(owner, 0)).savedCount).toBe(0);
	});
	test("manual refresh repairs existing unread and saved titles without restoring read articles", async () => {
		await asOwner(() => rss.subscribe(owner, source));
		const first = await ownedLease();
		await asOwner(() =>
			rss.complete(owner, first, {
				...result,
				entries: [{ ...result.entries[0], title: "\uFFFD\uFFFD" }],
			}),
		);
		const before = await rss.page(owner, 0);
		await asOwner(() => rss.save(owner, before.unread[0]));
		const correction = {
			...result,
			repairMetadata: true,
			entries: [{ ...result.entries[0], title: "日本語" }],
		};
		const second = await ownedLease();
		await asOwner(() => rss.complete(owner, second, correction));
		const after = await rss.page(owner, 0);
		expect(after.unread).toHaveLength(1);
		expect(after.unread[0]).toMatchObject({
			id: before.unread[0].id,
			title: "日本語",
		});
		expect(after.saved[0].title).toBe("日本語");
		await asOwner(() => rss.read(owner, { ids: [after.unread[0].id] }));
		const third = await ownedLease();
		await asOwner(() => rss.complete(owner, third, correction));
		expect((await rss.page(owner, 0)).unreadCount).toBe(0);
	});
	test.each([
		{
			title: "日本語",
			url: "https://japan.cnet.com/article/35254934/",
			damaged: "æ—¥æœ¬èªž",
		},
		{
			title: "[法林岳之] 36万円のiPhone Duo",
			url: "https://k-tai.watch.impress.co.jp/docs/column/congress/2155298.html",
			damaged:
				"[&#x6CD5;&#x6797;&#x5CB3;&#x4E4B;] 36&#19975;&#20870;のiPhone Duo",
		},
	])(
		"manual repair fixes $url while preserving normal titles and other owners",
		async ({ title, url, damaged }) => {
			const entry = { identity: url, url, title, publishedAt: null };
			expect(damaged).not.toContain("\uFFFD");
			const first = await ownedLease();
			await asOwner(() =>
				rss.complete(owner, first, {
					...result,
					entries: [
						{ ...entry, title: damaged },
						{
							...entry,
							url: `${url}?custom`,
							identity: `${url}?custom`,
							title: "自分のタイトル",
						},
					],
				}),
			);
			await asOwner(() => rss.save(owner, { ...entry, title: damaged }));
			await tenantContext.run({ userId: "rss-repair-other" }, () =>
				rss.save("rss-repair-other", { ...entry, title: damaged }),
			);
			try {
				const before = await rss.page(owner, 0);
				const second = await ownedLease();
				await asOwner(() =>
					rss.complete(owner, second, {
						...result,
						repairMetadata: true,
						entries: [
							entry,
							{ ...entry, url: `${url}?custom`, identity: `${url}?custom` },
						],
					}),
				);
				const after = await rss.page(owner, 0);
				expect(after.unread.find((row) => row.url === url)).toMatchObject({
					title,
					id: before.unread.find((row) => row.url === url)?.id,
				});
				expect(after.saved.find((row) => row.url === url)?.title).toBe(title);
				expect(
					after.unread.find((row) => row.url.endsWith("?custom"))?.title,
				).toBe("自分のタイトル");
				expect((await rss.page("rss-repair-other", 0)).saved[0].title).toBe(
					damaged,
				);
				const repaired = after.unread.find((row) => row.url === url)!;
				await asOwner(() => rss.read(owner, { ids: [repaired.id] }));
				const third = await ownedLease();
				await asOwner(() =>
					rss.complete(owner, third, {
						...result,
						repairMetadata: true,
						entries: [entry],
					}),
				);
				expect(
					(await rss.page(owner, 0)).unread.some((row) => row.url === url),
				).toBe(false);
			} finally {
				await client.rssSaved.deleteMany({
					where: { userId: "rss-repair-other" },
				});
			}
		},
	);
	test("thumbnail ingestion, saving, star lookup across saved pages, and manual backfill", async () => {
		const userId = "rss-thumbnail-owner";
		const run = <T>(work: () => Promise<T>) =>
			tenantContext.run({ userId }, work);
		const imageUrl = "https://cdn.example.com/article.jpg";
		try {
			await run(() =>
				rss.subscribe(userId, {
					...source,
					url: "https://example.com/images-feed",
				}),
			);
			const feed = (await rss.page(userId, 0)).feeds[0];
			const lease = await run(() => rss.claim(userId, feed.id, false));
			expect(lease).not.toBeNull();
			await run(() =>
				rss.complete(userId, lease!, {
					...result,
					entries: [{ ...result.entries[0], imageUrl }],
				}),
			);
			const unread = (await rss.page(userId, 0)).unread[0];
			expect(unread.imageUrl).toBe(imageUrl);
			expect(unread.savedId).toBeNull();
			await run(() => rss.save(userId, unread));
			const saved = (await rss.page(userId, 0)).saved[0];
			expect(saved.imageUrl).toBe(imageUrl);
			// Hide the saved target beyond the first page. Its unread star must still be filled.
			await client.rssSaved.createMany({
				data: Array.from({ length: 51 }, (_, index) => ({
					id: crypto.randomUUID(),
					userId,
					url: `https://example.com/later-${index}`,
					title: "Later",
					savedAt: new Date(Date.now() + 1000),
				})),
			});
			const page = await rss.page(userId, 0);
			expect(page.saved.some((entry) => entry.id === saved.id)).toBe(false);
			expect(page.unread[0].savedId).toBe(saved.id);
			await run(() => rss.unsave(userId, saved.id));
			expect((await rss.page(userId, 0)).unread[0].savedId).toBeNull();
			await run(() => rss.save(userId, { ...unread, imageUrl: null }));
			await client.rssUnread.updateMany({
				where: { userId },
				data: { imageUrl: null },
			});
			await client.rssFeed.update({
				where: { id: feed.id },
				data: { lastFetchedAt: null },
			});
			const repairLease = await run(() => rss.claim(userId, feed.id, true));
			await run(() =>
				rss.complete(userId, repairLease!, {
					...result,
					repairMetadata: true,
					entries: [{ ...result.entries[0], imageUrl }],
				}),
			);
			expect((await rss.page(userId, 0)).unread[0].imageUrl).toBe(imageUrl);
			const repaired = await client.rssSaved.findFirstOrThrow({
				where: { userId, url: unread.url },
			});
			expect(repaired.imageUrl).toBe(imageUrl);
			await run(async () =>
				rss.read(userId, {
					snapshotRevision: (await rss.page(userId, 0)).snapshotRevision,
				}),
			);
			expect((await rss.page(userId, 0)).unreadCount).toBe(0);
			expect((await rss.page(userId, 0)).savedCount).toBe(52);
		} finally {
			await client.rssFeed.deleteMany({ where: { userId } });
			await client.rssSaved.deleteMany({ where: { userId } });
		}
	});
});

describe.skipIf(!connectionString)("RSS snapshot boundaries", () => {
	const userId = "rss-snapshot-owner";
	const run = <T>(work: () => Promise<T>) =>
		tenantContext.run({ userId }, work);
	async function ingest(feedId: string, prefix: string, count: number) {
		await client.rssFeed.update({
			where: { id: feedId },
			data: { lastFetchedAt: null },
		});
		const lease = await run(() => rss.claim(userId, feedId, true));
		expect(lease).not.toBeNull();
		await run(() =>
			rss.complete(userId, lease!, {
				...result,
				entries: Array.from({ length: count }, (_, i) => ({
					identity: `${prefix}-${i}`,
					url: `https://example.com/${prefix}/${i}`,
					title: `${prefix}-${i}`,
					publishedAt: null,
				})),
			}),
		);
	}
	async function reset() {
		if (
			!connectionString ||
			!["localhost", "127.0.0.1"].includes(
				new URL(connectionString).hostname,
			) ||
			!new URL(connectionString).pathname.startsWith("/rss_worktree_")
		)
			throw new Error("Use a dedicated local RSS test database");
		await client.rssFeed.deleteMany({ where: { userId } });
		await client.rssChange.deleteMany({ where: { userId } });
		await client.rssState.deleteMany({ where: { userId } });
		await client.rssSaved.deleteMany({ where: { userId } });
	}
	test("sync keysets survive deletions and the journal freezes, paginates, and expires", async () => {
		await reset();
		try {
			await run(() => rss.subscribe(userId, source));
			const status = await run(() => rss.page(userId, 0, undefined, "feeds"));
			const feed = status.feeds[0];
			const base = status.snapshotRevision;
			await ingest(feed.id, "delta", 125);
			const first = await run(() => rss.bootstrap(userId, "unread"));
			expect(first.count).toBe(125);
			expect(first.unread).toHaveLength(50);
			const article = first.unread[0];
			const firstDelta = await run(() => rss.changes(userId, base));
			expect(firstDelta.changes).toHaveLength(99);
			expect(firstDelta.nextCursor).not.toBeNull();
			await run(() => rss.read(userId, { ids: [article.id] }));
			const second = await run(() =>
				rss.bootstrap(userId, "unread", first.nextCursor!),
			);
			expect(second.unread).toHaveLength(50);
			expect(
				new Set([...first.unread, ...second.unread].map(({ id }) => id)).size,
			).toBe(100);
			const frozen = await run(() =>
				rss.changes(
					userId,
					base,
					firstDelta.throughRevision,
					firstDelta.nextCursor!,
				),
			);
			expect(frozen.nextCursor).toBeNull();
			expect([...firstDelta.changes, ...frozen.changes]).toHaveLength(125);
			expect(frozen.changes.every(({ kind }) => kind === "unreadUpsert")).toBe(
				true,
			);
			await run(() => rss.save(userId, article));
			const saved = await run(() => rss.bootstrap(userId, "saved"));
			await run(() => rss.unsave(userId, saved.saved[0].id));
			await run(() => rss.unsubscribe(userId, feed.id));
			const updates = await run(() =>
				rss.changes(userId, firstDelta.throughRevision),
			);
			expect(updates.changes.map(({ kind }) => kind)).toEqual([
				"unreadDelete",
				"savedUpsert",
				"savedDelete",
				"feedDelete",
			]);
			expect(updates.changes[0]).toEqual({
				kind: "unreadDelete",
				id: article.id,
			});
			expect(updates.feeds).toEqual([]);
			const current = await run(() =>
				rss.changes(userId, updates.throughRevision),
			);
			expect(current).toMatchObject({
				reset: false,
				changes: [],
				nextCursor: null,
			});
			await client.rssChange.updateMany({
				where: { userId, revision: { lte: firstDelta.throughRevision } },
				data: { recordedAt: new Date(0) },
			});
			await tenantContext.run({ userId: "rss-cron", system: true }, () =>
				pruneRssChanges(db, new Date()),
			);
			expect(await run(() => rss.changes(userId, base))).toMatchObject({
				reset: true,
				changes: [],
			});
			expect(
				await run(() => rss.changes(userId, firstDelta.throughRevision)),
			).toMatchObject({ reset: false });
		} finally {
			await reset();
		}
	});
	test("page two is stable across new arrivals; mark-all removes only the observed generation", async () => {
		await reset();
		try {
			await run(() => rss.subscribe(userId, source));
			const feedId = (await rss.page(userId, 0)).feeds[0].id;
			await ingest(feedId, "original", 61);
			const snapshot = await rss.page(userId, 50, undefined, "unread");
			await ingest(feedId, "new", 5);
			const unchanged = await rss.page(
				userId,
				50,
				undefined,
				"unread",
				snapshot.snapshotRevision,
			);
			expect(unchanged.unread.map((entry) => entry.id)).toEqual(
				snapshot.unread.map((entry) => entry.id),
			);
			expect(unchanged).toMatchObject({
				unreadCount: 61,
				newerCount: 5,
				offset: 50,
			});
			await run(() =>
				rss.read(userId, { snapshotRevision: snapshot.snapshotRevision }),
			);
			const empty = await rss.page(
				userId,
				50,
				undefined,
				"unread",
				snapshot.snapshotRevision,
			);
			expect(empty).toMatchObject({
				unread: [],
				unreadCount: 0,
				newerCount: 5,
				offset: 0,
			});
			const latest = await rss.page(userId, 0, undefined, "unread");
			expect(latest.unread).toHaveLength(5);
			expect(
				latest.unread.every((entry) => entry.title.startsWith("new-")),
			).toBe(true);
			expect(latest.snapshotRevision).toBeGreaterThan(
				snapshot.snapshotRevision,
			);
			// Re-observing already seen GUIDs must not resurrect the 61 read articles.
			await ingest(feedId, "original", 61);
			expect((await rss.page(userId, 0)).unreadCount).toBe(5);
		} finally {
			await reset();
		}
	});
	test("concurrent ingestion and filtered mark-all preserve new and other-feed articles", async () => {
		await reset();
		try {
			await run(() => rss.subscribe(userId, source));
			await run(() =>
				rss.subscribe(userId, {
					...source,
					url: "https://example.com/other-feed",
				}),
			);
			const [first, second] = (await rss.page(userId, 0)).feeds;
			await ingest(first.id, "first", 2);
			await ingest(second.id, "second", 3);
			const snapshot = await rss.page(userId, 0, first.id, "unread");
			await Promise.all([
				ingest(first.id, "arriving", 4),
				run(() =>
					rss.read(userId, {
						feedId: first.id,
						snapshotRevision: snapshot.snapshotRevision,
					}),
				),
			]);
			expect(
				await rss.page(
					userId,
					0,
					first.id,
					"unread",
					snapshot.snapshotRevision,
				),
			).toMatchObject({ unreadCount: 0, newerCount: 4 });
			expect((await rss.page(userId, 0, second.id, "unread")).unreadCount).toBe(
				3,
			);
			expect((await rss.page("another-owner", 0)).unreadCount).toBe(0);
			const latest = await rss.page(userId, 0);
			expect(latest.unreadCount).toBe(7);
		} finally {
			await reset();
		}
	});
	test("five parallel feed commits, page reads and duplicate saves settle without data loss", async () => {
		await reset();
		try {
			for (let index = 0; index < 5; index++) {
				await run(() =>
					rss.subscribe(userId, {
						...source,
						url: `https://example.com/load/${index}`,
					}),
				);
			}
			const feeds = (await rss.page(userId, 0)).feeds;
			const leases = await Promise.all(
				feeds.map((feed) => run(() => rss.claim(userId, feed.id, true))),
			);
			const boundary = (await rss.page(userId, 0)).snapshotRevision;
			await Promise.all([
				...leases.map((lease, index) =>
					run(() =>
						rss.complete(userId, lease!, {
							...result,
							entries: [
								{
									...result.entries[0],
									identity: `load-${index}`,
									url: `https://example.com/load/article/${index}`,
								},
							],
						}),
					),
				),
				...Array.from({ length: 5 }, () =>
					rss.page(userId, 0, undefined, "unread", boundary),
				),
			]);
			const latest = await rss.page(userId, 0);
			expect(latest.unreadCount).toBe(5);
			expect(
				new Set(
					(await client.rssUnread.findMany({ where: { userId } })).map(
						(row) => row.revision,
					),
				).size,
			).toBe(5);
			const saves = await Promise.all(
				Array.from({ length: 5 }, () =>
					run(() => rss.save(userId, latest.unread[0])),
				),
			);
			expect(saves.filter((value) => value.added)).toHaveLength(1);
			expect(new Set(saves.map((value) => value.saved.id)).size).toBe(1);
			await run(() => rss.read(userId, { snapshotRevision: boundary }));
			expect((await rss.page(userId, 0)).unreadCount).toBe(5);
		} finally {
			await reset();
		}
	});
	test("a bulk read commits all selected IDs in one revision and leaves unselected entries unread", async () => {
		await reset();
		try {
			await run(() => rss.subscribe(userId, source));
			const start = await rss.page(userId, 0, undefined, "feeds");
			const feedId = start.feeds[0].id;
			const entries = Array.from({ length: 1001 }, (_, index) => ({
				id: randomUUID(),
				userId,
				feedId,
				title: `Article ${index}`,
				url: `https://example.com/article/${index}`,
				receivedAt: new Date(),
				revision: start.snapshotRevision,
			}));
			const unselected = { ...entries[0], id: randomUUID() };
			await client.rssUnread.createMany({ data: [...entries, unselected] });

			const ids = entries.map(({ id }) => id);
			await run(() => rss.read(userId, { ids }));

			const page = await rss.page(userId, 0, undefined, "unread");
			expect(page.snapshotRevision).toBe(start.snapshotRevision + 1);
			expect(page.unread.map(({ id }) => id)).toEqual([unselected.id]);
			const journal = await client.rssChange.findMany({
				where: { userId, revision: page.snapshotRevision },
				orderBy: { position: "asc" },
				select: { payload: true },
			});
			expect(journal[0].payload).toEqual({ kind: "checkpoint" });
			expect(journal).toHaveLength(ids.length + 1);
			expect(new Set(journal.slice(1).map(({ payload }) => payload))).toEqual(
				new Set(ids.map((id) => ({ kind: "unreadDelete", id }))),
			);
		} finally {
			await reset();
		}
	});
	test("feed-only checks report the same revision until the reader data changes", async () => {
		await reset();
		try {
			const revision = async () =>
				(await rss.page(userId, 0, undefined, "feeds")).snapshotRevision;
			await run(() => rss.subscribe(userId, source));
			const start = await revision();
			const [feed] = (await rss.page(userId, 0, undefined, "feeds")).feeds;
			await ingest(feed.id, "revision", 1);
			const unread = (await rss.page(userId, 0, undefined, "unread")).unread[0];
			expect(await revision()).toBe(start + 1);
			await ingest(feed.id, "revision", 1);
			expect(await revision()).toBe(start + 1);
			await run(() => rss.save(userId, unread));
			expect(await revision()).toBe(start + 2);
			await run(() => rss.save(userId, unread));
			expect(await revision()).toBe(start + 2);
			await run(() => rss.read(userId, { ids: [unread.id] }));
			expect(await revision()).toBe(start + 3);
			await run(() => rss.read(userId, { ids: [unread.id] }));
			expect(await revision()).toBe(start + 3);
		} finally {
			await reset();
		}
	});
	test("independent concurrent feeds receive unique generations and future boundaries are clamped", async () => {
		await reset();
		try {
			await run(() => rss.subscribe(userId, source));
			await run(() =>
				rss.subscribe(userId, {
					...source,
					url: "https://example.com/parallel",
				}),
			);
			const subscriptions = await rss.page(userId, 0);
			const [first, second] = subscriptions.feeds;
			const firstRevision = subscriptions.snapshotRevision + 1;
			const secondRevision = firstRevision + 1;
			await Promise.all([
				ingest(first.id, "parallel-first", 1),
				ingest(second.id, "parallel-second", 1),
			]);
			const rows = await client.rssUnread.findMany({
				where: { userId },
				orderBy: { revision: "asc" },
			});
			expect(rows.map((row) => row.revision)).toEqual([
				firstRevision,
				secondRevision,
			]);
			expect(await rss.page(userId, 0, undefined, "unread", 999)).toMatchObject(
				{ snapshotRevision: secondRevision, unreadCount: 2, newerCount: 0 },
			);
			expect(
				await rss.page(userId, 0, undefined, "unread", firstRevision),
			).toMatchObject({
				snapshotRevision: firstRevision,
				unreadCount: 1,
				newerCount: 1,
			});
		} finally {
			await reset();
			await client.$disconnect();
		}
	});
});
