// The BFF checks its own limit before forwarding to the backend's route limits.
const maxForwardedBodyBytes = 4 * 1024 * 1024;

const forwardedHeaders = [
	"accept",
	"authorization",
	"content-type",
	"cookie",
	"origin",
];

/** Fixed upstream + explicit headers; OAuth redirects and media bodies stay untouched. */
export async function forwardBackendRequest(
	request: Request,
	backendURL: string,
	fetcher: typeof fetch = fetch,
	traceHeaders: {
		baggage?: string;
		"sentry-trace"?: string;
		timingId?: string;
	} = {},
): Promise<Response> {
	const source = new URL(request.url);
	if (!/^\/api\/(?:v1\/|auth\/|sign-in$)/u.test(source.pathname))
		return new Response(null, { status: 404 });
	const target = new URL(source.pathname + source.search, backendURL);
	const headers = new Headers();
	for (const name of forwardedHeaders) {
		const value = request.headers.get(name);
		if (value !== null) headers.set(name, value);
	}
	for (const name of ["sentry-trace", "baggage"] as const) {
		const value = traceHeaders[name];
		if (value) headers.set(name, value);
	}
	if (traceHeaders.timingId)
		headers.set("x-s-private-timing-id", traceHeaders.timingId);
	headers.set("x-s-private-web-origin", source.origin);
	// Bodyless DELETE/complete must not access the Next.js Request body proxy.
	const hasBody =
		["POST", "PUT", "PATCH"].includes(request.method) &&
		(request.headers.has("content-type") ||
			Number(request.headers.get("content-length")) > 0);
	const body = hasBody ? await readRequestBody(request) : undefined;
	if (body === null)
		return Response.json(
			{ error: { code: "UPLOAD_TOO_LARGE" } },
			{ status: 413, headers: { "cache-control": "private, no-store" } },
		);
	const response = await fetcher(target, {
		method: request.method,
		headers,
		...(body ? { body } : {}),
		signal: request.signal,
		cache: "no-store",
		redirect: "manual",
	});
	const responseHeaders = new Headers(response.headers);
	// Node fetch decompresses upstream bodies; its original encoding/length no longer describe this stream.
	for (const name of [
		"content-encoding",
		"content-length",
		"connection",
		"keep-alive",
		"proxy-authenticate",
		"proxy-authorization",
		"te",
		"trailer",
		"transfer-encoding",
		"upgrade",
	])
		responseHeaders.delete(name);
	responseHeaders.set("cache-control", "private, no-store");
	return new Response(response.body, {
		status: response.status,
		statusText: response.statusText,
		headers: responseHeaders,
	});
}

async function readRequestBody(request: Request) {
	if (Number(request.headers.get("content-length")) > maxForwardedBodyBytes)
		return null;
	const reader = request.body?.getReader();
	if (!reader) return new Uint8Array(0);
	const chunks: Uint8Array[] = [];
	let size = 0;
	try {
		for (;;) {
			const { done, value } = await reader.read();
			if (done) break;
			size += value.byteLength;
			if (size > maxForwardedBodyBytes) {
				void reader.cancel().catch(() => {
					// The original request may already have been aborted.
				});
				return null;
			}
			chunks.push(value);
		}
	} finally {
		reader.releaseLock();
	}
	const body = new Uint8Array(size);
	let offset = 0;
	for (const chunk of chunks) {
		body.set(chunk, offset);
		offset += chunk.byteLength;
	}
	return body;
}
