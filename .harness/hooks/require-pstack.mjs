#!/usr/bin/env node

import { globSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import path from "node:path";

let input;
try {
	input = JSON.parse(readFileSync(0, "utf8"));
} catch {
	block("The pstack hook could not read the Codex prompt.");
	process.exit(0);
}

// The CLI sends plain text. The composer can insert a Markdown skill mention.
const invocation =
	/^(?:\$pstack:poteto-mode|\[\$pstack:poteto-mode\]\([^\r\n]+\/skills\/poteto-mode\/SKILL\.md\))(?=\s|$)/u;

if (
	typeof input?.prompt !== "string" ||
	!invocation.test(input.prompt.trimStart())
) {
	block(
		"Start the prompt with $pstack:poteto-mode. This repository requires pstack for Codex work.",
	);
	process.exit(0);
}

const pluginCache = path.join(
	process.env.CODEX_HOME || path.join(homedir(), ".codex"),
	"plugins/cache/s-private/pstack",
);

if (
	globSync("*/skills/poteto-mode/SKILL.md", { cwd: pluginCache }).length === 0
) {
	block(
		"Install or repair pstack from the s-private marketplace before continuing.",
	);
	process.exit(0);
}
process.stdout.write("{}\n");

function block(reason) {
	process.stdout.write(`${JSON.stringify({ decision: "block", reason })}\n`);
}
