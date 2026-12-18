import { fileURLToPath } from "node:url";
import { API, ModuleKind } from "typescript/sync";
import { describe, expect, test } from "vitest";

const configPath = fileURLToPath(new URL("../tsconfig.json", import.meta.url));
const compositionDirectory = fileURLToPath(new URL("./api", import.meta.url));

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
