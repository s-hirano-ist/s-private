import { link, mkdir, mkdtemp, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, expect, test } from "vitest";
import { prepareExportPath } from "./export-path.js";

let root: string;
beforeEach(async () => {
	root = await mkdtemp(join(tmpdir(), "s-private-export-"));
});
afterEach(async () => {
	await rm(root, { recursive: true, force: true });
});

test("prepares nested exports and recognizes an existing regular file", async () => {
	const path = "export/2026/日本語.md";
	const { file, exists } = await prepareExportPath(root, path);
	expect(file).toBe(join(root, path));
	expect(exists).toBe(false);
	await writeFile(file, "Export");
	expect(await prepareExportPath(root, path)).toEqual({ file, exists: true });
});

test.each([
	"",
	"/export.txt",
	"export/../document.txt",
	"export\\document.txt",
])("requires a normalized relative export path (%s)", async (path) => {
	await expect(prepareExportPath(root, path)).rejects.toThrow(
		"Invalid export path",
	);
});

test("requires ordinary directories and files even when links already exist", async () => {
	const otherDirectory = join(root, "other");
	const otherFile = join(otherDirectory, "document.txt");
	await mkdir(otherDirectory);
	await writeFile(otherFile, "Existing content");
	await symlink(otherDirectory, join(root, "alias"), "junction");
	await symlink(otherFile, join(root, "alias.txt"), "file");
	await link(otherFile, join(root, "hard-link.txt"));

	await expect(prepareExportPath(root, "alias/document.txt")).rejects.toThrow(
		"Export directory must be a regular directory",
	);
	for (const path of ["alias.txt", "hard-link.txt"]) {
		await expect(prepareExportPath(root, path)).rejects.toThrow(
			"Export destination must be a regular file",
		);
	}
});
