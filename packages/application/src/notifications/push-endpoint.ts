const pushHosts = new Set([
	"fcm.googleapis.com",
	"updates.push.services.mozilla.com",
]);

/** Browser subscriptions may only send notifications to supported HTTPS providers. */
export function parsePushEndpoint(endpoint: string): URL | null {
	const url = URL.parse(endpoint);
	if (
		url?.protocol !== "https:" ||
		url.username ||
		url.password ||
		url.port ||
		url.hash
	)
		return null;
	return pushHosts.has(url.hostname) ||
		url.hostname.endsWith(".push.apple.com") ||
		url.hostname.endsWith(".notify.windows.com")
		? url
		: null;
}
