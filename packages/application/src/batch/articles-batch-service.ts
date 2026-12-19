import type {
	BulkUpdateResult,
	IBatchCommandRepository,
	ResetStatusResult,
} from "@s-hirano-ist/s-application/batch/ports";
import {
	makeExportedAt,
	type UserId,
} from "@s-hirano-ist/s-core/shared-kernel/entities/common-entity";

/**
 * Domain service for batch operations on Articles.
 *
 * @remarks
 * Encapsulates the business logic for batch status transitions.
 * Manages the state machine for article lifecycle:
 *
 * ```
 * UNEXPORTED --> LAST_UPDATED --> EXPORTED
 *                    |
 *                    v
 *               UNEXPORTED (revert)
 * ```
 *
 * @see {@link IBatchCommandRepository} for repository interface
 * @see {@link ResetStatusResult} for reset operation result
 */
export class ArticlesBatchApplicationService {
	private readonly commandRepository: IBatchCommandRepository;

	/**
	 * Creates a new ArticlesBatchApplicationService instance.
	 *
	 * @param commandRepository - The command repository for batch updates
	 */
	constructor(commandRepository: IBatchCommandRepository) {
		this.commandRepository = commandRepository;
	}

	/**
	 * Resets articles for a new batch export.
	 *
	 * @param userId - The user ID for tenant isolation
	 * @returns The result containing finalized and marked counts
	 *
	 * @remarks
	 * Delegates to repository's resetStatus which performs two operations
	 * atomically within a single transaction:
	 * 1. Finalize: LAST_UPDATED -> EXPORTED (complete previous batch)
	 * 2. Mark: UNEXPORTED -> LAST_UPDATED (prepare current batch)
	 */
	public async resetArticles(userId: UserId): Promise<ResetStatusResult> {
		return this.commandRepository.resetStatus(userId, makeExportedAt());
	}

	/**
	 * Reverts articles from LAST_UPDATED back to UNEXPORTED.
	 *
	 * @param userId - The user ID for tenant isolation
	 * @returns The result containing the count of reverted articles
	 *
	 * @remarks
	 * Used to undo a batch marking if something went wrong.
	 * Only affects articles in LAST_UPDATED status.
	 */
	public async revertArticles(userId: UserId): Promise<BulkUpdateResult> {
		return this.commandRepository.bulkUpdateStatus({
			userId,
			fromStatus: "LAST_UPDATED",
			toStatus: "UNEXPORTED",
		});
	}
}
