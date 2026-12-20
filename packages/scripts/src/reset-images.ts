#!/usr/bin/env node
import { ImagesBatchApplicationService } from "@s-hirano-ist/s-application/batch/images-batch-service";
import { createBatchCommandRepository } from "@s-hirano-ist/s-infrastructure/batch/batch-command-repository";
import { runBatchCli } from "./lib/run-batch-cli.js";

await runBatchCli("reset-images", async (prisma, userId) => {
	const commandRepository = createBatchCommandRepository(prisma, prisma.image);
	const batchService = new ImagesBatchApplicationService(commandRepository);

	const result = await batchService.resetImages(userId);

	console.log(
		`💾 LAST_UPDATEDの画像をEXPORTEDに変更しました（${result.finalized.count}件）`,
	);
	console.log(`💾 ${result.marked.count}件の画像をリセットしました`);
});
