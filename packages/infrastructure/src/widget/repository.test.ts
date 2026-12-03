import type { DatabaseClient } from "@s-hirano-ist/s-infrastructure/database";
import { createWidgetRepository } from "@s-hirano-ist/s-infrastructure/widget/repository";
import { expect, test, vi } from "vitest";

function fixture() {
	const widgetRegistration = {
		upsert: vi.fn(),
		deleteMany: vi.fn(),
		findUnique: vi.fn(),
	};
	const rssUnread = { count: vi.fn().mockResolvedValue(7) };
	const article = { count: vi.fn().mockResolvedValue(2) };
	const transaction = vi.fn((queries: Promise<number>[]) =>
		Promise.all(queries),
	);
	const db = {
		widgetRegistration,
		rssUnread,
		article,
		$transaction: transaction,
	} as unknown as DatabaseClient;
	return {
		repository: createWidgetRepository(db),
		widgetRegistration,
		rssUnread,
		article,
		transaction,
	};
}

test("registers and revokes only the owner's installation", async () => {
	const { repository, widgetRegistration } = fixture();
	const expiresAt = new Date("2026-12-31T00:00:00Z");
	await repository.register("owner", "installation", "digest", expiresAt);
	expect(widgetRegistration.upsert).toHaveBeenCalledExactlyOnceWith({
		where: {
			userId_installationId: {
				userId: "owner",
				installationId: "installation",
			},
		},
		create: {
			userId: "owner",
			installationId: "installation",
			tokenHash: "digest",
			expiresAt,
		},
		update: { tokenHash: "digest", expiresAt },
	});
	await repository.revoke("owner", "installation");
	expect(widgetRegistration.deleteMany).toHaveBeenCalledExactlyOnceWith({
		where: { userId: "owner", installationId: "installation" },
	});
});

test("looks up the owner only for an unexpired digest", async () => {
	const { repository, widgetRegistration } = fixture();
	const now = new Date("2026-12-01T00:00:00Z");
	widgetRegistration.findUnique
		.mockResolvedValueOnce({ userId: "owner" })
		.mockResolvedValueOnce(null);
	await expect(repository.findOwner("digest", now)).resolves.toBe("owner");
	expect(widgetRegistration.findUnique).toHaveBeenCalledExactlyOnceWith({
		where: { tokenHash: "digest", expiresAt: { gt: now } },
		select: { userId: true },
	});
	await expect(repository.findOwner("missing", now)).resolves.toBeNull();
});

test("counts the owner's unread RSS and unpublished articles in one transaction", async () => {
	const { repository, rssUnread, article, transaction } = fixture();
	await expect(repository.counts("owner")).resolves.toEqual({
		unreadRssCount: 7,
		unexportedArticleCount: 2,
	});
	expect(rssUnread.count).toHaveBeenCalledExactlyOnceWith({
		where: { userId: "owner" },
	});
	expect(article.count).toHaveBeenCalledExactlyOnceWith({
		where: { userId: "owner", status: "UNEXPORTED" },
	});
	expect(transaction).toHaveBeenCalledExactlyOnceWith([
		rssUnread.count.mock.results[0]?.value,
		article.count.mock.results[0]?.value,
	]);
});
