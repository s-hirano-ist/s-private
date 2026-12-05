import type { GetRssPageParams } from "@s-hirano-ist/s-api-client/models";

export type RssSort = NonNullable<GetRssPageParams["sort"]>;
export type RssArticleView = "unread" | "saved";
export const rssSortCookie = (view: RssArticleView) => `rss-sort-${view}`;

export function parseRssSort(
	value: string | undefined,
	view: RssArticleView,
): RssSort {
	if (
		value === "oldest" ||
		(view === "unread" && (value === "feed-newest" || value === "feed-oldest"))
	)
		return value;
	return "newest";
}
