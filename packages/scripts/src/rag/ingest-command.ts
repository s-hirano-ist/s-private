import {
	parseJsonArticle,
	parseMarkdown,
} from "@s-hirano-ist/s-search/chunker";
import {
	RAG_CONFIG,
	type ContentType,
	type QdrantPayload,
} from "@s-hirano-ist/s-search/config";
import { ingestChunks, pruneOrphans } from "@s-hirano-ist/s-search/ingest";
import {
	ensureCollection,
	getCollectionStats,
} from "@s-hirano-ist/s-search/qdrant-client";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";
import { globPaths } from "../lib/glob-paths.js";
import { rawArticleBody, rawArticleFilename } from "../lib/raw-article.js";
import { INGEST_CONFIG } from "./ingest-config.js";

type FileInfo = {
	contentType: ContentType;
	path: string;
	type: "json" | "markdown";
};

/**
 * List all files to process with content type information
 */
async function listFiles(source: string): Promise<FileInfo[]> {
	const files: FileInfo[] = [];

	// Articles (JSON)
	const articleFiles = await globPaths(INGEST_CONFIG.paths.articles, {
		cwd: source,
	});
	for (const file of articleFiles) {
		files.push({ path: file, type: "json", contentType: "articles" });
	}

	// Notes (Markdown)
	const noteFiles = await globPaths(INGEST_CONFIG.paths.notes, { cwd: source });
	for (const file of noteFiles) {
		files.push({ path: file, type: "markdown", contentType: "notes" });
	}

	// Books (Markdown)
	const bookFiles = await globPaths(INGEST_CONFIG.paths.books, { cwd: source });
	for (const file of bookFiles) {
		files.push({ path: file, type: "markdown", contentType: "books" });
	}

	return files;
}

/**
 * Parse a single file into chunks
 */
function parseFile(
	file: FileInfo,
	source: string,
	articleBody?: (url: string) => string | undefined,
): QdrantPayload[] {
	const content = readFileSync(path.join(source, file.path), "utf-8");

	if (file.type === "json") {
		return parseJsonArticle(file.path, content, articleBody);
	}
	return parseMarkdown(file.path, content, file.contentType);
}

type IngestFlags = {
	dryRun: boolean;
	force: boolean;
	includeArticleBodies: boolean;
	source: string;
};

/**
 * CLI entry point: list files, parse into chunks, delegate to ingestChunks
 */
async function ingest(flags: IngestFlags): Promise<void> {
	console.log("Starting ingest...\n");

	if (flags.dryRun) console.log("Dry-run mode: no writes to Qdrant\n");

	if (flags.force) {
		console.log("Force mode enabled: skipping change detection\n");
	}

	const files = await listFiles(flags.source);
	if (files.length === 0) throw new Error("No search source files found");
	const articleCount = files.filter((f) => f.contentType === "articles").length;
	const noteCount = files.filter((f) => f.contentType === "notes").length;
	const bookCount = files.filter((f) => f.contentType === "books").length;

	console.log(`Found ${files.length} files to process`);
	console.log(`  - Articles: ${articleCount}`);
	console.log(`  - Notes: ${noteCount}`);
	console.log(`  - Books: ${bookCount}\n`);

	console.log("Parsing files...");
	const articleBody = flags.includeArticleBodies
		? articleBodyReader(flags.source)
		: undefined;
	const allChunks = files.flatMap((file) =>
		parseFile(file, flags.source, articleBody),
	);
	if (allChunks.length === 0) throw new Error("No search chunks found");

	console.log(`Total chunks parsed: ${allChunks.length}`);
	if (articleBody)
		console.log(
			`Article body chunks: ${allChunks.filter((chunk) => chunk.chunk_id.includes(":body:")).length}`,
		);

	if (flags.dryRun) {
		console.log("Dry-run complete. Skipping upsert and prune.");
		return;
	}

	await ensureCollection({ forIngest: true });
	const result = await ingestChunks(allChunks, { force: flags.force });

	const pruneResult = await pruneOrphans(allChunks.map((c) => c.chunk_id));

	const finalStats = await getCollectionStats();
	console.log(`\nFinal points count: ${finalStats.pointsCount}`);
	console.log(
		`Ingest completed! (${result.changedChunks} changed, ${result.skippedChunks} skipped, ${pruneResult.deletedCount} pruned)`,
	);
}

function articleBodyReader(
	source: string,
): (url: string) => string | undefined {
	const directory = path.join(source, "raw/article");
	const filenames = new Set(
		readdirSync(directory, { withFileTypes: true })
			.filter((entry) => entry.isFile())
			.map((entry) => entry.name),
	);
	return (url) => {
		const filename = rawArticleFilename(url);
		return filenames.has(filename)
			? rawArticleBody(
					url,
					readFileSync(path.join(directory, filename), "utf-8"),
				)
			: undefined;
	};
}

export async function main() {
	const { values } = parseArgs({
		options: {
			"dry-run": { type: "boolean" },
			force: { type: "boolean" },
			source: { type: "string" },
			"include-article-bodies": { type: "boolean" },
		},
	});
	if (!values["dry-run"] && !process.env.QDRANT_URL) {
		throw new Error("QDRANT_URL environment variable is required.");
	}
	if (values["include-article-bodies"] && !RAG_CONFIG.qdrant.hybrid) {
		throw new Error(
			"--include-article-bodies requires QDRANT_SEARCH_PROFILE=hybrid",
		);
	}

	const flags: IngestFlags = {
		force: values.force ?? false,
		dryRun: values["dry-run"] ?? false,
		includeArticleBodies: values["include-article-bodies"] ?? false,
		source: path.resolve(values.source ?? "."),
	};

	await ingest(flags);
}
