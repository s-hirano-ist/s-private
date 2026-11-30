import { parsePushEndpoint } from "@s-hirano-ist/s-application/notifications/push-endpoint";
import { expect, test } from "vite-plus/test";

test.each([
	"fcm.googleapis.com",
	"updates.push.services.mozilla.com",
	"web.push.apple.com",
	"db3.notify.windows.com",
])("accepts a supported HTTPS push provider: %s", (host) => {
	const endpoint = `https://${host}/subscription`;
	expect(parsePushEndpoint(endpoint)?.href).toBe(endpoint);
});

test.each([
	"invalid URL",
	"http://fcm.googleapis.com/subscription",
	"https://user@fcm.googleapis.com/subscription",
	"https://:password@fcm.googleapis.com/subscription",
	"https://fcm.googleapis.com:8443/subscription",
	"https://fcm.googleapis.com/subscription#fragment",
	"https://push.example/subscription",
])("rejects an endpoint outside the push policy: %s", (endpoint) => {
	expect(parsePushEndpoint(endpoint)).toBeNull();
});
