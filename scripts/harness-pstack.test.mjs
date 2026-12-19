import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
// oxlint-disable-next-line vitest/no-import-node-test -- The harness check runs independently of Vitest.
import { test } from "node:test";

const hookPath = path.resolve(
	import.meta.dirname,
	"../.harness/hooks/require-pstack.mjs",
);
const prompt = (text) => JSON.stringify({ prompt: text });

test("Codex requires an installed pstack plugin and a leading skill invocation", (context) => {
	const profile = fs.mkdtempSync(path.join(os.tmpdir(), "harness-pstack-"));
	context.after(() => fs.rmSync(profile, { recursive: true, force: true }));
	const invocation = "$pstack:poteto-mode";
	const runHook = (input) => {
		const result = spawnSync(process.execPath, [hookPath], {
			encoding: "utf8",
			env: { ...process.env, CODEX_HOME: profile },
			input,
		});
		assert.equal(result.status, 0, result.stderr);
		return JSON.parse(result.stdout);
	};
	assert.match(runHook(prompt(invocation)).reason, /Install or repair pstack/u);
	const skillPath = path.join(
		profile,
		"plugins/cache/s-private/pstack/1.0.0/skills/poteto-mode/SKILL.md",
	);
	fs.mkdirSync(path.dirname(skillPath), { recursive: true });
	fs.writeFileSync(skillPath, "---\nname: poteto-mode\n---\n");
	assert.deepEqual(runHook(prompt(`${invocation} Investigate.`)), {});
	assert.deepEqual(
		runHook(prompt(`[${invocation}](${skillPath}) Investigate.`)),
		{},
	);
	assert.equal(runHook(prompt("Investigate.")).decision, "block");
	assert.equal(
		runHook(prompt(`Mention ${invocation} later.`)).decision,
		"block",
	);
	assert.equal(
		runHook(prompt(`${invocation}-other Investigate.`)).decision,
		"block",
	);
	assert.equal(runHook("malformed JSON").decision, "block");
});
