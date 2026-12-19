import type {
	BulkUpdateResult,
	IBatchCommandRepository,
	ResetStatusResult,
	StatusTransitionParams,
} from "@s-hirano-ist/s-application/batch/ports";
import type {
	ExportedAt,
	UserId,
} from "@s-hirano-ist/s-core/shared-kernel/entities/common-entity";
import { type Status, withTransactionRetry } from "@s-hirano-ist/s-database";

type StatusModel = {
	updateMany(args: {
		data: { exportedAt?: Date; status: Status };
		where: { status: Status; userId: string };
	}): Promise<{ count: number }>;
};

type BatchTransactionClient = {
	$transaction: <T extends Promise<{ count: number }>[]>(
		queries: [...T],
	) => Promise<{ [K in keyof T]: { count: number } }>;
};

export function createBatchCommandRepository(
	prisma: BatchTransactionClient,
	model: StatusModel,
): IBatchCommandRepository {
	return {
		async bulkUpdateStatus(
			params: StatusTransitionParams,
		): Promise<BulkUpdateResult> {
			const { userId, fromStatus, toStatus, exportedAt } = params;

			const result = await model.updateMany({
				where: {
					userId,
					status: fromStatus,
				},
				data: {
					status: toStatus,
					...(exportedAt && { exportedAt }),
				},
			});

			return { count: result.count };
		},

		async resetStatus(
			userId: UserId,
			exportedAt: ExportedAt,
		): Promise<ResetStatusResult> {
			const [finalized, marked] = await withTransactionRetry(() =>
				prisma.$transaction([
					model.updateMany({
						where: {
							userId,
							status: "LAST_UPDATED",
						},
						data: {
							status: "EXPORTED",
							exportedAt,
						},
					}),
					model.updateMany({
						where: {
							userId,
							status: "UNEXPORTED",
						},
						data: {
							status: "LAST_UPDATED",
						},
					}),
				]),
			);

			return {
				finalized: { count: finalized.count },
				marked: { count: marked.count },
			};
		},
	};
}
