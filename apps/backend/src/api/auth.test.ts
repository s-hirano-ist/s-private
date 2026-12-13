import { createApiAuth } from "s-private-backend/api/auth";
import { expect, test, vi } from "vite-plus/test";

function setup(config: Partial<Parameters<typeof createApiAuth>[0]> = {}) {
	const getSession = vi.fn(async (_input: { headers: Headers }) => ({
		response: null,
		headers: new Headers(),
	}));
	const auth = createApiAuth(
		{ LOCAL_DEV_MODE: "false", NODE_ENV: "test", VERCEL: "1", ...config },
		(async () => ({ api: { getSession } })) as unknown as Parameters<
			typeof createApiAuth
		>[1],
		{} as Parameters<typeof createApiAuth>[2],
		{ captureException: vi.fn() },
	);
	return { auth, getSession };
}

test("resolves direct Better Auth API calls with the validated Preview Web host", async () => {
	const { auth, getSession } = setup();
	const headers = new Headers({
		cookie: "better-auth.session_token=secret",
		host: "backend.example",
		"x-s-private-web-origin":
			"https://memdex-web-abc-s-hirano-ist-team.vercel.app",
		"x-forwarded-host": "attacker.example",
		"x-forwarded-proto": "http",
		forwarded: "host=attacker.example",
	});
	await auth.getWebSession(headers);
	const received = getSession.mock.calls[0][0].headers;
	expect(received.get("host")).toBe(
		"memdex-web-abc-s-hirano-ist-team.vercel.app",
	);
	expect(received.get("cookie")).toBe("better-auth.session_token=secret");
	for (const name of [
		"x-s-private-web-origin",
		"x-forwarded-host",
		"x-forwarded-proto",
		"forwarded",
	])
		expect(received.has(name)).toBe(false);
	expect(headers.get("host")).toBe("backend.example");
});

test("resolves session lookup on the production Workers host", async () => {
	const { auth, getSession } = setup({
		BETTER_AUTH_URL: "https://private.s-hirano.com",
		VERCEL_ENV: "production",
	});
	await auth.getWebSession(
		new Headers({
			cookie: "__Secure-better-auth.session_token=secret",
			"x-s-private-web-origin": "https://memdex.s-hirano.com",
		}),
	);
	expect(getSession).toHaveBeenCalledExactlyOnceWith({
		headers: expect.any(Headers),
		returnHeaders: true,
	});
	expect(getSession.mock.calls[0][0].headers.get("host")).toBe(
		"memdex.s-hirano.com",
	);
});

test.each([
	["missing", new Headers()],
	["attacker", new Headers({ origin: "https://attacker.example" })],
	["localhost", new Headers({ origin: "http://localhost:3000" })],
	["Production", new Headers({ origin: "https://private.s-hirano.com" })],
] as const)(
	"does not invoke auth for an untrusted Preview origin: %s",
	async (_name, headers) => {
		const { auth, getSession } = setup();
		headers.set("cookie", "better-auth.session_token=secret");
		expect(await auth.getWebSession(headers)).toEqual({ session: null });
		expect(getSession).not.toHaveBeenCalled();
	},
);

test("returns an anonymous session without initializing Auth0", async () => {
	const { auth, getSession } = setup();
	await expect(
		auth.getWebSession(
			new Headers({
				"x-s-private-web-origin":
					"https://memdex-web-abc-s-hirano-ist-team.vercel.app",
			}),
		),
	).resolves.toEqual({ session: null });
	expect(getSession).not.toHaveBeenCalled();
});
