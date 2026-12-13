import { defineConfig, devices } from "@playwright/test";

const workers = process.env.PLAYWRIGHT_WORKERS === "true";
const webEnv = {
	BACKEND_URL: "http://127.0.0.1:4328",
	BETTER_AUTH_URL: "http://localhost:4327",
	LOCAL_DEV_MODE: "false",
};
const workerVars = Object.entries(webEnv)
	.map(([name, value]) => `--var ${name}:${value}`)
	.join(" ");

export default defineConfig({
	testDir: "./e2e",
	testMatch: ["private-cache.spec.ts", "session-draft.spec.ts"],
	workers: 1,
	timeout: 90_000,
	expect: { timeout: 15_000 },
	reporter: "list",
	use: {
		...devices["Desktop Chrome"],
		baseURL: "http://localhost:4327",
		storageState: { cookies: [], origins: [] },
	},
	webServer: [
		{
			command: "node e2e/fixtures/private-cache-backend.mjs",
			url: "http://127.0.0.1:4328/health",
			reuseExistingServer: false,
		},
		{
			command: workers
				? `pnpm --filter s-private-app workers:preview --port 4327 ${workerVars}`
				: "pnpm --filter s-private-app start --port 4327",
			url: "http://localhost:4327/logo.png",
			reuseExistingServer: false,
			stdout: workers ? "pipe" : "ignore",
			env: webEnv,
		},
	],
});
