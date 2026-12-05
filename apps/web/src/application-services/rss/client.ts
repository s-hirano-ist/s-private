"use client";
import type { RssSort } from "@/application-services/rss/sort";
import { getBrowserBackendClient } from "@/common/backend/browser-client";

// Background reads must not occupy Next.js's Server Action queue or navigation transitions.
export async function loadRss(
	offset = 0,
	feedId?: string,
	view: "unread" | "saved" | "feeds" = "unread",
	signal?: AbortSignal,
	snapshotRevision?: number,
	sort?: RssSort,
) {
	return (
		await getBrowserBackendClient().getRssPage(
			{
				offset,
				feedId,
				view,
				...(snapshotRevision === undefined ? {} : { snapshotRevision }),
				...(sort === undefined ? {} : { sort }),
			},
			{ signal },
		)
	).data;
}
