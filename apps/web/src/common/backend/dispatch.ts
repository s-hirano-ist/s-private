import "server-only";
import { forwardBackendRequest } from "@/common/backend/forward-request";
import { env } from "@/env";
import * as Sentry from "@sentry/nextjs";
import { unstable_rethrow } from "next/navigation";

const timedReadPaths = new Set([
	"/api/v1/articles",
	"/api/v1/articles/count",
	"/api/v1/rss",
	"/api/v1/rss/bootstrap",
	"/api/v1/rss/changes",
	"/api/v1/sync/head",
	"/api/v1/sync/snapshot",
	"/api/v1/sync/changes",
]);
const tracePattern = /^([\da-f]{32})-[\da-f]{16}(?:-[01])?$/u;

export async function dispatchBackendRequest(
	request: Request,
): Promise<Response> {
	const path = new URL(request.url).pathname;
	const timingId =
		env.VERCEL === "1" &&
		(env.VERCEL_ENV === "preview" || env.VERCEL_ENV === "production") &&
		request.method === "GET" &&
		timedReadPaths.has(path)
			? crypto.randomUUID()
			: undefined;
	// The shared boundary covers loader/Server Action backend work without recording inputs.
	const candidate = /^\/api\/v1\/([a-z-]+)/u.exec(path)?.[1];
	const domain =
		candidate &&
		[
			"rss",
			"articles",
			"books",
			"images",
			"notes",
			"session",
			"search",
			"uploads",
			"media",
		].includes(candidate)
			? candidate
			: "other";
	return Sentry.startSpan(
		{ name: `${request.method} ${domain}`, op: "app.backend" },
		async (span) => {
			const started = performance.now();
			let status = 0;
			let traceId: string | undefined;
			try {
				const traceData = Sentry.getTraceData();
				if (timingId)
					traceId = tracePattern.exec(traceData["sentry-trace"] ?? "")?.[1];
				const response = await forwardBackendRequest(
					request,
					env.BACKEND_URL,
					fetch,
					{ ...traceData, timingId },
				);
				status = response.status;
				Sentry.setHttpStatus(span, response.status);
				return response;
			} catch (error) {
				// Uncached fetch can reject during PPR without contacting the backend.
				// Let Next.js resume dynamic work instead of caching a synthetic 503.
				unstable_rethrow(error);
				if (request.signal.aborted) throw error;
				status = 503;
				try {
					Sentry.logger.error("Backend transport failed", { domain, status });
				} catch {
					/* Preserve the transport fallback. */
				}
				Sentry.captureException(error, {
					tags: { source: "backend-transport" },
				});
				span.setStatus({ code: 2, message: "unavailable" });
				return Response.json(
					{ error: { code: "API_UNAVAILABLE" } },
					{ status: 503, headers: { "cache-control": "private, no-store" } },
				);
			} finally {
				// Prerender interruptions and cancellations are not requests.
				if (status) {
					const durationMs = performance.now() - started;
					if (timingId) {
						try {
							// oxlint-disable-next-line no-console -- Keep timing available in Vercel without Sentry sampling.
							console.info(
								JSON.stringify({
									event: "api.read.timing",
									layer: "web",
									requestId: timingId,
									traceId,
									route: path,
									status,
									region: env.VERCEL_REGION,
									durationMs,
								}),
							);
						} catch {
							/* Diagnostics must not change the response. */
						}
					}
					try {
						Sentry.metrics.distribution("web.backend.duration", durationMs, {
							unit: "millisecond",
							attributes: { domain, status, method: request.method },
						});
					} catch {
						/* Diagnostics must not change the response. */
					}
				}
			}
		},
	);
}
