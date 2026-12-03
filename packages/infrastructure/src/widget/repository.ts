import type { WidgetRepository } from "@s-hirano-ist/s-application/widget/dashboard";
import type { DatabaseClient } from "@s-hirano-ist/s-infrastructure/database";
import { withPersistenceErrors } from "@s-hirano-ist/s-infrastructure/persistence-errors";

export function createWidgetRepository(db: DatabaseClient): WidgetRepository {
	return {
		async register(userId, installationId, tokenHash, expiresAt) {
			await withPersistenceErrors(async () => {
				await db.widgetRegistration.upsert({
					where: { userId_installationId: { userId, installationId } },
					create: { userId, installationId, tokenHash, expiresAt },
					update: { tokenHash, expiresAt },
				});
			});
		},
		async revoke(userId, installationId) {
			await db.widgetRegistration.deleteMany({
				where: { userId, installationId },
			});
		},
		async findOwner(tokenHash, now) {
			const registration = await db.widgetRegistration.findUnique({
				where: { tokenHash, expiresAt: { gt: now } },
				select: { userId: true },
			});
			return registration?.userId ?? null;
		},
		async counts(userId) {
			const [unreadRssCount, unexportedArticleCount] = await db.$transaction([
				db.rssUnread.count({ where: { userId } }),
				db.article.count({ where: { userId, status: "UNEXPORTED" } }),
			]);
			return { unreadRssCount, unexportedArticleCount };
		},
	};
}
