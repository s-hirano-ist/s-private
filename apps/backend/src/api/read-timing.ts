import { observe } from "@s-hirano-ist/s-infrastructure/observability/operational-telemetry";
import { AsyncLocalStorage } from "node:async_hooks";
import { randomUUID } from "node:crypto";

const readPaths = new Set([
	"/api/v1/articles",
	"/api/v1/articles/count",
	"/api/v1/rss",
	"/api/v1/rss/bootstrap",
	"/api/v1/rss/changes",
	"/api/v1/sync/head",
	"/api/v1/sync/snapshot",
	"/api/v1/sync/changes",
]);
const requestIdPattern = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/u;
const tracePattern = /^([\da-f]{32})-[\da-f]{16}(?:-[01])?$/u;
const maxOperations = 32;

type Timing = {
	auth?: { durationMs: number; kind: "web" | "bearer" };
	dbAcquireFailures: number;
	dbAcquireMs: number;
	dbAcquisitions: number;
	dbOperations: { durationMs: number; model: string; operation: string }[];
	dbOperationsOmitted: number;
	rssRetry?: { durationMs: number; outcome: string; retries: number };
};

const readTiming = new AsyncLocalStorage<Timing>();

export function timeApiRead(
	request: Request,
	handle: () => Promise<Response>,
	region?: string,
): Promise<Response> {
	if (request.method !== "GET") return handle();
	const route = new URL(request.url).pathname;
	if (!readPaths.has(route)) return handle();
	const incomingId = request.headers.get("x-s-private-timing-id");
	const requestId =
		incomingId && requestIdPattern.test(incomingId) ? incomingId : randomUUID();
	const traceId = tracePattern.exec(
		request.headers.get("sentry-trace") ?? "",
	)?.[1];
	const timing: Timing = {
		dbAcquisitions: 0,
		dbAcquireMs: 0,
		dbAcquireFailures: 0,
		dbOperations: [],
		dbOperationsOmitted: 0,
	};
	return readTiming.run(timing, async () => {
		const started = performance.now();
		let status = 500;
		try {
			const response = await handle();
			status = response.status;
			return response;
		} finally {
			const durationMs = performance.now() - started;
			observe(() =>
				// oxlint-disable-next-line no-console -- Keep timing available in Vercel without Sentry sampling.
				console.info(
					JSON.stringify({
						event: "api.read.timing",
						layer: "backend",
						requestId,
						traceId,
						route,
						status,
						region,
						durationMs,
						...timing,
					}),
				),
			);
		}
	});
}

export async function timeReadAuth<T>(
	kind: NonNullable<Timing["auth"]>["kind"],
	handle: () => Promise<T>,
): Promise<T> {
	const timing = readTiming.getStore();
	if (!timing) return handle();
	const started = performance.now();
	try {
		return await handle();
	} finally {
		timing.auth = { kind, durationMs: performance.now() - started };
	}
}

export function startReadDbAcquire(): ((failed: boolean) => void) | undefined {
	const timing = readTiming.getStore();
	if (!timing) return undefined;
	const started = performance.now();
	return (failed) => {
		timing.dbAcquisitions += 1;
		timing.dbAcquireMs += performance.now() - started;
		if (failed) timing.dbAcquireFailures += 1;
	};
}

export function recordReadDbOperation(
	model: string | undefined,
	operation: string,
	durationMs: number,
): void {
	const timing = readTiming.getStore();
	if (!timing) return;
	if (timing.dbOperations.length === maxOperations) {
		timing.dbOperationsOmitted += 1;
		return;
	}
	timing.dbOperations.push({ model: model ?? "raw", operation, durationMs });
}

export function recordReadRssRetry(
	result: Readonly<NonNullable<Timing["rssRetry"]>>,
): void {
	const timing = readTiming.getStore();
	if (timing) {
		const { retries, durationMs, outcome } = result;
		timing.rssRetry = { retries, durationMs, outcome };
	}
}
