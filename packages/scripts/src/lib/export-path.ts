import { lstat, mkdir } from "node:fs/promises";
import { join } from "node:path";

async function statIfPresent(path: string) {
	try {
		return await lstat(path);
	} catch (error) {
		if (error instanceof Error && "code" in error && error.code === "ENOENT")
			return null;
		throw error;
	}
}

/** Prepare a regular export destination underneath the operator's working directory. */
export async function prepareExportPath(root: string, relativePath: string) {
	const segments = relativePath.split("/");
	if (
		segments.some(
			(segment) =>
				!segment || /[.: ]$/u.test(segment) || /[\\:\0]/u.test(segment),
		)
	)
		throw new Error("Invalid export path");

	let directory = root;
	for (const segment of segments.slice(0, -1)) {
		directory = join(directory, segment);
		await mkdir(directory, { recursive: true });
		if (!(await lstat(directory)).isDirectory())
			throw new Error("Export directory must be a regular directory");
	}
	const file = join(directory, segments.at(-1) ?? "");
	const existing = await statIfPresent(file);
	if (existing && (!existing.isFile() || existing.nlink !== 1))
		throw new Error("Export destination must be a regular file");
	return { file, exists: existing !== null };
}
