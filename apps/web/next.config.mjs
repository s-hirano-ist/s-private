import { withSentryConfig } from "@sentry/nextjs/config";
import createNextIntlPlugin from "next-intl/plugin";
import path from "node:path";

// Vercel injects a deployment adapter that consumes Next.js build outputs
// directly. `output: "standalone"` is only for self-hosted deployments and,
// with Next.js 16.3 adapters, would read an intentionally omitted server trace.
const isVercelBuild = process.env.VERCEL === "1";
const isWorkersBuild = process.env.BUILD_TARGET === "workers";

// MEMO: その他のheadersについては下記参照
// https://nextjs.org/docs/pages/api-reference/next-config-js/headers

/** @type {import('next').NextConfig} */
const nextConfig = {
	env: {
		NEXT_PUBLIC_SENTRY_ENVIRONMENT:
			process.env.VERCEL_ENV ?? process.env.NODE_ENV ?? "development",
		NEXT_PUBLIC_SENTRY_RELEASE:
			process.env.SENTRY_RELEASE ?? process.env.VERCEL_GIT_COMMIT_SHA ?? "",
		NEXT_PUBLIC_SENTRY_TRACES_SAMPLE_RATE:
			process.env.NEXT_PUBLIC_SENTRY_TRACES_SAMPLE_RATE ??
			(process.env.VERCEL_ENV === "preview" ? "0.1" : "1"),
	},
	transpilePackages: ["@s-hirano-ist/s-api-client", "@s-hirano-ist/s-ui"],
	outputFileTracingRoot: path.join(import.meta.dirname, "../.."),
	typedRoutes: true,
	reactCompiler: true,
	// OpenNext's staged rendering can hang in workerd. Keep the cache directives
	// for Workers while using standard SSR there.
	cacheComponents: !isWorkersBuild,
	partialPrefetching: !isWorkersBuild,
	experimental: {
		useTypeScriptCli: true,
		...(isWorkersBuild ? { useCache: true } : {}),
		authInterrupts: true,
		globalNotFound: true,
		turbopackRustReactCompiler: true,
		staleTimes: {
			dynamic: 0,
			static: 180,
		},
		instantInsights: {
			validationLevel: "warning",
		},
		serverActions: {
			bodySizeLimit: "10mb",
			allowedOrigins: ["s-hirano.com", "*.vercel.app", "localhost:3000"],
		},
	},
	pageExtensions: [
		isWorkersBuild ? "workers.tsx" : "next.tsx",
		"js",
		"jsx",
		"md",
		"mdx",
		"ts",
		"tsx",
	],
	...(isVercelBuild ? {} : { output: "standalone" }),
	images: {
		// OpenNext does not apply Next.js's private-address checks for remote images.
		remotePatterns: isWorkersBuild
			? []
			: [{ protocol: "https", hostname: "**", port: "" }],
		dangerouslyAllowLocalIP: false,
		dangerouslyAllowSVG: false,
		maximumResponseBody: 5_000_000,
		maximumRedirects: 3,
	},
	async headers() {
		const reportToHeader = process.env.SENTRY_REPORT_URL
			? [
					{
						key: "Report-To",
						value: `{"group":"csp-endpoint","max_age":10886400,"endpoints":[{"url":"${process.env.SENTRY_REPORT_URL}"}],"include_subdomains":true}`,
					},
				]
			: [];
		return [
			{
				source: "/(.*)",
				headers: [
					{
						key: "Strict-Transport-Security",
						value: "max-age=31536000; includeSubDomains; preload",
					},
					{
						key: "X-Frame-Options",
						value: "SAMEORIGIN",
					},
					{
						key: "X-Content-Type-Options",
						value: "nosniff",
					},
					{
						key: "Referrer-Policy",
						value: "strict-origin-when-cross-origin",
					},
					// TODO: 必要?
					// {
					// 	key: "Cache-Control",
					// 	value: "private, no-store, must-revalidate",
					// },
					...reportToHeader,
				],
			},
			// TODO: 必要?
			// {
			// source: "/_next/static/(.*)",
			// headers: [
			// 	{
			// 		key: "Cache-Control",
			// 		value: "public, max-age=31536000, immutable",
			// 	},
			// ],
			// },
		];
	},
};

const withNextIntl = createNextIntlPlugin(
	"./src/infrastructures/i18n/request.ts",
);

// Instrumentation and the same-origin tunnel must also work without upload credentials.
const withSentry = withSentryConfig(nextConfig, {
	// For all available options, see:
	// https://www.npmjs.com/package/@sentry/webpack-plugin#options

	org: "s-hirano-ist-z2",
	project: "s-private-sentry",

	// Only print logs for uploading source maps in CI
	silent: !process.env.CI,

	// Disable telemetry
	telemetry: false,

	// For all available options, see:
	// https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

	// Upload a larger set of source maps for prettier stack traces (increases build time)
	widenClientFileUpload: true,

	// Route browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers.
	// This can increase your server load as well as your hosting bill.
	// Note: Check that the configured route will not match with your Next.js middleware, otherwise reporting of client-
	// side errors will fail.
	tunnelRoute: "/monitoring",

	// Hides source maps from generated client bundles
	hideSourceMaps: true,

	sourcemaps: {
		disable: !process.env.SENTRY_AUTH_TOKEN,
		deleteSourcemapsAfterUpload: true,
	},

	bundleSizeOptimizations: {
		excludeDebugStatements: true,
	},
});

export default withNextIntl(withSentry);
