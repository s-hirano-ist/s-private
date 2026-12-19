#!/usr/bin/env node
import { NotesBatchApplicationService } from "@s-hirano-ist/s-application/batch/notes-batch-service";
import { createBatchCommandRepository } from "@s-hirano-ist/s-infrastructure/batch/batch-command-repository";
import { runBatchCli } from "./lib/run-batch-cli.js";

await runBatchCli("revert-notes", async (prisma, userId) => {
	const commandRepository = createBatchCommandRepository(prisma, prisma.note);
	const batchService = new NotesBatchApplicationService(commandRepository);

	const result = await batchService.revertNotes(userId);

	console.log(
		`💾 LAST_UPDATEDのノートをUNEXPORTEDに変更しました（${result.count}件）`,
	);
});
