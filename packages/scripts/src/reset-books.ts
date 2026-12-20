#!/usr/bin/env node
import { BooksBatchApplicationService } from "@s-hirano-ist/s-application/batch/books-batch-service";
import { createBatchCommandRepository } from "@s-hirano-ist/s-infrastructure/batch/batch-command-repository";
import { runBatchCli } from "./lib/run-batch-cli.js";

await runBatchCli("reset-books", async (prisma, userId) => {
	const commandRepository = createBatchCommandRepository(prisma, prisma.book);
	const batchService = new BooksBatchApplicationService(commandRepository);

	const result = await batchService.resetBooks(userId);

	console.log(
		`💾 LAST_UPDATEDの本をEXPORTEDに変更しました（${result.finalized.count}件）`,
	);
	console.log(`💾 ${result.marked.count}件の本をリセットしました`);
});
