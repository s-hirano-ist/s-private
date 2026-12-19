import { setImmediate } from "node:timers/promises";
import { afterEach, beforeEach, expect, test, vi } from "vite-plus/test";

const { createPrismaClient, disconnect, notifyInfo, runCli, updates } =
	vi.hoisted(() => ({
		createPrismaClient: vi.fn(),
		disconnect: vi.fn(),
		notifyInfo: vi.fn(),
		runCli: vi.fn((_caller: string, execute: () => Promise<unknown>) =>
			execute(),
		),
		updates: {
			article: vi.fn(),
			book: vi.fn(),
			image: vi.fn(),
			note: vi.fn(),
		},
	}));

vi.mock("@s-hirano-ist/s-database", () => ({
	createPrismaClient,
	withTransactionRetry: (execute: () => Promise<unknown>) => execute(),
}));
vi.mock("./lib/cli-observability.js", () => ({
	runCli,
	cliNotifications: { notifyInfo },
}));

beforeEach(() => {
	vi.resetModules();
	vi.resetAllMocks();
	vi.stubEnv("DATABASE_URL", "postgresql://localhost/dummy");
	vi.stubEnv("USERNAME_TO_EXPORT", "batch-user");
	vi.spyOn(console, "log").mockImplementation(() => {});
	for (const updateMany of Object.values(updates))
		updateMany.mockResolvedValue({ count: 3 });
	createPrismaClient.mockReturnValue({
		article: { updateMany: updates.article },
		book: { updateMany: updates.book },
		image: { updateMany: updates.image },
		note: { updateMany: updates.note },
		$transaction: (queries: Promise<unknown>[]) => Promise.all(queries),
		$disconnect: disconnect,
	});
});

afterEach(() => {
	vi.unstubAllEnvs();
	vi.restoreAllMocks();
});

test.each(["DATABASE_URL", "USERNAME_TO_EXPORT"])(
	"reset rejects a missing %s before opening a database connection",
	async (variable) => {
		vi.stubEnv(variable, undefined);

		await expect(import("./reset-articles.js")).rejects.toThrow(
			"Required environment variables are not set.",
		);
		expect(createPrismaClient).not.toHaveBeenCalled();
		expect(notifyInfo).not.toHaveBeenCalled();
	},
);

test.each([
	["reset-articles", "article", "記事", () => import("./reset-articles.js")],
	["reset-books", "book", "本", () => import("./reset-books.js")],
	["reset-images", "image", "画像", () => import("./reset-images.js")],
	["reset-notes", "note", "ノート", () => import("./reset-notes.js")],
] as const)(
	"%s marks and finalizes its own content",
	async (caller, model, label, load) => {
		await load();

		expect(updates[model]).toHaveBeenCalledTimes(2);
		expect(updates[model]).toHaveBeenNthCalledWith(1, {
			where: { userId: "batch-user", status: "LAST_UPDATED" },
			data: { status: "EXPORTED", exportedAt: expect.any(Date) },
		});
		expect(updates[model]).toHaveBeenNthCalledWith(2, {
			where: { userId: "batch-user", status: "UNEXPORTED" },
			data: { status: "LAST_UPDATED" },
		});
		expect(console.log).toHaveBeenNthCalledWith(
			1,
			`💾 LAST_UPDATEDの${label}をEXPORTEDに変更しました（3件）`,
		);
		expect(console.log).toHaveBeenNthCalledWith(
			2,
			`💾 3件の${label}をリセットしました`,
		);
		expect(runCli).toHaveBeenCalledExactlyOnceWith(
			caller,
			expect.any(Function),
		);
		expect(notifyInfo).toHaveBeenCalledExactlyOnceWith(`${caller} completed`, {
			caller,
		});
		expect(disconnect).toHaveBeenCalledOnce();
	},
);

test.each([
	["revert-articles", "article", "記事", () => import("./revert-articles.js")],
	["revert-books", "book", "本", () => import("./revert-books.js")],
	["revert-images", "image", "画像", () => import("./revert-images.js")],
	["revert-notes", "note", "ノート", () => import("./revert-notes.js")],
] as const)(
	"%s reverts its own content",
	async (caller, model, label, load) => {
		await load();

		expect(updates[model]).toHaveBeenCalledExactlyOnceWith({
			where: { userId: "batch-user", status: "LAST_UPDATED" },
			data: { status: "UNEXPORTED" },
		});
		expect(console.log).toHaveBeenCalledExactlyOnceWith(
			`💾 LAST_UPDATEDの${label}をUNEXPORTEDに変更しました（3件）`,
		);
		expect(runCli).toHaveBeenCalledExactlyOnceWith(
			caller,
			expect.any(Function),
		);
		expect(notifyInfo).toHaveBeenCalledExactlyOnceWith(`${caller} completed`, {
			caller,
		});
		expect(disconnect).toHaveBeenCalledOnce();
	},
);

test("reset waits for the success notice before disconnecting and returning", async () => {
	const notice = Promise.withResolvers();
	const noticeStarted = Promise.withResolvers();
	const disconnected = Promise.withResolvers();
	const disconnectStarted = Promise.withResolvers();
	notifyInfo.mockImplementationOnce(() => {
		noticeStarted.resolve(undefined);
		return notice.promise;
	});
	disconnect.mockImplementationOnce(() => {
		disconnectStarted.resolve(undefined);
		return disconnected.promise;
	});

	const completed = vi.fn();
	const command = import("./reset-articles.js").then(completed);
	try {
		await Promise.race([noticeStarted.promise, command]);
		expect(notifyInfo).toHaveBeenCalledOnce();
		expect(disconnect).not.toHaveBeenCalled();
		notice.resolve(undefined);
		await Promise.race([disconnectStarted.promise, command]);
		expect(disconnect).toHaveBeenCalledOnce();
		await setImmediate();
		expect(completed).not.toHaveBeenCalled();
	} finally {
		notice.resolve(undefined);
		disconnected.resolve(undefined);
		await command;
	}
	expect(completed).toHaveBeenCalledOnce();
});

test("revert disconnects after an operation fails and skips the success notice", async () => {
	const failure = new Error("batch operation failed");
	updates.note.mockRejectedValueOnce(failure);

	await expect(import("./revert-notes.js")).rejects.toBe(failure);
	expect(notifyInfo).not.toHaveBeenCalled();
	expect(disconnect).toHaveBeenCalledOnce();
});
