import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
// oxlint-disable-next-line vitest/no-import-node-test -- This regression runs before Stryker starts Vitest.
import { test } from "node:test";
import { pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const checkerDirectory = dirname(
	require.resolve("@stryker-mutator/typescript-checker"),
);
const { NativeTypescriptCompiler } = await import(
	pathToFileURL(
		join(checkerDirectory, "ts-native/native-typescript-compiler.js"),
	)
);
const { TypescriptModule } = await import(
	pathToFileURL(join(checkerDirectory, "typescript-module.js"))
);

test("the native mutation checker checks edited files and reverts their diagnostics", async () => {
	const directory = await mkdtemp(join(tmpdir(), "s-private-mutation-"));
	const fileName = join(directory, "sample.ts");
	const tsconfigFile = join(directory, "tsconfig.json");
	const source = "export const count: number = 1;\n";
	const column = source.indexOf("1");
	const log = { debug() {}, trace() {} };
	const compiler = new NativeTypescriptCompiler(
		log,
		{ tsconfigFile },
		new TypescriptModule(
			"typescript",
			require.resolve("typescript/package.json"),
		),
	);
	try {
		await writeFile(fileName, source);
		await writeFile(
			tsconfigFile,
			JSON.stringify({
				compilerOptions: { strict: true, types: [] },
				files: ["sample.ts"],
			}),
		);
		assert.equal(await compiler.init(), "");
		const mutant = {
			fileName,
			location: {
				start: { line: 0, column },
				end: { line: 0, column: column + 1 },
			},
		};
		assert.match(
			compiler.check({ ...mutant, replacement: '"bad"' }),
			/TS2322/u,
		);
		assert.equal(compiler.check({ ...mutant, replacement: "2" }), "");
	} finally {
		compiler.dispose();
		await rm(directory, { recursive: true, force: true });
	}
});
