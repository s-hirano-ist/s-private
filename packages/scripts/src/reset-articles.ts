#!/usr/bin/env node
import { ArticlesBatchApplicationService } from "@s-hirano-ist/s-application/batch/articles-batch-service";
import { createBatchCommandRepository } from "@s-hirano-ist/s-infrastructure/batch/batch-command-repository";
import { runBatchCli } from "./lib/run-batch-cli.js";

await runBatchCli("reset-articles", async (prisma, userId) => {
	const commandRepository = createBatchCommandRepository(
		prisma,
		prisma.article,
	);
	const batchService = new ArticlesBatchApplicationService(commandRepository);

	const result = await batchService.resetArticles(userId);

	console.log(
		`💾 LAST_UPDATEDの記事をEXPORTEDに変更しました（${result.finalized.count}件）`,
	);
	console.log(`💾 ${result.marked.count}件の記事をリセットしました`);
});
