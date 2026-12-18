import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, test } from "vitest";
import { prefixTailwindClassesInDirectory } from "./prefix-tailwind-classes.mjs";

test("prefixes Tailwind class literals and leaves other strings and test files intact", async () => {
	const root = await mkdtemp(join(tmpdir(), "prefix-tailwind-"));
	const nested = join(root, "nested");
	const source =
		'const variants = tv({base: "flex sui:grid", variants: {size: {"md": "p-4"}}, defaultVariants: {size: "md"}});\nconst classes = cn("gap-2");\nconst other = helper("unchanged");\nconst value = "unchanged";\nconst element = <div className="block   px-2" aria-label="untouched" />;\n';
	const expected =
		'const variants = tv({base: "sui:flex sui:grid", variants: {size: {"md": "sui:p-4"}}, defaultVariants: {size: "md"}});\nconst classes = cn("sui:gap-2");\nconst other = helper("unchanged");\nconst value = "unchanged";\nconst element = <div className="sui:block   sui:px-2" aria-label="untouched" />;\n';
	const component = join(nested, "component.tsx");
	const untouched = [
		"component.stories.tsx",
		"component.test.tsx",
		"notes.txt",
	].map((file) => join(nested, file));
	try {
		await mkdir(nested);
		await Promise.all(
			[component, ...untouched].map((file) => writeFile(file, source)),
		);
		prefixTailwindClassesInDirectory(root);
		expect(await readFile(component, "utf8")).toBe(expected);
		expect(
			await Promise.all(untouched.map((file) => readFile(file, "utf8"))),
		).toEqual([source, source, source]);
		prefixTailwindClassesInDirectory(root);
		expect(await readFile(component, "utf8")).toBe(expected);
	} finally {
		await rm(root, { recursive: true, force: true });
	}
});
