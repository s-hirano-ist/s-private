import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { API, ModuleKind } from "typescript/sync";
import { describe, expect, test } from "vitest";

const configPath = fileURLToPath(new URL("../tsconfig.json", import.meta.url));
const compositionDirectory = fileURLToPath(new URL("./api", import.meta.url));

test("resolves Node types from Vercel's temporary compiler project", async () => {
	const directory = await mkdtemp(join(tmpdir(), "backend-tsconfig-"));
	const temporaryConfig = join(directory, "tsconfig.json");
	try {
		await writeFile(
			temporaryConfig,
			JSON.stringify({
				extends: configPath,
				files: [fileURLToPath(new URL("./index.ts", import.meta.url))],
				include: [],
			}),
		);
		using compiler = new API({ cwd: directory });
		const { fileNames, options, errors } =
			compiler.parseConfigFile(temporaryConfig);
		expect(errors).toEqual([]);
		using program = compiler.createProgram(fileNames, options);
		expect(program.getProgramDiagnostics()).toEqual([]);
	} finally {
		await rm(directory, { recursive: true, force: true });
	}
});

describe("backend core package resolution", () => {
	test.each([
		"articles/services/articles-domain-service",
		"articles/services/category-service",
		"books/services/books-domain-service",
		"images/services/images-domain-service",
		"notes/services/notes-domain-service",
	])("resolves %s in Vercel and ESM type checking", (subpath) => {
		using compiler = new API({ cwd: compositionDirectory });
		const { options, errors } = compiler.parseConfigFile(configPath);
		expect(errors).toEqual([]);
		using resolver = compiler.createModuleResolver(options);
		const specifier = `@s-hirano-ist/s-core/${subpath}`;
		// Vercel's language service calls resolveModuleName without resolutionMode.
		const vercelResolution = resolver.resolveModuleName(
			specifier,
			compositionDirectory,
		).resolvedModule;
		const esmResolution = resolver.resolveModuleName(
			specifier,
			compositionDirectory,
			ModuleKind.ESNext,
		).resolvedModule;

		expect(vercelResolution).toBeDefined();
		expect(vercelResolution?.resolvedFileName).toBe(
			fileURLToPath(
				new URL(`../../../packages/core/${subpath}.ts`, import.meta.url),
			),
		);
		expect(esmResolution?.resolvedFileName).toBe(
			vercelResolution?.resolvedFileName,
		);
	});
});
