import type { createBackendClient } from "@s-hirano-ist/s-api-client";

type Assert<Condition extends true> = Condition;

// Compiled by typecheck; never executed.
export async function verifyContractTypes(
	client: ReturnType<typeof createBackendClient>,
) {
	const articles = await client.listArticles();
	type Article = (typeof articles.data.data)[number];
	type ArticleUrlIsString = Assert<
		Article["url"] extends string ? true : false
	>;
	type ArticleHasNoMarkdown = Assert<
		"markdown" extends keyof Article ? false : true
	>;
	const noteInput = { operationId: "id", title: "Title", markdown: "Body" };
	// @ts-expect-error articles require URL and category, not a note request.
	await client.createArticles(noteInput);
	// @ts-expect-error status must be a known content status.
	await client.listArticles({ status: "UNKNOWN" });
	// @ts-expect-error wire query parameters cannot contain null.
	await client.listArticles({ offset: null });
	// @ts-expect-error chunk path parameters cannot contain null.
	await client.putUploadChunk("upload-id", null, new Blob());
	const snapshot = await client.listSyncSnapshot({ domain: "categories" });
	for (const item of snapshot.data.data) {
		if (item.domain === "categories") {
			type Category = typeof item.record;
			type CategoryNameIsString = Assert<
				Category["name"] extends string ? true : false
			>;
			type CategoryHasNoTitle = Assert<
				"title" extends keyof Category ? false : true
			>;
		}
	}
}

export async function verifyUploadTypes(
	client: ReturnType<typeof createBackendClient>,
) {
	// @ts-expect-error book uploads require ISBN, title, rating and tags.
	await client.startUpload({
		operationId: "id",
		domain: "books",
		contentType: "image/jpeg",
		fileSize: 100,
		metadata: { filename: "cover.jpg" },
	});
	await client.startUpload({
		operationId: "id",
		domain: "images",
		// @ts-expect-error only supported image MIME types are accepted.
		contentType: "text/plain",
		fileSize: 100,
		metadata: { filename: "cover.jpg" },
	});
}
