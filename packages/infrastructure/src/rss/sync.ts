import type { RssQueryRepository } from "@s-hirano-ist/s-application/rss/ports";
import type { RssChange } from "@s-hirano-ist/s-core/rss/types";
import type { DatabaseClient } from "@s-hirano-ist/s-infrastructure/database";

type EntryRow = {
	id: string;
	imageUrl: string | null;
	publishedAt: Date | null;
	title: string;
	url: string;
};

function entry(row: EntryRow) {
	return {
		id: row.id,
		url: row.url,
		title: row.title,
		imageUrl: row.imageUrl ?? null,
		publishedAt: row.publishedAt?.toISOString() ?? null,
	};
}

export function unreadEntry(
	row: EntryRow & { feedId: string; receivedAt: Date },
) {
	return {
		...entry(row),
		feedId: row.feedId,
		receivedAt: row.receivedAt.toISOString(),
	};
}

export function savedEntry(row: EntryRow & { savedAt: Date }) {
	return { ...entry(row), savedAt: row.savedAt.toISOString() };
}

export async function recordChanges(
	tx: Pick<DatabaseClient, "rssChange">,
	userId: string,
	revision: number,
	changes: RssChange[],
) {
	const payloads: RssChange[] = [{ kind: "checkpoint" }, ...changes];
	// A checkpoint on every revision also detects gaps left by a deployment with mixed writers.
	for (let offset = 0; offset < payloads.length; offset += 500) {
		await tx.rssChange.createMany({
			data: payloads.slice(offset, offset + 500).map((payload, index) => ({
				userId,
				revision,
				position: offset + index,
				payload,
			})),
		});
	}
}

function hasRevisionGap(
	rows: { revision: number }[],
	startingRevision: number,
	through?: number,
) {
	let previous = startingRevision;
	for (const row of rows) {
		if (row.revision > previous + 1) return true;
		previous = row.revision;
	}
	return through !== undefined && previous !== through;
}

export function createRssSyncRepository(
	db: DatabaseClient,
	retry: <T>(work: () => Promise<T>) => Promise<T>,
): Pick<RssQueryRepository, "bootstrap" | "changes"> {
	return {
		bootstrap(userId, view, cursor) {
			return retry(() =>
				db.$transaction(async (tx) => {
					const [before, id] = cursor?.split("|") ?? [];
					const at = before ? new Date(before) : undefined;
					if (view === "unread") {
						const [rows, count] = await Promise.all([
							tx.rssUnread.findMany({
								where: {
									userId,
									...(at && {
										OR: [
											{ receivedAt: { lt: at } },
											{ receivedAt: at, id: { lt: id } },
										],
									}),
								},
								orderBy: [{ receivedAt: "desc" }, { id: "desc" }],
								take: 51,
							}),
							cursor
								? Promise.resolve(0)
								: tx.rssUnread.count({ where: { userId } }),
						]);
						const page = rows.slice(0, 50);
						const stars = await tx.rssSaved.findMany({
							where: { userId, url: { in: page.map((row) => row.url) } },
							select: { id: true, url: true },
						});
						const savedIds = new Map(stars.map((row) => [row.url, row.id]));
						const last = page.at(-1);
						return {
							count,
							unread: page.map((row) =>
								Object.assign(unreadEntry(row), {
									savedId: savedIds.get(row.url) ?? null,
								}),
							),
							saved: [],
							nextCursor:
								rows.length > 50 && last
									? `${last.receivedAt.toISOString()}|${last.id}`
									: null,
						};
					}
					const [rows, count] = await Promise.all([
						tx.rssSaved.findMany({
							where: {
								userId,
								...(at && {
									OR: [
										{ savedAt: { lt: at } },
										{ savedAt: at, id: { lt: id } },
									],
								}),
							},
							orderBy: [{ savedAt: "desc" }, { id: "desc" }],
							take: 51,
						}),
						cursor
							? Promise.resolve(0)
							: tx.rssSaved.count({ where: { userId } }),
					]);
					const page = rows.slice(0, 50);
					const last = page.at(-1);
					return {
						count,
						unread: [],
						saved: page.map((row) => savedEntry(row)),
						nextCursor:
							rows.length > 50 && last
								? `${last.savedAt.toISOString()}|${last.id}`
								: null,
					};
				}),
			);
		},
		changes(userId, afterRevision, requestedThrough, cursor) {
			return retry(() =>
				db.$transaction(async (tx) => {
					const state = await tx.rssState.findUnique({ where: { userId } });
					const current = state?.revision ?? 0;
					const throughRevision = requestedThrough ?? current;
					const reset = {
						throughRevision: current,
						reset: true,
						nextCursor: null,
						changes: [],
						feeds: [],
					};
					const [revision, position] = cursor?.split(":").map(Number) ?? [
						afterRevision,
						2147483647,
					];
					if (
						afterRevision < (state?.syncFloor ?? 0) ||
						throughRevision < afterRevision ||
						throughRevision > current ||
						revision < afterRevision ||
						revision > throughRevision
					)
						return reset;
					const rows =
						throughRevision === afterRevision && !cursor
							? []
							: await tx.rssChange.findMany({
									where: {
										userId,
										revision: { lte: throughRevision },
										OR: [
											{ revision: { gt: revision } },
											{ revision, position: { gt: position } },
										],
									},
									orderBy: [{ revision: "asc" }, { position: "asc" }],
									take: 101,
								});
					const page = rows.slice(0, 100);
					if (
						hasRevisionGap(
							page,
							revision,
							rows.length > 100 ? undefined : throughRevision,
						)
					)
						return reset;
					const last = page.at(-1);
					const feeds = cursor
						? []
						: await tx.rssFeed.findMany({
								where: { userId },
								orderBy: [{ folder: "asc" }, { title: "asc" }, { id: "asc" }],
							});
					return {
						throughRevision,
						reset: false,
						nextCursor:
							rows.length > 100 && last
								? `${last.revision}:${last.position}`
								: null,
						changes: page
							.map((row) => row.payload as RssChange)
							.filter((change) => change.kind !== "checkpoint"),
						feeds: feeds.map(
							({ id, url, title, folder, error, lastFetchedAt }) => ({
								id,
								url,
								title,
								folder,
								error,
								lastFetchedAt: lastFetchedAt?.toISOString() ?? null,
							}),
						),
					};
				}),
			);
		},
	};
}

export async function pruneRssChanges(db: DatabaseClient, now: Date) {
	const cutoff = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
	const expired = await db.rssChange.findMany({
		where: { recordedAt: { lt: cutoff } },
		orderBy: [{ recordedAt: "asc" }, { userId: "asc" }, { revision: "asc" }],
		select: { userId: true, revision: true },
		take: 500,
	});
	const floors = new Map<string, number>();
	for (const { userId, revision } of expired) {
		floors.set(userId, Math.max(floors.get(userId) ?? 0, revision));
	}
	for (const [userId, revision] of Array.from(floors.entries()).slice(0, 20)) {
		await db.$transaction(async (tx) => {
			await tx.rssState.updateMany({
				where: { userId, syncFloor: { lt: revision } },
				data: { syncFloor: revision },
			});
			await tx.rssChange.deleteMany({
				where: {
					userId,
					revision: { lte: revision },
					recordedAt: { lt: cutoff },
				},
			});
		});
	}
}
