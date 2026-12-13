export const vercelPreviewHosts = [
	"s-private-*-s-hirano-ist-team.vercel.app",
	"memdex-web-*-s-hirano-ist-team.vercel.app",
] as const;

const workersProductionOrigin = "https://memdex.s-hirano.com";

export type WebOriginConfig = {
	BETTER_AUTH_URL?: string;
	VERCEL?: string;
	VERCEL_ENV?: "production" | "preview" | "development";
};

export function getConfiguredWebOrigins(config: WebOriginConfig): string[] {
	const origins = config.BETTER_AUTH_URL
		? [new URL(config.BETTER_AUTH_URL).origin]
		: [];
	if (config.VERCEL === "1" && config.VERCEL_ENV === "production") {
		origins.push(workersProductionOrigin);
	}
	return origins;
}

/** Trust configured origins and this Web project's deployment aliases. */
export function isTrustedWebOrigin(
	origin: string,
	config: WebOriginConfig,
): boolean {
	if (getConfiguredWebOrigins(config).includes(origin)) return true;
	if (config.VERCEL !== "1") return false;
	try {
		const url = new URL(origin);
		return (
			url.origin === origin &&
			url.protocol === "https:" &&
			url.port === "" &&
			/^(?:s-private|memdex-web)-[a-z0-9-]+-s-hirano-ist-team\.vercel\.app$/u.test(
				url.hostname,
			)
		);
	} catch {
		return false;
	}
}
