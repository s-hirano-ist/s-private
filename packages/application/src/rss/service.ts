import type {
	RssFailureReporter,
	RssRefreshFailure,
} from "@s-hirano-ist/s-application/rss/failure";
import type {
	RssFeedReader,
	RssImport,
	RssCommandRepository,
	RssQueryRepository,
} from "@s-hirano-ist/s-application/rss/ports";
import type { EntryInput, FeedInput } from "@s-hirano-ist/s-core/rss/types";
import { RssFetchError } from "@s-hirano-ist/s-application/rss/failure";
type RssTimingStage = "page" | "claim" | "fetch" | "complete";
export type RssTimingObserver = (
	stage: RssTimingStage,
	durationMs: number,
) => void;

function createMeasurement(observe?: RssTimingObserver) {
	return async function measure<T>(
		stage: RssTimingStage,
		work: () => Promise<T>,
	): Promise<T> {
		const started = performance.now();
		try {
			return await work();
		} finally {
			try {
				observe?.(stage, performance.now() - started);
			} catch {
				/* Keep diagnostics independent of reader operations. */
			}
		}
	};
}

export function createRssQueries(
	repository: RssQueryRepository,
	observe?: RssTimingObserver,
) {
	const measure = createMeasurement(observe);
	return {
		bootstrap: (...args: Parameters<RssQueryRepository["bootstrap"]>) =>
			repository.bootstrap(...args),
		changes: (...args: Parameters<RssQueryRepository["changes"]>) =>
			repository.changes(...args),
		page: (...args: Parameters<RssQueryRepository["page"]>) =>
			measure("page", () => repository.page(...args)),
	};
}
export type RssQueries = ReturnType<typeof createRssQueries>;

export function createRssCommands(
	repository: RssCommandRepository,
	fetchFeed: RssFeedReader,
	reportFailure: RssFailureReporter,
	observe?: RssTimingObserver,
) {
	const measure = createMeasurement(observe);
	async function report(
		error: unknown,
		feedId: string,
		stage: RssRefreshFailure["stage"],
		started: number,
		lease?: { url: string },
	) {
		let hostname: string | undefined;
		try {
			if (lease) hostname = new URL(lease.url).hostname;
		} catch {
			/* Invalid URLs are diagnosed without retaining their contents. */
		}
		const diagnostic: RssRefreshFailure = {
			feedId,
			stage,
			hostname,
			reason: stage === "fetch" ? "unknown_error" : "storage_error",
			storageCode:
				stage !== "fetch" &&
				typeof error === "object" &&
				error !== null &&
				"code" in error &&
				typeof error.code === "string" &&
				/^P\d{4}$/u.test(error.code)
					? error.code
					: undefined,
			durationMs: Math.round(performance.now() - started),
			...(error instanceof RssFetchError ? error.diagnostic : {}),
		};
		try {
			await reportFailure(diagnostic);
		} catch {
			/* Logging must not prevent lease release or other subscriptions. */
		}
	}
	return {
		subscribe: (owner: string, input: FeedInput) =>
			repository.subscribe(owner, input),
		unsubscribe: (owner: string, id: string) =>
			repository.unsubscribe(owner, id),
		read: (
			owner: string,
			input: { feedId?: string; ids?: string[]; snapshotRevision?: number },
		) => repository.read(owner, input),
		save: (owner: string, input: EntryInput) => repository.save(owner, input),
		unsave: (owner: string, id: string) => repository.unsave(owner, id),
		async refresh(owner: string, ids: string[], force = false) {
			return Promise.all(
				ids.map(async (id) => {
					const started = performance.now();
					let lease;
					try {
						lease = await measure("claim", () =>
							repository.claim(owner, id, force),
						);
					} catch (error) {
						await report(error, id, "claim", started);
						throw error;
					}
					if (!lease) return { id, status: "skipped" as const };
					let stage: "fetch" | "complete" = "fetch";
					try {
						const claimed = lease;
						const result = await measure("fetch", () =>
							fetchFeed(
								force
									? { ...claimed, etag: null, lastModified: null }
									: claimed,
							),
						);
						stage = "complete";
						const completion = await measure("complete", () =>
							repository.complete(owner, claimed, {
								...result,
								repairMetadata: force,
							}),
						);
						if (completion.status === "lease_lost")
							return { id, status: "skipped" as const };
						return {
							id,
							status: "updated" as const,
							changed: completion.changed,
						};
					} catch (error) {
						await report(error, id, stage, started, lease);
						try {
							await repository.fail(owner, lease);
						} catch (releaseError) {
							await report(releaseError, id, "release", started, lease);
							throw releaseError;
						}
						return { id, status: "failed" as const };
					}
				}),
			);
		},
		async import(owner: string, data: RssImport) {
			let added = 0;
			let duplicates = 0;
			for (const feed of data.feeds) {
				if (await repository.subscribe(owner, feed)) added++;
				else duplicates++;
			}
			for (let offset = 0; offset < data.saved.length; offset += 100) {
				const entries = data.saved.slice(offset, offset + 100);
				const count = await repository.saveMany(owner, entries);
				added += count;
				duplicates += entries.length - count;
			}
			return { added, duplicates, invalid: data.invalid };
		},
	};
}
export type RssCommands = ReturnType<typeof createRssCommands>;
