import type { ZodType } from "zod";
import { createRoute, z } from "@hono/zod-openapi";
import { apiErrorResponseSchema } from "@s-hirano-ist/s-api-contracts/errors";
import * as rss from "@s-hirano-ist/s-api-contracts/schemas";
import {
	isbnInputSchema,
	articleSchema,
	noteSchema,
	imageSchema,
	bookSchema,
	articleCreateSchema,
	noteCreateSchema,
	listQuerySchema,
	countQuerySchema,
	idSchema,
	createResultSchema,
	categorySchema,
	snapshotQuerySchema,
	snapshotPageSchema,
	changesQuerySchema,
	changesPageSchema,
	syncHeadSchema,
	uploadStartSchema,
	uploadSessionSchema,
	chunkResultSchema,
	searchQuerySchema,
	searchResponseSchema,
	subscriptionSchema,
	pushStatusInputSchema,
	pushStatusSchema,
	subscriptionEndpointSchema,
	sessionSchema,
} from "@s-hirano-ist/s-api-contracts/schemas";

export const jsonContent = <T extends ZodType>(schema: T) => ({
	"application/json": { schema },
});
export const errorResponses = {
	401: {
		description: "Authentication required",
		content: jsonContent(apiErrorResponseSchema(401)),
	},
	403: {
		description: "Forbidden",
		content: jsonContent(apiErrorResponseSchema(403)),
	},
	404: {
		description: "Not found",
		content: jsonContent(apiErrorResponseSchema(404)),
	},
	409: {
		description: "Conflict",
		content: jsonContent(apiErrorResponseSchema(409)),
	},
	410: {
		description: "Upload expired",
		content: jsonContent(apiErrorResponseSchema(410)),
	},
	413: {
		description: "Payload too large",
		content: jsonContent(apiErrorResponseSchema(413)),
	},
	422: {
		description: "Validation failed",
		content: jsonContent(apiErrorResponseSchema(422)),
	},
	500: {
		description: "Internal error",
		content: jsonContent(apiErrorResponseSchema(500)),
	},
	503: {
		description: "Service unavailable",
		content: jsonContent(apiErrorResponseSchema(503)),
	},
};
const commonErrors = {
	401: errorResponses[401],
	403: errorResponses[403],
	500: errorResponses[500],
	503: errorResponses[503],
};
const queryErrors = { ...commonErrors, 422: errorResponses[422] };
const recordErrors = { ...queryErrors, 404: errorResponses[404] };
const createErrors = {
	...recordErrors,
	409: errorResponses[409],
	413: errorResponses[413],
};
const uploadErrors = {
	...recordErrors,
	409: errorResponses[409],
	410: errorResponses[410],
};
const security: Record<string, string[]>[] = [
	{ bearerAuth: [] },
	{ sessionCookie: [] },
];
const idParams = z.object({ id: idSchema });
export function contentRoutes<const D extends string, T extends ZodType>(
	domain: D,
	record: T,
) {
	const capitalized = domain[0].toUpperCase() + domain.slice(1);
	const page = z
		.object({
			data: z.array(record),
			totalCount: z.number().int().nonnegative(),
			offset: z.number().int().nonnegative(),
			limit: z.number().int().positive(),
		})
		.openapi(`${capitalized}Page`);
	return {
		list: createRoute({
			method: "get",
			path: `/${domain}`,
			operationId: `list${capitalized}`,
			tags: [domain],
			security,
			request: { query: listQuerySchema },
			responses: {
				200: { description: "Owner-scoped page", content: jsonContent(page) },
				...queryErrors,
			},
		}),
		count: createRoute({
			method: "get",
			path: `/${domain}/count`,
			operationId: `count${capitalized}`,
			tags: [domain],
			security,
			request: { query: countQuerySchema },
			responses: {
				200: {
					description: "Owner-scoped count",
					content: jsonContent(
						z
							.object({ count: z.number().int().nonnegative() })
							.openapi(`${capitalized}Count`),
					),
				},
				...queryErrors,
			},
		}),
		detail: createRoute({
			method: "get",
			path: `/${domain}/{id}`,
			operationId: `get${capitalized}`,
			tags: [domain],
			security,
			request: { params: idParams },
			responses: {
				200: {
					description: "Owner-scoped record",
					content: jsonContent(record),
				},
				...recordErrors,
			},
		}),
		delete: createRoute({
			method: "delete",
			path: `/${domain}/{id}`,
			operationId: `delete${capitalized}`,
			tags: [domain],
			security,
			request: { params: idParams },
			responses: {
				204: { description: "Deleted regardless of export status" },
				...recordErrors,
				409: errorResponses[409],
			},
		}),
	};
}
export const articlesRoutes = contentRoutes("articles", articleSchema);
export const notesRoutes = contentRoutes("notes", noteSchema);
export const imagesRoutes = contentRoutes("images", imageSchema);
export const booksRoutes = contentRoutes("books", bookSchema);
function createContentRoute<const D extends string, T extends ZodType>(
	domain: D,
	schema: T,
) {
	return createRoute({
		method: "post",
		path: `/${domain}`,
		operationId: `create${domain[0].toUpperCase()}${domain.slice(1)}`,
		tags: [domain],
		security,
		request: { body: { required: true, content: jsonContent(schema) } },
		responses: {
			201: {
				description:
					"Durable result; retry the same operationId only with identical input",
				content: jsonContent(createResultSchema),
			},
			...createErrors,
		},
	});
}
export const bookByIsbnRoute = createRoute({
	method: "get",
	path: "/books/isbn/{isbn}",
	operationId: "getBookByIsbn",
	tags: ["books"],
	security,
	request: { params: z.object({ isbn: isbnInputSchema }) },
	responses: {
		200: {
			description: "Owner-scoped book by ISBN",
			content: jsonContent(bookSchema),
		},
		...recordErrors,
	},
});
export const noteByTitleRoute = createRoute({
	method: "get",
	path: "/notes/title/{title}",
	operationId: "getNoteByTitle",
	tags: ["notes"],
	security,
	request: { params: z.object({ title: z.string().min(1).max(64) }) },
	responses: {
		200: {
			description: "Owner-scoped note by title",
			content: jsonContent(noteSchema),
		},
		...recordErrors,
	},
});
export const createArticleRoute = createContentRoute(
	"articles",
	articleCreateSchema,
);
export const createNoteRoute = createContentRoute("notes", noteCreateSchema);
export const categoriesRoute = createRoute({
	method: "get",
	path: "/categories",
	operationId: "listCategories",
	tags: ["categories"],
	security,
	responses: {
		200: {
			description: "Owner-scoped categories",
			content: jsonContent(
				z
					.object({ data: z.array(categorySchema) })
					.openapi("CategoriesResponse"),
			),
		},
		...commonErrors,
	},
});
export const syncHeadRoute = createRoute({
	method: "get",
	path: "/sync/head",
	operationId: "getSyncHead",
	tags: ["sync"],
	security,
	responses: {
		200: {
			description: "Owner-bound opaque cursor",
			content: jsonContent(syncHeadSchema),
		},
		...commonErrors,
	},
});
export const syncSnapshotRoute = createRoute({
	method: "get",
	path: "/sync/snapshot",
	operationId: "listSyncSnapshot",
	tags: ["sync"],
	security,
	request: { query: snapshotQuerySchema },
	responses: {
		200: {
			description: "Keyset page; replay changes after completing the snapshot",
			content: jsonContent(snapshotPageSchema),
		},
		...queryErrors,
	},
});
export const syncChangesRoute = createRoute({
	method: "get",
	path: "/sync/changes",
	operationId: "listSyncChanges",
	tags: ["sync"],
	security,
	request: { query: changesQuerySchema },
	responses: {
		200: {
			description: "Ordered changes; persist records and nextCursor together",
			content: jsonContent(changesPageSchema),
		},
		...queryErrors,
	},
});
export const searchRoute = createRoute({
	method: "get",
	path: "/search",
	operationId: "searchContent",
	tags: ["search"],
	security,
	request: { query: searchQuerySchema },
	responses: {
		200: {
			description: "Owner-scoped search results",
			content: jsonContent(searchResponseSchema),
		},
		...queryErrors,
	},
});
export const startUploadRoute = createRoute({
	method: "post",
	path: "/uploads",
	operationId: "startUpload",
	tags: ["uploads"],
	security,
	request: {
		body: { required: true, content: jsonContent(uploadStartSchema) },
	},
	responses: {
		200: {
			description: "Created or resumed upload",
			content: jsonContent(uploadSessionSchema),
		},
		...createErrors,
		410: errorResponses[410],
	},
});
export const getUploadRoute = createRoute({
	method: "get",
	path: "/uploads/{id}",
	operationId: "getUpload",
	tags: ["uploads"],
	security,
	request: { params: idParams },
	responses: {
		200: {
			description: "Upload status",
			content: jsonContent(uploadSessionSchema),
		},
		...uploadErrors,
	},
});
export const cancelUploadRoute = createRoute({
	method: "delete",
	path: "/uploads/{id}",
	operationId: "cancelUpload",
	tags: ["uploads"],
	security,
	request: { params: idParams },
	responses: { 204: { description: "Cancelled" }, ...uploadErrors },
});
export const putChunkRoute = createRoute({
	method: "put",
	path: "/uploads/{id}/chunks/{part}",
	operationId: "putUploadChunk",
	tags: ["uploads"],
	security,
	request: {
		params: z.object({
			id: idSchema,
			part: z.coerce
				.number()
				.int()
				.nonnegative()
				.openapi({
					type: "integer",
					param: { name: "part", in: "path", required: true },
				}),
		}),
		body: {
			required: true,
			content: {
				"application/octet-stream": {
					schema: z.string().openapi({ type: "string", format: "binary" }),
				},
			},
		},
	},
	responses: {
		200: {
			description: "Chunk received",
			content: jsonContent(chunkResultSchema),
		},
		...uploadErrors,
		413: errorResponses[413],
	},
});
export const completeUploadRoute = createRoute({
	method: "post",
	path: "/uploads/{id}/complete",
	operationId: "completeUpload",
	tags: ["uploads"],
	security,
	request: { params: idParams },
	responses: {
		201: {
			description: "Durable created resource",
			content: jsonContent(createResultSchema),
		},
		...uploadErrors,
		409: errorResponses[409],
	},
});
export const mediaRoute = createRoute({
	method: "get",
	path: "/media/{domain}/{id}/{variant}",
	operationId: "getMedia",
	tags: ["media"],
	security,
	request: {
		params: z.object({
			domain: z.enum(["images", "books"]),
			id: idSchema,
			variant: z.enum(["original", "thumbnail"]),
		}),
	},
	responses: {
		200: {
			description: "Owner-scoped image stream",
			content: {
				"application/octet-stream": {
					schema: z.string().openapi({ type: "string", format: "binary" }),
				},
				"image/jpeg": {
					schema: z.string().openapi({ type: "string", format: "binary" }),
				},
				"image/png": {
					schema: z.string().openapi({ type: "string", format: "binary" }),
				},
				"image/webp": {
					schema: z.string().openapi({ type: "string", format: "binary" }),
				},
			},
		},
		...recordErrors,
	},
});
export const sessionRoute = createRoute({
	method: "get",
	path: "/session",
	operationId: "getSession",
	tags: ["session"],
	security: [{ sessionCookie: [] }],
	responses: {
		200: {
			description: "Authenticated Web session",
			content: jsonContent(sessionSchema),
		},
		...commonErrors,
	},
});
export const subscribeRoute = createRoute({
	method: "post",
	path: "/push/subscriptions",
	operationId: "subscribeToPush",
	tags: ["push"],
	security,
	request: {
		body: { required: true, content: jsonContent(subscriptionSchema) },
	},
	responses: {
		204: { description: "Subscribed" },
		...queryErrors,
		413: errorResponses[413],
	},
});
export const unsubscribeRoute = createRoute({
	method: "delete",
	path: "/push/subscriptions",
	operationId: "unsubscribeFromPush",
	tags: ["push"],
	security,
	request: {
		body: { required: true, content: jsonContent(subscriptionEndpointSchema) },
	},
	responses: {
		204: { description: "Unsubscribed" },
		...queryErrors,
		413: errorResponses[413],
		404: errorResponses[404],
	},
});
export const testPushRoute = createRoute({
	method: "post",
	path: "/push/test",
	operationId: "sendTestPush",
	tags: ["push"],
	security,
	request: {
		body: { required: true, content: jsonContent(subscriptionEndpointSchema) },
	},
	responses: {
		204: { description: "Sent" },
		...queryErrors,
		413: errorResponses[413],
		404: errorResponses[404],
		409: errorResponses[409],
	},
});
export const pushStatusRoute = createRoute({
	method: "post",
	path: "/push/subscriptions/status",
	operationId: "getPushStatus",
	tags: ["push"],
	security,
	request: {
		body: { required: true, content: jsonContent(pushStatusInputSchema) },
	},
	responses: {
		200: {
			description: "Push subscription status",
			content: jsonContent(pushStatusSchema),
		},
		...queryErrors,
		413: errorResponses[413],
	},
});

export const rssPageRoute = createRoute({
	method: "get",
	path: "/rss",
	operationId: "getRssPage",
	tags: ["rss"],
	security,
	request: { query: rss.rssListQuerySchema },
	responses: {
		200: {
			description: "Unread and saved metadata",
			content: jsonContent(rss.rssPageSchema),
		},
		...queryErrors,
	},
});
export const rssBootstrapRoute = createRoute({
	method: "get",
	path: "/rss/bootstrap",
	operationId: "getRssBootstrap",
	tags: ["rss"],
	security,
	request: { query: rss.rssBootstrapQuerySchema },
	responses: {
		200: {
			description: "Cursor page of RSS metadata",
			content: jsonContent(rss.rssBootstrapPageSchema),
		},
		...queryErrors,
	},
});
export const rssChangesRoute = createRoute({
	method: "get",
	path: "/rss/changes",
	operationId: "getRssChanges",
	tags: ["rss"],
	security,
	request: { query: rss.rssChangesQuerySchema },
	responses: {
		200: {
			description: "Ordered RSS changes through a fixed revision",
			content: jsonContent(rss.rssChangesSchema),
		},
		...queryErrors,
	},
});
export const rssSubscribeRoute = createRoute({
	method: "post",
	path: "/rss/feeds",
	operationId: "subscribeRss",
	tags: ["rss"],
	security,
	request: {
		body: { required: true, content: jsonContent(rss.rssFeedInputSchema) },
	},
	responses: {
		200: {
			description: "Subscription added or already present",
			content: jsonContent(rss.rssAddedSchema),
		},
		...createErrors,
	},
});
export const rssUnsubscribeRoute = createRoute({
	method: "delete",
	path: "/rss/feeds/{id}",
	operationId: "unsubscribeRss",
	tags: ["rss"],
	security,
	request: { params: idParams },
	responses: {
		204: { description: "Subscription removed; saved links retained" },
		...recordErrors,
	},
});
export const rssReadRoute = createRoute({
	method: "post",
	path: "/rss/read",
	operationId: "markRssRead",
	tags: ["rss"],
	security,
	request: {
		body: { required: true, content: jsonContent(rss.rssReadInputSchema) },
	},
	responses: { 204: { description: "Unread rows removed" }, ...createErrors },
});
export const rssSaveRoute = createRoute({
	method: "post",
	path: "/rss/saved",
	operationId: "saveRss",
	tags: ["rss"],
	security,
	request: {
		body: { required: true, content: jsonContent(rss.rssEntryInputSchema) },
	},
	responses: {
		200: {
			description: "Link saved or already present",
			content: jsonContent(rss.rssSaveResultSchema),
		},
		...createErrors,
	},
});
export const rssUnsaveRoute = createRoute({
	method: "delete",
	path: "/rss/saved/{id}",
	operationId: "unsaveRss",
	tags: ["rss"],
	security,
	request: { params: idParams },
	responses: { 204: { description: "Saved link removed" }, ...recordErrors },
});
export const rssRefreshRoute = createRoute({
	method: "post",
	path: "/rss/refresh",
	operationId: "refreshRss",
	tags: ["rss"],
	security,
	request: {
		body: { required: true, content: jsonContent(rss.rssRefreshInputSchema) },
	},
	responses: {
		200: {
			description: "Bounded feed refresh",
			content: jsonContent(rss.rssRefreshResultSchema),
		},
		...createErrors,
	},
});
export const rssImportRoute = createRoute({
	method: "post",
	path: "/rss/import",
	operationId: "importRss",
	tags: ["rss"],
	security,
	request: {
		body: { required: true, content: jsonContent(rss.rssImportInputSchema) },
	},
	responses: {
		200: {
			description: "Idempotent import batch",
			content: jsonContent(rss.rssImportResultSchema),
		},
		...createErrors,
	},
});
const widgetRegistrationParams = z.object({ installationId: z.uuid() });
const widgetRegistrationPath = "/widget/registrations/{installationId}";

export const putWidgetRegistrationRoute = createRoute({
	method: "put",
	path: widgetRegistrationPath,
	operationId: "putWidgetRegistration",
	tags: ["widget"],
	security: [{ bearerAuth: [] }],
	request: {
		params: widgetRegistrationParams,
		body: {
			required: true,
			content: jsonContent(
				z.object({ tokenHash: z.string().regex(/^[a-f0-9]{64}$/u) }),
			),
		},
	},
	responses: {
		200: {
			description: "Registered widget credential",
			content: jsonContent(
				z
					.object({
						expiresAt: z.iso.datetime().openapi({ format: "date-time" }),
					})
					.openapi("WidgetRegistration"),
			),
		},
		401: errorResponses[401],
		403: errorResponses[403],
		409: errorResponses[409],
		422: errorResponses[422],
	},
});

export const deleteWidgetRegistrationRoute = createRoute({
	method: "delete",
	path: widgetRegistrationPath,
	operationId: "deleteWidgetRegistration",
	tags: ["widget"],
	security: [{ bearerAuth: [] }],
	request: { params: widgetRegistrationParams },
	responses: {
		204: { description: "Widget credential revoked" },
		401: errorResponses[401],
		403: errorResponses[403],
		422: errorResponses[422],
	},
});

export const widgetCountsRoute = createRoute({
	method: "get",
	path: "/widget/counts",
	operationId: "getWidgetCounts",
	tags: ["widget"],
	security: [{ widgetBearerAuth: [] }],
	responses: {
		200: {
			description: "Dashboard totals for the registered owner",
			content: jsonContent(
				z
					.object({
						unreadRssCount: z.number().int().nonnegative(),
						unexportedArticleCount: z.number().int().nonnegative(),
					})
					.openapi("WidgetCounts"),
			),
		},
		401: errorResponses[401],
	},
});

export const apiRoutes = [
	rssPageRoute,
	rssBootstrapRoute,
	rssChangesRoute,
	rssSubscribeRoute,
	rssUnsubscribeRoute,
	rssReadRoute,
	rssSaveRoute,
	rssUnsaveRoute,
	rssRefreshRoute,
	rssImportRoute,
	pushStatusRoute,
	bookByIsbnRoute,
	noteByTitleRoute,
	...Object.values(articlesRoutes),
	...Object.values(notesRoutes),
	...Object.values(imagesRoutes),
	...Object.values(booksRoutes),
	createArticleRoute,
	createNoteRoute,
	categoriesRoute,
	syncHeadRoute,
	syncSnapshotRoute,
	syncChangesRoute,
	searchRoute,
	startUploadRoute,
	getUploadRoute,
	cancelUploadRoute,
	putChunkRoute,
	completeUploadRoute,
	mediaRoute,
	sessionRoute,
	subscribeRoute,
	unsubscribeRoute,
	testPushRoute,
	widgetCountsRoute,
	putWidgetRegistrationRoute,
	deleteWidgetRegistrationRoute,
];
