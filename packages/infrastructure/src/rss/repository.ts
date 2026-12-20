import type {
	RssCommandRepository,
	RssQueryRepository,
} from "@s-hirano-ist/s-application/rss/ports";
import type {
	EntryInput,
	FeedInput,
	ParsedEntry,
	RssChange,
} from "@s-hirano-ist/s-core/rss/types";
import type { DatabaseClient } from "@s-hirano-ist/s-infrastructure/database";
import {
	withTransactionRetry,
	type TransactionRetryResult,
} from "@s-hirano-ist/s-database";
import {
	createRssSyncRepository,
	recordChanges,
	savedEntry,
	unreadEntry,
} from "@s-hirano-ist/s-infrastructure/rss/sync";
import { needsTitleRepair } from "@s-hirano-ist/s-infrastructure/rss/title-repair";
import { createHash, randomUUID } from "node:crypto";

const minute = 60_000;
const hour = 60 * minute;
const fetchFailed = "FETCH_FAILED";
const hash = (identity: string) =>
	createHash("sha256").update(identity).digest();

function refreshDue(now: Date, force = false) {
	const before = (interval: number) => ({
		lt: new Date(now.getTime() - interval),
	});
	return {
		AND: [
			{
				OR: force
					? [{ lastFetchedAt: null }, { lastFetchedAt: before(minute) }]
					: [
							{ lastFetchedAt: null },
							{ lastFetchedAt: before(6 * hour) },
							{
								lastFetchedAt: before(hour),
								OR: [{ error: null }, { error: { not: fetchFailed } }],
							},
						],
			},
			{ OR: [{ leaseExpiresAt: null }, { leaseExpiresAt: { lt: now } }] },
		],
	};
}

function advanceRevision(tx: Pick<DatabaseClient, "rssState">, userId: string) {
	return tx.rssState.upsert({
		where: { userId },
		create: { userId, revision: 1 },
		update: { revision: { increment: 1 } },
	});
}

export function createRssQueryRepository(
	db: DatabaseClient,
	onRetryComplete?: (result: TransactionRetryResult) => void,
): RssQueryRepository {
	const retry = <T>(work: () => Promise<T>) =>
		withTransactionRetry(work, { onComplete: onRetryComplete });
	return {
		...createRssSyncRepository(db, retry),
		async page(
			userId,
			offset,
			feedId,
			requestedView,
			snapshotRevision,
			sort = "newest",
		) {
			const view = requestedView ?? "all";
			const direction = sort.endsWith("oldest") ? "asc" : "desc";
			const groupByFeed = !feedId && sort.startsWith("feed-");
			return retry(() =>
				db.$transaction(async (tx) => {
					const current =
						(await tx.rssState.findUnique({ where: { userId } }))?.revision ??
						0;
					// A future client boundary must never include later, unobserved arrivals.
					const revision = Math.min(snapshotRevision ?? current, current);
					const includeUnread = view === "all" || view === "unread";
					const includeSaved = view === "all" || view === "saved";
					const unreadWhere = { userId, feedId, revision: { lte: revision } };
					const [unreadCount, savedCount, newerCount] = await Promise.all([
						includeUnread ? tx.rssUnread.count({ where: unreadWhere }) : 0,
						includeSaved ? tx.rssSaved.count({ where: { userId } }) : 0,
						includeUnread
							? tx.rssUnread.count({
									where: { userId, feedId, revision: { gt: revision } },
								})
							: 0,
					]);
					let total = unreadCount;
					if (view === "saved") total = savedCount;
					if (view === "all") total = Math.max(unreadCount, savedCount);
					const effectiveOffset = Math.min(
						offset,
						Math.max(0, Math.floor((total - 1) / 50) * 50),
					);
					const [feeds, unread, saved] = await Promise.all([
						tx.rssFeed.findMany({
							where: { userId },
							orderBy: [{ folder: "asc" }, { title: "asc" }, { id: "asc" }],
						}),
						includeUnread
							? tx.rssUnread.findMany({
									where: unreadWhere,
									orderBy: [
										...(groupByFeed
											? ([
													{ feed: { folder: "asc" } },
													{ feed: { title: "asc" } },
													{ feedId: "asc" },
												] as const)
											: []),
										{ receivedAt: direction },
										{ id: direction },
									],
									skip: effectiveOffset,
									take: 50,
								})
							: [],
						includeSaved
							? tx.rssSaved.findMany({
									where: { userId },
									orderBy: [{ savedAt: direction }, { id: direction }],
									skip: effectiveOffset,
									take: 50,
								})
							: [],
					]);
					const stars =
						unread.length > 0
							? await tx.rssSaved.findMany({
									where: {
										userId,
										url: { in: unread.map((entry) => entry.url) },
									},
									select: { id: true, url: true },
								})
							: [];
					const savedIds = new Map(stars.map((entry) => [entry.url, entry.id]));
					return {
						snapshotRevision: revision,
						newerCount,
						offset: effectiveOffset,
						feeds: feeds.map(
							({ id, url, title, folder, lastFetchedAt, error }) => ({
								id,
								url,
								title,
								folder,
								lastFetchedAt: lastFetchedAt?.toISOString() ?? null,
								error,
							}),
						),
						unread: unread.map(
							({
								id,
								feedId: source,
								url,
								title,
								imageUrl,
								publishedAt,
								receivedAt,
							}) => ({
								id,
								feedId: source,
								savedId: savedIds.get(url) ?? null,
								imageUrl: imageUrl ?? null,
								url,
								title,
								publishedAt: publishedAt?.toISOString() ?? null,
								receivedAt: receivedAt.toISOString(),
							}),
						),
						saved: saved.map(
							({ id, url, title, imageUrl, publishedAt, savedAt }) => ({
								imageUrl: imageUrl ?? null,
								id,
								url,
								title,
								publishedAt: publishedAt?.toISOString() ?? null,
								savedAt: savedAt.toISOString(),
							}),
						),
						unreadCount,
						savedCount,
					};
				}),
			);
		},
	};
}

export function createRssDueQuery(db: DatabaseClient) {
	return (now: Date, limit: number) =>
		db.rssFeed.findMany({
			where: refreshDue(now),
			orderBy: [
				{ lastFetchedAt: { sort: "asc", nulls: "first" } },
				{ id: "asc" },
			],
			take: limit,
			select: { id: true, userId: true },
		});
}

export function createRssCommandRepository(
	db: DatabaseClient,
	onRetryComplete?: (result: TransactionRetryResult) => void,
): RssCommandRepository {
	const retry = <T>(work: () => Promise<T>) =>
		withTransactionRetry(work, { onComplete: onRetryComplete });
	const mutate = (
		userId: string,
		write: (
			tx: Pick<DatabaseClient, "rssFeed" | "rssUnread" | "rssSaved">,
		) => Promise<{ changes?: RssChange[]; count: number }>,
	) =>
		retry(() =>
			db.$transaction(async (tx) => {
				const { count, changes = [] } = await write(tx);
				if (count > 0) {
					const { revision } = await advanceRevision(tx, userId);
					await recordChanges(tx, userId, revision, changes);
				}
				return count;
			}),
		);
	return {
		async subscribe(userId: string, input: FeedInput) {
			const count = await mutate(userId, (tx) =>
				tx.rssFeed.createMany({
					data: [{ ...input, userId, id: randomUUID() }],
					skipDuplicates: true,
				}),
			);
			return count > 0;
		},
		async unsubscribe(userId, id) {
			await mutate(userId, async (tx) => {
				const { count } = await tx.rssFeed.deleteMany({
					where: { userId, id },
				});
				return { count, changes: [{ kind: "feedDelete", id }] };
			});
		},
		async read(userId, input) {
			await mutate(userId, async (tx) => {
				const ids = input.ids;
				const where = {
					userId,
					feedId: input.feedId,
					...(input.snapshotRevision === undefined
						? {}
						: { revision: { lte: input.snapshotRevision } }),
				};
				if (!ids) return deleteUnread(where);

				// Bound SQL parameters while committing the entire request in one revision.
				const batchSize = 1000;
				const deletions: RssChange[] = [];
				let deletedCount = 0;
				for (let offset = 0; offset < ids.length; offset += batchSize) {
					const batch = await deleteUnread({
						...where,
						id: { in: ids.slice(offset, offset + batchSize) },
					});
					deletedCount += batch.count;
					deletions.push(...batch.changes);
				}
				return { count: deletedCount, changes: deletions };

				async function deleteUnread(
					filter: typeof where & { id?: { in: string[] } },
				) {
					const rows = await tx.rssUnread.findMany({
						where: filter,
						select: { id: true },
					});
					const { count } = await tx.rssUnread.deleteMany({ where: filter });
					const changes: RssChange[] = rows.map(({ id }) => ({
						kind: "unreadDelete",
						id,
					}));
					return { count, changes };
				}
			});
		},
		async save(userId: string, input: EntryInput) {
			return retry(() =>
				db.$transaction(async (tx) => {
					const { count } = await tx.rssSaved.createMany({
						data: [
							{
								url: input.url,
								title: input.title,
								imageUrl: input.imageUrl ?? null,
								publishedAt: input.publishedAt
									? new Date(input.publishedAt)
									: null,
								userId,
								id: randomUUID(),
								savedAt: new Date(),
							},
						],
						skipDuplicates: true,
					});
					const row = await tx.rssSaved.findFirstOrThrow({
						where: { userId, url: input.url },
					});
					const saved = savedEntry(row);
					if (count > 0) {
						const { revision } = await advanceRevision(tx, userId);
						await recordChanges(tx, userId, revision, [
							{ kind: "savedUpsert", saved },
						]);
					}
					return { added: count > 0, saved };
				}),
			);
		},
		async saveMany(userId, entries) {
			if (entries.length === 0) return 0;
			// Imports only need the inserted count, avoiding a transaction and read per entry.
			const data = entries.map((entry) => ({
				url: entry.url,
				title: entry.title,
				imageUrl: entry.imageUrl ?? null,
				publishedAt: entry.publishedAt ? new Date(entry.publishedAt) : null,
				userId,
				id: randomUUID(),
				savedAt: new Date(),
			}));
			return mutate(userId, async (tx) => {
				const { count } = await tx.rssSaved.createMany({
					data,
					skipDuplicates: true,
				});
				if (count === 0) return { count };
				const rows =
					count === data.length
						? data
						: await tx.rssSaved.findMany({
								where: { userId, id: { in: data.map((row) => row.id) } },
							});
				return {
					count,
					changes: rows.map((row) => ({
						kind: "savedUpsert",
						saved: savedEntry(row),
					})),
				};
			});
		},
		async unsave(userId, id) {
			await mutate(userId, async (tx) => {
				const { count } = await tx.rssSaved.deleteMany({
					where: { userId, id },
				});
				return { count, changes: [{ kind: "savedDelete", id }] };
			});
		},
		async claim(userId, id, force) {
			const now = new Date();
			const token = randomUUID();
			return retry(() =>
				db.$transaction(async (tx) => {
					const result = await tx.rssFeed.updateMany({
						where: {
							userId,
							id,
							...refreshDue(now, force),
						},
						data: {
							leaseToken: token,
							leaseExpiresAt: new Date(now.getTime() + minute),
						},
					});
					if (!result.count) return null;
					const feed = await tx.rssFeed.findFirstOrThrow({
						where: { id, userId },
					});
					return {
						...feed,
						token,
						lastFetchedAt: feed.lastFetchedAt?.toISOString() ?? null,
					};
				}),
			);
		},
		async complete(userId, lease, result) {
			return retry(() =>
				db.$transaction(async (tx) => {
					const now = new Date();
					const locked = await tx.rssFeed.updateMany({
						where: {
							id: lease.id,
							userId,
							leaseToken: lease.token,
							leaseExpiresAt: { gt: now },
						},
						data: {
							leaseToken: null,
							leaseExpiresAt: null,
							lastFetchedAt: now,
							error: null,
							...(result.notModified
								? {}
								: {
										etag: result.etag,
										lastModified: result.lastModified,
										validatorUrlHash: result.validatorUrlHash,
										title: result.title || lease.title,
									}),
						},
					});
					if (!locked.count) return { status: "lease_lost" };
					if (result.notModified)
						return { status: "applied", changed: Boolean(lease.error) };
					const titleChanged =
						Boolean(result.title) && result.title !== lease.title;
					const changes = result.repairMetadata
						? await repairArticleMetadata(tx, userId, lease.id, result.entries)
						: [];
					const unique = new Map(
						result.entries.map((entry) => [
							hash(entry.identity).toString("hex"),
							entry,
						]),
					);
					const known =
						unique.size > 0
							? await tx.rssSeen.findMany({
									where: {
										feedId: lease.id,
										hash: {
											in: [...unique.keys()].map((key) =>
												Buffer.from(key, "hex"),
											),
										},
									},
									select: { hash: true },
								})
							: [];
					for (const row of known)
						unique.delete(Buffer.from(row.hash).toString("hex"));
					if (unique.size === 0) {
						if (titleChanged || changes.length > 0) {
							const { revision } = await advanceRevision(tx, userId);
							await recordChanges(tx, userId, revision, changes);
						}
						return {
							status: "applied",
							changed:
								titleChanged ||
								Boolean(lease.error) ||
								Boolean(result.repairMetadata),
						};
					}
					await tx.rssSeen.createMany({
						data: [...unique.keys()].map((key) => ({
							feedId: lease.id,
							hash: Buffer.from(key, "hex"),
						})),
					});
					const state = await advanceRevision(tx, userId);
					const data = [...unique.values()].map((entry) => ({
						url: entry.url,
						title: entry.title,
						imageUrl: entry.imageUrl ?? null,
						id: randomUUID(),
						userId,
						feedId: lease.id,
						publishedAt: entry.publishedAt ? new Date(entry.publishedAt) : null,
						receivedAt: now,
						revision: state.revision,
					}));
					await tx.rssUnread.createMany({ data });
					for (const row of data)
						changes.push({ kind: "unreadUpsert", unread: unreadEntry(row) });
					await recordChanges(tx, userId, state.revision, changes);
					return { status: "applied", changed: true };
				}),
			);
		},
		async fail(userId, lease) {
			await retry(() =>
				db.rssFeed.updateMany({
					where: { id: lease.id, userId, leaseToken: lease.token },
					data: {
						leaseToken: null,
						leaseExpiresAt: null,
						error: fetchFailed,
						lastFetchedAt: new Date(),
					},
				}),
			);
		},
	};
}

async function repairArticleMetadata(
	tx: Pick<DatabaseClient, "rssUnread" | "rssSaved">,
	userId: string,
	feedId: string,
	entries: ParsedEntry[],
): Promise<RssChange[]> {
	const repairedUnread = new Set<string>();
	const repairedSaved = new Set<string>();
	await fillMissingImages(
		tx,
		userId,
		feedId,
		entries,
		repairedUnread,
		repairedSaved,
	);

	// Repair existing damaged titles only; never recreate read rows or overwrite custom titles.
	const titles = new Map(
		entries
			.filter((entry) => !entry.title.includes("\uFFFD"))
			.map((entry) => [entry.url, entry.title]),
	);
	const where = {
		userId,
		url: { in: [...titles.keys()] },
	};
	const [unread, saved] = await Promise.all([
		tx.rssUnread.findMany({
			where: { ...where, feedId },
			select: { id: true, url: true, title: true },
		}),
		tx.rssSaved.findMany({
			where,
			select: { id: true, url: true, title: true },
		}),
	]);
	for (const row of unread) {
		const title = titles.get(row.url);
		if (title === undefined || !needsTitleRepair(row.title, title)) continue;
		const { count } = await tx.rssUnread.updateMany({
			where: {
				id: row.id,
				userId,
				feedId,
				title: row.title,
			},
			data: { title },
		});
		if (count > 0) repairedUnread.add(row.id);
	}
	for (const row of saved) {
		const title = titles.get(row.url);
		if (title === undefined || !needsTitleRepair(row.title, title)) continue;
		const { count } = await tx.rssSaved.updateMany({
			where: { id: row.id, userId, title: row.title },
			data: { title },
		});
		if (count > 0) repairedSaved.add(row.id);
	}
	const [updatedUnread, updatedSaved] = await Promise.all([
		repairedUnread.size > 0
			? tx.rssUnread.findMany({
					where: { userId, id: { in: [...repairedUnread] } },
				})
			: [],
		repairedSaved.size > 0
			? tx.rssSaved.findMany({
					where: { userId, id: { in: [...repairedSaved] } },
				})
			: [],
	]);
	return [
		...updatedUnread.map((row): RssChange => ({
			kind: "unreadUpsert",
			unread: unreadEntry(row),
		})),
		...updatedSaved.map((row): RssChange => ({
			kind: "savedUpsert",
			saved: savedEntry(row),
		})),
	];
}

async function fillMissingImages(
	tx: Pick<DatabaseClient, "rssUnread" | "rssSaved">,
	userId: string,
	feedId: string,
	entries: ParsedEntry[],
	repairedUnread: Set<string>,
	repairedSaved: Set<string>,
) {
	const images = new Map(
		entries
			.filter((entry) => entry.imageUrl)
			.map((entry) => [entry.url, entry.imageUrl]),
	);
	const imageWhere = {
		userId,
		url: { in: [...images.keys()] },
		imageUrl: null,
	};
	const [unreadImages, savedImages] = await Promise.all([
		tx.rssUnread.findMany({
			where: { ...imageWhere, feedId: feedId },
			select: { id: true, url: true },
		}),
		tx.rssSaved.findMany({
			where: imageWhere,
			select: { id: true, url: true },
		}),
	]);
	for (const row of unreadImages) {
		const imageUrl = images.get(row.url);
		if (!imageUrl) continue;
		const { count } = await tx.rssUnread.updateMany({
			where: { id: row.id, userId, feedId: feedId, imageUrl: null },
			data: { imageUrl },
		});
		if (count > 0) repairedUnread.add(row.id);
	}
	for (const row of savedImages) {
		const imageUrl = images.get(row.url);
		if (!imageUrl) continue;
		const { count } = await tx.rssSaved.updateMany({
			where: { id: row.id, userId, imageUrl: null },
			data: { imageUrl },
		});
		if (count > 0) repairedSaved.add(row.id);
	}
}
