"use server";
import "server-only";
import type { RssSort } from "@/application-services/rss/sort";
import type {
	RssEntryInput,
	RssFeedInput,
	RssReadInput,
} from "@s-hirano-ist/s-api-client/models";
import { getBackendClient } from "@/common/backend/server-client";
export async function loadRss(
	offset = 0,
	feedId?: string,
	view: "unread" | "saved" | "feeds" = "unread",
	snapshotRevision?: number,
	sort?: RssSort,
) {
	return (
		await (
			await getBackendClient()
		).getRssPage({
			offset,
			feedId,
			view,
			...(snapshotRevision === undefined ? {} : { snapshotRevision }),
			...(sort === undefined ? {} : { sort }),
		})
	).data;
}
export async function subscribeRss(input: RssFeedInput) {
	await (await getBackendClient()).subscribeRss(input);
}
export async function unsubscribeRss(id: string) {
	await (await getBackendClient()).unsubscribeRss(id);
}
export async function markRssRead(input: RssReadInput) {
	await (await getBackendClient()).markRssRead(input);
}
export async function saveRss(input: RssEntryInput) {
	return (await (await getBackendClient()).saveRss(input)).data.saved.id;
}
export async function unsaveRss(id: string) {
	await (await getBackendClient()).unsaveRss(id);
}
export async function importRss(kind: "opml" | "starred", content: string) {
	return (await (await getBackendClient()).importRss({ kind, content })).data;
}
