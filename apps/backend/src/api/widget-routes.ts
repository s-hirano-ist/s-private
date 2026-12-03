import type { WidgetRepository } from "@s-hirano-ist/s-application/widget/dashboard";
import type { ApiApp } from "s-private-backend/api/types";
import {
	deleteWidgetRegistrationRoute,
	putWidgetRegistrationRoute,
	widgetCountsRoute,
} from "@s-hirano-ist/s-api-contracts/routes";
import { tenantContext } from "@s-hirano-ist/s-infrastructure/shared/tenant-context";
import { createHash } from "node:crypto";
import { ApiError } from "s-private-backend/api/error";

const registrationLifetimeMs = 30 * 24 * 60 * 60 * 1000;
const widgetToken = /^Bearer (mdw_[a-f0-9]{64})$/u;

export function registerWidgetCountsRoute(
	app: ApiApp,
	repository: WidgetRepository,
) {
	app.openapi(widgetCountsRoute, async (c) => {
		c.header("cache-control", "private, no-store");
		const token = widgetToken.exec(c.req.header("authorization") ?? "")?.[1];
		if (!token) throw new ApiError("UNAUTHORIZED");
		const tokenHash = createHash("sha256").update(token).digest("hex");
		const owner = await repository.findOwner(tokenHash, new Date());
		if (!owner) throw new ApiError("UNAUTHORIZED");
		const counts = await tenantContext.run({ userId: owner }, () =>
			repository.counts(owner),
		);
		return c.json(counts, 200);
	});
}

export function registerWidgetRegistrationRoutes(
	app: ApiApp,
	repository: WidgetRepository,
) {
	app.openapi(putWidgetRegistrationRoute, async (c) => {
		if (c.get("session")) throw new ApiError("UNAUTHORIZED");
		const { installationId } = c.req.valid("param");
		const { tokenHash } = c.req.valid("json");
		const expiresAt = new Date(Date.now() + registrationLifetimeMs);
		await repository.register(
			c.get("owner"),
			installationId,
			tokenHash,
			expiresAt,
		);
		return c.json({ expiresAt: expiresAt.toISOString() }, 200);
	});
	app.openapi(deleteWidgetRegistrationRoute, async (c) => {
		if (c.get("session")) throw new ApiError("UNAUTHORIZED");
		const { installationId } = c.req.valid("param");
		await repository.revoke(c.get("owner"), installationId);
		return c.body(null, 204);
	});
}
