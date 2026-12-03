import {
	createPrismaClient,
	type PrismaClient,
} from "@s-hirano-ist/s-database";
import { extendDatabase } from "@s-hirano-ist/s-infrastructure/database";
import { tenantContext } from "@s-hirano-ist/s-infrastructure/shared/tenant-context";
import { applyTenantFilter } from "@s-hirano-ist/s-infrastructure/shared/tenant-filter";
import { createWidgetRepository } from "@s-hirano-ist/s-infrastructure/widget/repository";
import { randomUUID, randomBytes } from "node:crypto";
import { expect, test } from "vitest";

const url = process.env.TEST_DATABASE_URL;
if (url && !["localhost", "127.0.0.1"].includes(new URL(url).hostname)) {
	throw new Error("Local database required");
}

function integrationDatabase() {
	if (!url) throw new Error("TEST_DATABASE_URL is required");
	return createPrismaClient(url);
}

async function seedOwner(
	db: PrismaClient,
	userId: string,
	now: Date,
	statuses: ("UNEXPORTED" | "LAST_UPDATED" | "EXPORTED")[],
) {
	await db.user.create({
		data: { id: userId, name: "Test", email: `${userId}@example.com` },
	});
	const categoryId = randomUUID();
	await db.category.create({
		data: { id: categoryId, userId, name: "Test", createdAt: now },
	});
	await db.article.createMany({
		data: statuses.map((status) => {
			const id = randomUUID();
			return {
				id,
				title: "Test",
				url: `https://example.com/${id}`,
				userId,
				categoryId,
				createdAt: now,
				status,
			};
		}),
	});
}

test.skipIf(!url)(
	"widget registration, totals, expiration and revocation are scoped by owner",
	async () => {
		const db = integrationDatabase();
		const scoped = extendDatabase(
			db,
			(model, op, args) =>
				applyTenantFilter(model, op, args, tenantContext.getStore()),
			() => {},
		);
		const repository = createWidgetRepository(scoped);
		const userId = randomUUID();
		const other = randomUUID();
		const userIds = [userId, other];
		const now = new Date();
		const installation = randomUUID();
		const secondInstallation = randomUUID();
		const hash = randomBytes(32).toString("hex");
		const secondHash = randomBytes(32).toString("hex");
		const otherHash = randomBytes(32).toString("hex");
		const expiry = new Date(now.getTime() + 60_000);
		try {
			await seedOwner(db, userId, now, [
				"UNEXPORTED",
				"LAST_UPDATED",
				"EXPORTED",
			]);
			await seedOwner(db, other, now, ["UNEXPORTED", "UNEXPORTED"]);
			const feedId = randomUUID();
			await db.rssFeed.create({
				data: {
					id: feedId,
					userId,
					url: "https://example.com/feed",
					title: "Test",
					folder: "",
				},
			});
			await db.rssUnread.create({
				data: {
					id: randomUUID(),
					userId,
					feedId,
					url: "https://example.com/entry",
					title: "Unread",
					receivedAt: now,
				},
			});
			await repository.register(userId, installation, hash, expiry);
			await repository.register(userId, secondInstallation, secondHash, expiry);
			await repository.register(other, installation, otherHash, expiry);
			expect(await repository.findOwner(hash, now)).toBe(userId);
			expect(await repository.findOwner(otherHash, now)).toBe(other);
			expect(await repository.findOwner(hash, expiry)).toBeNull();
			expect(
				await tenantContext.run({ userId }, () => repository.counts(userId)),
			).toEqual({ unreadRssCount: 1, unexportedArticleCount: 1 });
			expect(
				await tenantContext.run({ userId: other }, () =>
					repository.counts(other),
				),
			).toEqual({ unreadRssCount: 0, unexportedArticleCount: 2 });

			await repository.revoke(other, installation);
			expect(await repository.findOwner(otherHash, now)).toBeNull();
			expect(await repository.findOwner(hash, now)).toBe(userId);
			await repository.revoke(userId, installation);
			expect(await repository.findOwner(hash, now)).toBeNull();
			expect(await repository.findOwner(secondHash, now)).toBe(userId);
		} finally {
			await db.rssFeed.deleteMany({ where: { userId: { in: userIds } } });
			await db.category.deleteMany({ where: { userId: { in: userIds } } });
			await db.user.deleteMany({ where: { id: { in: userIds } } });
			await db.$disconnect();
		}
	},
);
