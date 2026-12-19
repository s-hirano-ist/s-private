import {
	makeExportedAt,
	makeUserId,
	type Status,
} from "@s-hirano-ist/s-core/shared-kernel/entities/common-entity";
import { createBatchCommandRepository } from "@s-hirano-ist/s-infrastructure/batch/batch-command-repository";
import { describe, expect, test, vi } from "vite-plus/test";

type Update = {
	data: { exportedAt?: Date; status: Status };
	where: { status: Status; userId: string };
};

const owner = makeUserId("batch-repository-owner");
const exportedAt = makeExportedAt(new Date("2026-01-12T00:00:00.000Z"));

function fixture(retry = false) {
	const writes = vi.fn<(update: Update) => Promise<{ count: number }>>();
	const transactions = vi.fn<(count: number) => void>();
	const delegate = {
		writes,
		updateMany(update: Update) {
			return this.writes(update);
		},
	};
	return {
		delegate,
		writes,
		transactions,
		wrap: {
			retry,
			async $transaction<T extends Promise<{ count: number }>[]>(
				queries: [...T],
			): Promise<{ [K in keyof T]: Awaited<T[K]> }> {
				transactions(queries.length);
				if (this.retry) {
					this.retry = false;
					throw Object.assign(new Error("Write conflict"), { code: "P2034" });
				}
				return Promise.all(queries);
			},
		},
	};
}

describe("batch command repository", () => {
	test("updates only the owner's matching rows and includes an export date only when supplied", async () => {
		const harness = fixture();
		const repository = createBatchCommandRepository(
			harness.wrap,
			harness.delegate,
		);
		harness.writes
			.mockResolvedValueOnce({ count: 3 })
			.mockResolvedValueOnce({ count: 2 });

		await expect(
			repository.bulkUpdateStatus({
				userId: owner,
				fromStatus: "EXPORTED",
				toStatus: "LAST_UPDATED",
			}),
		).resolves.toEqual({ count: 3 });
		await expect(
			repository.bulkUpdateStatus({
				userId: owner,
				fromStatus: "LAST_UPDATED",
				toStatus: "EXPORTED",
				exportedAt,
			}),
		).resolves.toEqual({ count: 2 });

		expect(harness.writes.mock.calls).toEqual([
			[
				{
					where: { userId: owner, status: "EXPORTED" },
					data: { status: "LAST_UPDATED" },
				},
			],
			[
				{
					where: { userId: owner, status: "LAST_UPDATED" },
					data: { status: "EXPORTED", exportedAt },
				},
			],
		]);
		expect(harness.transactions).not.toHaveBeenCalled();
	});

	test("retries both ordered reset writes in one transaction before returning counts", async () => {
		const harness = fixture(true);
		const repository = createBatchCommandRepository(
			harness.wrap,
			harness.delegate,
		);
		harness.writes
			.mockResolvedValueOnce({ count: 10 })
			.mockResolvedValueOnce({ count: 20 })
			.mockResolvedValueOnce({ count: 3 })
			.mockResolvedValueOnce({ count: 5 });

		await expect(repository.resetStatus(owner, exportedAt)).resolves.toEqual({
			finalized: { count: 3 },
			marked: { count: 5 },
		});

		const finalized = [
			{
				where: { userId: owner, status: "LAST_UPDATED" },
				data: { status: "EXPORTED", exportedAt },
			},
		];
		const marked = [
			{
				where: { userId: owner, status: "UNEXPORTED" },
				data: { status: "LAST_UPDATED" },
			},
		];
		expect(harness.writes.mock.calls).toEqual([
			finalized,
			marked,
			finalized,
			marked,
		]);
		expect(harness.transactions.mock.calls).toEqual([[2], [2]]);
	});
});
