import type {
	RssCommands,
	RssQueries,
} from "@s-hirano-ist/s-application/rss/service";
import type { WidgetRepository } from "@s-hirano-ist/s-application/widget/dashboard";
import type { PushService } from "s-private-backend/api/push-service";
import type { ReadService } from "s-private-backend/api/read-service";
import type { ApiAuth, ApiEnvironment } from "s-private-backend/api/types";
import type { UploadService } from "s-private-backend/api/upload-service";
import type { WriteService } from "s-private-backend/api/write-service";
import { OpenAPIHono } from "@hono/zod-openapi";
import { registerContentRoutes } from "s-private-backend/api/content-routes";
import { apiErrorResponse } from "s-private-backend/api/error-handler";
import { registerApiMiddleware } from "s-private-backend/api/middleware";
import { registerReadRoutes } from "s-private-backend/api/read-routes";
import {
	registerRssCommandRoutes,
	registerRssReadRoutes,
} from "s-private-backend/api/rss-routes";
import { registerUploadRoutes } from "s-private-backend/api/upload-routes";
import {
	registerWidgetCountsRoute,
	registerWidgetRegistrationRoutes,
} from "s-private-backend/api/widget-routes";
import { registerWriteRoutes } from "s-private-backend/api/write-routes";
export function createApiApp(
	auth: ApiAuth,
	reads: ReadService,
	rssReads: RssQueries,
	mutations: {
		push: PushService;
		rss: RssCommands;
		uploads: UploadService;
		widget: WidgetRepository;
		writes: WriteService;
	},
) {
	const app = new OpenAPIHono<ApiEnvironment>({
		defaultHook: (result, c) =>
			result.success
				? undefined
				: c.json({ error: { code: "VALIDATION_ERROR" as const } }, 422),
	}).basePath("/api/v1");
	// The counts endpoint has its own bearer credential and tenant resolver.
	registerWidgetCountsRoute(app, mutations.widget);
	registerApiMiddleware(app, auth);
	registerWidgetRegistrationRoutes(app, mutations.widget);
	app.onError((error) =>
		apiErrorResponse(error, (cause) => auth.reportError(cause)),
	);
	app.notFound((c) => c.json({ error: { code: "NOT_FOUND" } }, 404));
	// Specific lookups must precede the shared /{id} routes.
	registerRssReadRoutes(app, rssReads);
	registerRssCommandRoutes(app, mutations.rss);
	registerReadRoutes(app, reads);
	registerContentRoutes(app, reads, mutations.writes);
	registerWriteRoutes(app, mutations.writes, mutations.push);
	registerUploadRoutes(app, mutations.uploads);
	return app;
}
