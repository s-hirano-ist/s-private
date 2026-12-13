import { isTrustedWebOrigin } from "s-private-backend/auth/web-origin";
import { expect, test } from "vitest";

const config = { BETTER_AUTH_URL: "https://private.s-hirano.com", VERCEL: "1" };

test("Preview has no localhost or Production fallback when no canonical Web origin is configured", () => {
	const preview = { VERCEL: "1" };
	expect(
		isTrustedWebOrigin(
			"https://memdex-web-abc-s-hirano-ist-team.vercel.app",
			preview,
		),
	).toBe(true);
	expect(isTrustedWebOrigin("http://localhost:3000", preview)).toBe(false);
	expect(isTrustedWebOrigin("https://private.s-hirano.com", preview)).toBe(
		false,
	);
});

test.each([
	"https://private.s-hirano.com",
	"https://s-private-git-feature-s-hirano-ist-team.vercel.app",
	"https://memdex-web-859kcw346-s-hirano-ist-team.vercel.app",
	"https://memdex-web-git-codex-recovery-s-hirano-ist-team.vercel.app",
])(
	"trusts the public Web origin and this team's Web deployment %s",
	(origin) => {
		expect(isTrustedWebOrigin(origin, config)).toBe(true);
	},
);

test.each([
	"https://memdex-backend-git-feature-s-hirano-ist-team.vercel.app",
	"https://memdex-web-git-feature-other-team.vercel.app",
	"https://memdex-web-abc-s-hirano-ist-team.vercel.app.attacker.example",
	"http://memdex-web-abc-s-hirano-ist-team.vercel.app",
	"https://memdex-web-abc-s-hirano-ist-team.vercel.app:8443",
	"https://memdex-web-abc-s-hirano-ist-team.vercel.app/path",
	"https://memdex-web-abc-s-hirano-ist-team.vercel.app?query=value",
	"not a URL",
])("rejects an untrusted origin %s", (origin) => {
	expect(isTrustedWebOrigin(origin, config)).toBe(false);
});

test("does not trust Preview aliases outside Vercel", () => {
	expect(
		isTrustedWebOrigin("https://memdex-web-abc-s-hirano-ist-team.vercel.app", {
			BETTER_AUTH_URL: config.BETTER_AUTH_URL,
		}),
	).toBe(false);
});

test("trusts the exact Workers origin in Vercel Production", () => {
	const production = { ...config, VERCEL_ENV: "production" } as const;
	expect(isTrustedWebOrigin("https://memdex.s-hirano.com", production)).toBe(
		true,
	);
	expect(isTrustedWebOrigin(config.BETTER_AUTH_URL, production)).toBe(true);
	expect(isTrustedWebOrigin("http://memdex.s-hirano.com", production)).toBe(
		false,
	);
	expect(isTrustedWebOrigin("https://other.s-hirano.com", production)).toBe(
		false,
	);
});

test("rejects the Workers origin in Preview and local development", () => {
	const origin = "https://memdex.s-hirano.com";
	expect(isTrustedWebOrigin(origin, { ...config, VERCEL_ENV: "preview" })).toBe(
		false,
	);
	expect(isTrustedWebOrigin(origin, { VERCEL_ENV: "production" })).toBe(false);
});
