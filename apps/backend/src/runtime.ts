import type { BackendEnv } from "s-private-backend/env";
import { PrismaClient, PrismaPg } from "@s-hirano-ist/s-database";
import { extendDatabase } from "@s-hirano-ist/s-infrastructure/database";
import { EventDispatcher } from "@s-hirano-ist/s-infrastructure/events/event-dispatcher";
import { LoggingEventHandler } from "@s-hirano-ist/s-infrastructure/events/logging-event-handler";
import { SystemEventHandler } from "@s-hirano-ist/s-infrastructure/events/system-event-handler";
import { createMobileChunkStore } from "@s-hirano-ist/s-infrastructure/mobile/s3-chunk-store";
import { createBackendNotificationService } from "@s-hirano-ist/s-infrastructure/notifications/pushover-service";
import { ServerLogger } from "@s-hirano-ist/s-infrastructure/observability/server-logger";
import {
	createRssDueQuery,
	type createRssQueryRepository,
} from "@s-hirano-ist/s-infrastructure/rss/repository";
import { pruneRssChanges } from "@s-hirano-ist/s-infrastructure/rss/sync";
import { createVectorSearch } from "@s-hirano-ist/s-infrastructure/search/vector-search";
import { createBooksStorageService } from "@s-hirano-ist/s-infrastructure/shared/books-storage-service";
import { createImagesStorageService } from "@s-hirano-ist/s-infrastructure/shared/images-storage-service";
import { tenantContext } from "@s-hirano-ist/s-infrastructure/shared/tenant-context";
import { applyTenantFilter } from "@s-hirano-ist/s-infrastructure/shared/tenant-filter";
import { createObjectStorageClient } from "@s-hirano-ist/s-storage";
import * as Sentry from "@sentry/node";
import { readFile } from "node:fs/promises";
import { createApiApp } from "s-private-backend/api/app";
import { createApiAuth } from "s-private-backend/api/auth";
import { createApiServices } from "s-private-backend/api/composition";
import { createBackendHttpApp } from "s-private-backend/api/http-app";
import {
	recordReadDbOperation,
	recordReadRssRetry,
	timeApiRead,
} from "s-private-backend/api/read-timing";
import { TimedPgPool } from "s-private-backend/api/timed-pg-pool";
import { createSignInHandler } from "s-private-backend/auth/sign-in";
import { createBackendAuth } from "s-private-backend/auth/web-auth";
import { createMediaCleanupCron } from "s-private-backend/content/cleanup-cron";
import { createHttpErrorReporter } from "s-private-backend/error-reporter";
import { createEventInitializer } from "s-private-backend/events/event-setup";
import { createMcpApp } from "s-private-backend/mcp/app";
import { resolveMcpConfig } from "s-private-backend/mcp/config";
import { createGigazineCronHandler } from "s-private-backend/notifications/cron";
import {
	backendTelemetry,
	initializeObservability,
} from "s-private-backend/observability";
import { createRssRefreshCron } from "s-private-backend/rss/refresh-cron";
import { createLocalSampleSeeder } from "s-private-backend/shared/local-fixtures";

export function createBackendRuntime(env: BackendEnv) {
	const telemetry = initializeObservability(env);
	const readTimingEnabled =
		env.VERCEL === "1" &&
		(env.VERCEL_ENV === "preview" || env.VERCEL_ENV === "production");
	const poolConfig = {
		connectionString: env.DATABASE_URL,
		max: 3,
		idleTimeoutMillis: 30000,
		connectionTimeoutMillis: 10000,
	};

	const client = new PrismaClient({
		adapter: readTimingEnabled
			? new PrismaPg(new TimedPgPool(poolConfig), { disposeExternalPool: true })
			: new PrismaPg(poolConfig),
		errorFormat: env.NODE_ENV === "production" ? "minimal" : "pretty",
	});
	// Report exhausted operations at HTTP/RSS boundaries, never intermediate Prisma attempts.
	const database = extendDatabase(
		client,
		(model, operation, args) =>
			applyTenantFilter(model, operation, args, tenantContext.getStore()),
		recordReadDbOperation,
	);
	const storageClient = createObjectStorageClient({
		endpoint: env.S3_ENDPOINT,
		region: env.S3_REGION,
		accessKeyId: env.S3_ACCESS_KEY_ID,
		secretAccessKey: env.S3_SECRET_ACCESS_KEY,
		forcePathStyle: env.S3_FORCE_PATH_STYLE,
	});
	const images = createImagesStorageService(storageClient, env.S3_BUCKET_NAME);
	const books = createBooksStorageService(storageClient, env.S3_BUCKET_NAME);
	const chunks = createMobileChunkStore(storageClient, env.S3_BUCKET_NAME);
	const eventDispatcher = new EventDispatcher();
	const logger = new ServerLogger(
		createBackendNotificationService(env),
		Sentry,
		telemetry,
	);
	const reportError = createHttpErrorReporter(env, async (error) => {
		Sentry.captureException(error, { tags: { source: "backend_http" } });
		await Sentry.flush(2000);
	});
	const reportCritical = (caller: string) =>
		createHttpErrorReporter(env, async (error) => {
			await logger.error(`${caller} failed`, { caller, status: 500 }, error, {
				severity: "critical",
			});
			await Sentry.flush(2000);
		});
	createEventInitializer(eventDispatcher, {
		logging: new LoggingEventHandler(logger),
		system: new SystemEventHandler(logger),
	})();
	const rssRetryComplete: Parameters<typeof createRssQueryRepository>[1] = ({
		retries,
		durationMs,
		outcome,
	}) => {
		recordReadRssRetry({ retries, durationMs, outcome });
		telemetry.count("rss.transaction.retries", retries, { status: outcome });
		telemetry.duration("rss.transaction.retry.duration", durationMs, {
			status: outcome,
		});
	};
	const services = createApiServices({
		rssRetryComplete,
		flushReports: () => Sentry.flush(2000),
		rssTiming: (stage, duration) =>
			telemetry.duration(`rss.${stage}.duration`, duration, { domain: "rss" }),
		database,
		chunks,
		storage: { images, books },
		eventDispatcher,
		searchVectors: createVectorSearch({
			url: env.QDRANT_URL,
			apiKey: env.QDRANT_API_KEY,
		}),
		push: env,
		reporter: Sentry,
	});
	const { getAuth, isLocalDevAuthEnabled } = createBackendAuth(env, database, {
		failure: reportCritical("auth_initialization"),
		async recovery() {
			await logger.info(
				"Auth0 initialization recovered",
				{ caller: "auth_initialization", status: 200 },
				{ notifyCompletion: true },
			);
		},
	});
	const apiAuth = createApiAuth(env, getAuth, services.mobile, Sentry);
	const cron = createGigazineCronHandler(
		env,
		services.pushDelivery.sendPushToAll,
		reportCritical("gigazine_cron"),
		{
			telemetry,
			enabled:
				env.NODE_ENV === "production" &&
				env.VERCEL_ENV !== "preview" &&
				env.BACKEND_CRON_ENABLED,
			captureCheckIn: Sentry.captureCheckIn,
			flush: () => Sentry.flush(2000),
		},
	);
	const mcpConfig = resolveMcpConfig(env);
	const mcp = mcpConfig
		? createMcpApp(mcpConfig, {
				reads: services.reads,
				rssReads: services.rssReads,
				rssCommands: services.mutations.rss,
				writes: services.mutations.writes,
				uploads: services.mutations.uploads,
				accounts: services.mobile.accounts,
				telemetry,
				reportError,
			})
		: undefined;
	const api = createApiApp(
		apiAuth,
		services.reads,
		services.rssReads,
		services.mutations,
	);
	const rssDue = createRssDueQuery(database);
	const app = createBackendHttpApp({
		mcp: mcp?.fetch,
		telemetryMiddleware: backendTelemetry(telemetry),
		api: (request) =>
			readTimingEnabled
				? timeApiRead(
						request,
						async () => api.fetch(request),
						env.VERCEL_REGION,
					)
				: api.fetch(request),
		auth: async (request) => (await getAuth()).handler(request),
		signIn: async (request) =>
			createSignInHandler(env, {
				auth: await getAuth(),
				isLocalDevAuthEnabled,
				findUser: (email) =>
					database.user.findUnique({ where: { email }, select: { id: true } }),
				seedLocalUser: createLocalSampleSeeder({
					database,
					storage: images,
					loadImage: () =>
						readFile(
							new URL(
								"../fixtures/local-sample-landscape.png",
								import.meta.url,
							),
						),
				}),
			})(request),
		cleanupMedia: createMediaCleanupCron(env, services.cleanupMedia),
		refreshRss: createRssRefreshCron(env, {
			pruneChanges: (now) =>
				tenantContext.run({ userId: "rss-cron", system: true }, () =>
					pruneRssChanges(database, now),
				),
			due: (now, limit) =>
				tenantContext.run({ userId: "rss-cron", system: true }, () =>
					rssDue(now, limit),
				),
			refresh: (userId, id) =>
				tenantContext.run({ userId }, () =>
					services.mutations.rss.refresh(userId, [id], false),
				),
			report: reportCritical("rss_cron"),
			completed: (summary, duration) => {
				telemetry.duration("rss.cron.duration", duration, {
					job: "rss-refresh",
				});
				for (const status of [
					"updated",
					"failed",
					"skipped",
					"deferred",
				] as const)
					telemetry.count("rss.cron.feeds", summary[status], {
						job: "rss-refresh",
						status,
					});
			},
		}),
		cron: (request) =>
			env.BACKEND_CRON_ENABLED
				? cron(request)
				: Promise.resolve(new Response(null, { status: 404 })),
		publicOrigin: env.BETTER_AUTH_URL
			? new URL(env.BETTER_AUTH_URL).origin
			: undefined,
		isTrustedOrigin: apiAuth.isTrustedOrigin,
		reportError,
	});
	return { app, close: () => client.$disconnect() };
}
