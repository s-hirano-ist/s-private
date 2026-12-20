#!/usr/bin/env node
import { ArticlesBatchApplicationService } from "@s-hirano-ist/s-application/batch/articles-batch-service";
import { createBatchCommandRepository } from "@s-hirano-ist/s-infrastructure/batch/batch-command-repository";
import { runBatchCli } from "./lib/run-batch-cli.js";

await runBatchCli("revert-articles", async (prisma, userId) => {
	const commandRepository = createBatchCommandRepository(
		prisma,
		prisma.article,
	);
	const batchService = new ArticlesBatchApplicationService(commandRepository);

	const result = await batchService.revertArticles(userId);

	console.log(
		`💾 LAST_UPDATEDの記事をUNEXPORTEDに変更しました（${result.count}件）`,
	);
});
