#!/usr/bin/env node
import { BooksBatchApplicationService } from "@s-hirano-ist/s-application/batch/books-batch-service";
import { createBatchCommandRepository } from "@s-hirano-ist/s-infrastructure/batch/batch-command-repository";
import { runBatchCli } from "./lib/run-batch-cli.js";

await runBatchCli("revert-books", async (prisma, userId) => {
	const commandRepository = createBatchCommandRepository(prisma, prisma.book);
	const batchService = new BooksBatchApplicationService(commandRepository);

	const result = await batchService.revertBooks(userId);

	console.log(
		`💾 LAST_UPDATEDの本をUNEXPORTEDに変更しました（${result.count}件）`,
	);
});
