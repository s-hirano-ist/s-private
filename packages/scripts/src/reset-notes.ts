#!/usr/bin/env node
import { NotesBatchApplicationService } from "@s-hirano-ist/s-application/batch/notes-batch-service";
import { createBatchCommandRepository } from "@s-hirano-ist/s-infrastructure/batch/batch-command-repository";
import { runBatchCli } from "./lib/run-batch-cli.js";

await runBatchCli("reset-notes", async (prisma, userId) => {
	const commandRepository = createBatchCommandRepository(prisma, prisma.note);
	const batchService = new NotesBatchApplicationService(commandRepository);

	const result = await batchService.resetNotes(userId);

	console.log(
		`💾 LAST_UPDATEDのノートをEXPORTEDに変更しました（${result.finalized.count}件）`,
	);
	console.log(`💾 ${result.marked.count}件のノートをリセットしました`);
});
