import {
	makeUserId,
	type UserId,
} from "@s-hirano-ist/s-core/shared-kernel/entities/common-entity";
import {
	createPrismaClient,
	type PrismaClient,
} from "@s-hirano-ist/s-database";
import { cliNotifications, runCli } from "./cli-observability.js";

export function runBatchCli(
	caller: string,
	execute: (prisma: PrismaClient, userId: UserId) => Promise<void>,
) {
	return runCli(caller, async () => {
		const { DATABASE_URL, USERNAME_TO_EXPORT } = process.env;
		if (!DATABASE_URL || !USERNAME_TO_EXPORT) {
			throw new Error("Required environment variables are not set.");
		}

		const prisma = createPrismaClient(DATABASE_URL);
		const userId = makeUserId(USERNAME_TO_EXPORT);

		try {
			await execute(prisma, userId);
			await cliNotifications.notifyInfo(`${caller} completed`, { caller });
		} finally {
			await prisma.$disconnect();
		}
	});
}
