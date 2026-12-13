import { Hono, type MiddlewareHandler } from "hono";
import { publicOriginHeaders } from "s-private-backend/auth/public-origin-headers";
import {
	AuthInitializationError,
	AUTH_RETRY_AFTER_SECONDS,
} from "s-private-backend/auth/recoverable-auth";
import { SignInDatabaseTimeoutError } from "s-private-backend/auth/sign-in";

export function createBackendHttpApp(deps: {
	api(request: Request): Response | Promise<Response>;
	auth(request: Request): Promise<Response>;
	cleanupMedia?: (request: Request) => Promise<Response>;
	cron(request: Request): Promise<Response>;
	isTrustedOrigin(origin: string): boolean;
	mcp?: (request: Request) => Response | Promise<Response>;
	publicOrigin?: string;
	refreshRss?: (request: Request) => Promise<Response>;
	reportError(error: unknown): unknown;
	signIn(request: Request): Promise<Response>;
	telemetryMiddleware?: MiddlewareHandler;
}) {
	const app = new Hono();
	if (deps.telemetryMiddleware) app.use("*", deps.telemetryMiddleware);
	app.use("*", async (c, next) => {
		await next();
		c.header("cache-control", "private, no-store");
	});
	const mcp = deps.mcp;
	if (mcp) {
		for (const path of [
			"/mcp",
			"/.well-known/oauth-protected-resource/mcp",
			"/.well-known/oauth-protected-resource",
		])
			app.all(path, (c) => mcp(c.req.raw));
	}
	app.get("/health", (c) => c.json({ status: "ok" }));

	// OAuth stays on the Web origin. The BFF supplies only a validated public origin.
	function publicRequest(request: Request): Request | null {
		const origin =
			request.headers.get("x-s-private-web-origin") ?? deps.publicOrigin;
		if (!origin || !deps.isTrustedOrigin(origin)) return null;
		const url = new URL(request.url);
		const target = new URL(url.pathname + url.search, origin);
		const headers = publicOriginHeaders(request.headers, origin);
		return new Request(target, new Request(request, { headers }));
	}
	app.get("/api/sign-in", async (c) => {
		const request = publicRequest(c.req.raw);
		return request ? deps.signIn(request) : c.json({ error: "Forbidden" }, 403);
	});
	app.on(["GET", "POST"], "/api/auth/*", async (c) => {
		const request = publicRequest(c.req.raw);
		return request ? deps.auth(request) : c.json({ error: "Forbidden" }, 403);
	});
	app.get("/api/cron/gigazine-headline", (c) => deps.cron(c.req.raw));
	app.get("/api/cron/media-cleanup", (c) =>
		deps.cleanupMedia
			? deps.cleanupMedia(c.req.raw)
			: new Response(null, { status: 404 }),
	);
	app.get("/api/cron/rss-refresh", (c) =>
		deps.refreshRss
			? deps.refreshRss(c.req.raw)
			: new Response(null, { status: 404 }),
	);
	app.all("/api/v1/*", (c) => deps.api(c.req.raw));
	app.onError(async (error, c) => {
		if (
			error instanceof AuthInitializationError ||
			error instanceof SignInDatabaseTimeoutError
		) {
			if (error instanceof SignInDatabaseTimeoutError)
				await deps.reportError(error.cause);
			c.header("retry-after", String(AUTH_RETRY_AFTER_SECONDS));
			return c.json({ error: { code: "API_UNAVAILABLE" } }, 503);
		}
		await deps.reportError(error);
		return c.json({ error: "Internal server error" }, 500);
	});
	return app;
}
