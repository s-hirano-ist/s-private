import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
	isCallExpression,
	isJsxAttribute,
	isPropertyAssignment,
	isStatement,
	isStringLiteral,
} from "typescript/ast/is";
import { API } from "typescript/sync";

function collectFiles(directory) {
	return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
		const path = join(directory, entry.name);
		if (entry.isDirectory()) return collectFiles(path);
		if (!entry.name.endsWith(".tsx")) return [];
		if (entry.name.includes(".stories.") || entry.name.includes(".test."))
			return [];
		return [path];
	});
}

function isClassLiteral(node) {
	if (isPropertyAssignment(node.parent) && node.parent.name === node)
		return false;
	for (let current = node.parent; current; current = current.parent) {
		if (
			isPropertyAssignment(current) &&
			current.name.getText() === "defaultVariants"
		)
			return false;
		if (isJsxAttribute(current)) return current.name.getText() === "className";
		if (isCallExpression(current)) {
			const callee = current.expression.getText();
			return callee === "cn" || callee === "tv";
		}
		if (isStatement(current)) return false;
	}
	return false;
}

function prefixClasses(value) {
	return value
		.split(/(\s+)/u)
		.map((token) =>
			token.trim() && !token.startsWith("sui:") ? `sui:${token}` : token,
		)
		.join("");
}

function collectClassEdits(sourceFile) {
	const edits = [];
	const visit = (node) => {
		if (isStringLiteral(node) && isClassLiteral(node)) {
			const next = prefixClasses(node.text);
			if (next !== node.text) {
				edits.push({
					start: node.getStart(sourceFile) + 1,
					end: node.getEnd() - 1,
					next,
				});
			}
		}
		node.forEachChild(visit);
	};
	visit(sourceFile);
	return edits;
}

export function prefixTailwindClassesInDirectory(directory) {
	using compiler = new API({ cwd: directory });
	for (const file of collectFiles(directory)) {
		const source = readFileSync(file, "utf8");
		using parsedFile = compiler.createSourceFile(file, source);
		const edits = collectClassEdits(parsedFile.sourceFile);
		let output = source;
		for (const edit of edits.toSorted((a, b) => b.start - a.start)) {
			output = output.slice(0, edit.start) + edit.next + output.slice(edit.end);
		}
		writeFileSync(file, output);
	}
}

if (import.meta.main) {
	prefixTailwindClassesInDirectory(
		fileURLToPath(new URL("../src/", import.meta.url)),
	);
}
