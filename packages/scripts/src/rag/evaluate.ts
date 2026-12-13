import { RAG_CONFIG, searchDocumentKey } from "@s-hirano-ist/s-search/config";
import {
	getCollectionStats,
	search,
} from "@s-hirano-ist/s-search/qdrant-client";
import { readFile } from "node:fs/promises";

const RESULT_LIMIT = 10;
const REPETITIONS = 3;

type Judgment = { kind: string; query: string; relevant: string[] };
type Measurement = {
	latencyMs: number[];
	ndcg: number;
	recall: number;
	reciprocalRank: number;
};

function isJudgment(value: unknown): value is Judgment {
	return (
		typeof value === "object" &&
		value !== null &&
		"kind" in value &&
		typeof value.kind === "string" &&
		value.kind.trim().length > 0 &&
		"query" in value &&
		typeof value.query === "string" &&
		value.query.trim().length > 0 &&
		"relevant" in value &&
		Array.isArray(value.relevant) &&
		value.relevant.length > 0 &&
		value.relevant.every(
			(key: unknown) =>
				typeof key === "string" && /^(?:articles|books|notes):.+$/u.test(key),
		)
	);
}

function discountedGain(rank: number): number {
	return 1 / Math.log2(rank + 1);
}

function measure(
	results: string[],
	relevant: Set<string>,
	latencyMs: number[],
): Measurement {
	const relevantRanks = results.flatMap((key, index) =>
		relevant.has(key) ? [index + 1] : [],
	);
	const ideal = Array.from(
		{ length: Math.min(relevant.size, RESULT_LIMIT) },
		(_, index) => discountedGain(index + 1),
	);
	return {
		recall: relevantRanks.length / relevant.size,
		reciprocalRank: relevantRanks.length === 0 ? 0 : 1 / relevantRanks[0],
		ndcg:
			relevantRanks.reduce((sum, rank) => sum + discountedGain(rank), 0) /
			ideal.reduce((sum, gain) => sum + gain, 0),
		latencyMs,
	};
}

function summarize(entries: Measurement[]) {
	const latencies = entries
		.flatMap((entry) => entry.latencyMs)
		.toSorted((left, right) => left - right);
	return {
		queries: entries.length,
		recallAt10:
			entries.reduce((total, entry) => total + entry.recall, 0) /
			entries.length,
		mrrAt10:
			entries.reduce((total, entry) => total + entry.reciprocalRank, 0) /
			entries.length,
		ndcgAt10:
			entries.reduce((total, entry) => total + entry.ndcg, 0) / entries.length,
		p95Ms: latencies[Math.ceil(latencies.length * 0.95) - 1],
	};
}

export async function evaluate(path: string): Promise<void> {
	const data: unknown = JSON.parse(await readFile(path, "utf-8"));
	if (
		!Array.isArray(data) ||
		data.length === 0 ||
		!data.every((item) => isJudgment(item))
	) {
		throw new TypeError(
			"Expected nonempty judgments with kind, query, and relevant document keys",
		);
	}
	const stats = await getCollectionStats();
	if (stats.status === "not_found" || stats.pointsCount === 0)
		throw new Error("Evaluation requires a populated collection");
	const measurements = new Map<string, Measurement[]>();
	for (const item of data) {
		await search(item.query, { topK: RESULT_LIMIT });
		const latencyMs: number[] = [];
		let results: string[] = [];
		for (let iteration = 0; iteration < REPETITIONS; iteration++) {
			const start = performance.now();
			const hits = await search(item.query, { topK: RESULT_LIMIT });
			latencyMs.push(performance.now() - start);
			results = [
				...new Set(
					hits.map((hit) => `${hit.content_type}:${searchDocumentKey(hit)}`),
				),
			];
		}
		const entry = measure(results, new Set(item.relevant), latencyMs);
		const group = measurements.get(item.kind);
		if (group) group.push(entry);
		else measurements.set(item.kind, [entry]);
	}
	console.log(
		JSON.stringify(
			{
				collection: RAG_CONFIG.qdrant.collectionName,
				points: stats.pointsCount,
				overall: summarize([...measurements.values()].flat()),
				byKind: Object.fromEntries(
					[...measurements].map(([kind, entries]) => [
						kind,
						summarize(entries),
					]),
				),
			},
			null,
			2,
		),
	);
}
