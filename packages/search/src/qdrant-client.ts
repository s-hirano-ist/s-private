import { QdrantClient } from "@qdrant/js-client-rest";
import { createHash } from "node:crypto";
import {
	type ContentType,
	type QdrantPayload,
	RAG_CONFIG,
	searchDocumentKey,
	type SearchResult,
} from "./config.js";

let client: QdrantClient | null = null;
const SEARCH_TEXT_FIELD = "search_text";

function normalizeText(text: string): string {
	return text.normalize("NFKC").trim();
}

function embeddingInput(text: string, role: "query" | "passage"): string {
	return RAG_CONFIG.qdrant.hybrid &&
		/^intfloat\/multilingual-e5-/iu.test(RAG_CONFIG.embedding.model)
		? `${role}: ${text}`
		: text;
}

function contextualText(point: QdrantPayload): string {
	return normalizeText(
		[
			...new Set([
				...(point.search_context ?? []),
				point.title,
				...point.heading_path,
				point.text,
			]),
		].join("\n"),
	);
}

async function embedLocally(texts: string[]): Promise<number[][]> {
	const { url } = RAG_CONFIG.embedding;
	if (!url) throw new Error("EMBEDDING_URL environment variable is required");

	const response = await fetch(`${url.replace(/\/$/u, "")}/embed`, {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify({ inputs: texts, normalize: true, truncate: true }),
	});
	if (!response.ok) {
		throw new Error(
			`Embedding request failed (${response.status}): ${await response.text()}`,
		);
	}

	const embeddings: unknown = await response.json();
	if (
		!Array.isArray(embeddings) ||
		embeddings.length !== texts.length ||
		embeddings.some(
			(embedding) =>
				!Array.isArray(embedding) ||
				embedding.some((value) => typeof value !== "number"),
		)
	) {
		throw new TypeError("Embedding API returned an invalid response");
	}
	return embeddings as number[][];
}

/**
 * Get or create Qdrant client
 */
export function getQdrantClient(config?: {
	apiKey?: string;
	url?: string;
}): QdrantClient {
	if (!client) {
		const url = config?.url ?? process.env.QDRANT_URL;
		const apiKey = config?.apiKey ?? process.env.QDRANT_API_KEY;

		if (!url) {
			throw new Error("QDRANT_URL environment variable is required");
		}

		client = new QdrantClient({
			url,
			apiKey,
		});
	}

	return client;
}

/**
 * Delete a collection by name
 */
export async function deleteCollection(collectionName: string): Promise<void> {
	const qdrant = getQdrantClient();
	await qdrant.deleteCollection(collectionName);
}

/**
 * Create collection if not exists
 */
export async function ensureCollection(
	options: { forIngest?: boolean } = {},
): Promise<void> {
	const qdrant = getQdrantClient();
	const { collectionName, vectorSize, distance, hybrid } = RAG_CONFIG.qdrant;

	const collections = await qdrant.getCollections();
	const exists = collections.collections.some((c) => c.name === collectionName);

	if (exists) {
		if (options.forIngest) {
			const info = await qdrant.getCollection(collectionName);
			const hasSearchText = Boolean(info.payload_schema[SEARCH_TEXT_FIELD]);
			if (
				hasSearchText !== hybrid &&
				(hasSearchText || (info.points_count ?? 0) > 0)
			) {
				throw new Error(
					"Search profile does not match the collection. Ingest into a new collection.",
				);
			}
		}
		console.log(`Collection ${collectionName} already exists.`);
	} else {
		console.log(`Creating collection: ${collectionName}`);
		await qdrant.createCollection(collectionName, {
			vectors: {
				size: vectorSize,
				distance,
			},
		});
		console.log(`Collection ${collectionName} created successfully.`);
	}

	// Ensure payload indexes exist for filterable fields
	// createPayloadIndex is idempotent — safe to call on existing collections
	await qdrant.createPayloadIndex(collectionName, {
		field_name: "type",
		field_schema: "keyword",
		wait: true,
	});
	await qdrant.createPayloadIndex(collectionName, {
		field_name: "top_heading",
		field_schema: "keyword",
		wait: true,
	});
	await qdrant.createPayloadIndex(collectionName, {
		field_name: "content_type",
		field_schema: "keyword",
		wait: true,
	});
	if (hybrid) {
		await qdrant.createPayloadIndex(collectionName, {
			field_name: SEARCH_TEXT_FIELD,
			field_schema: {
				type: "text",
				tokenizer: "multilingual",
				lowercase: true,
				scoring: true,
			},
			wait: true,
		});
	}
	console.log(
		hybrid
			? "Payload indexes ensured for: type, top_heading, content_type, search_text"
			: "Payload indexes ensured for: type, top_heading, content_type",
	);
}

/**
 * Upsert points to Qdrant (uses Qdrant Inference for server-side embedding)
 */
export async function upsertPoints(
	points: { id: string; payload: QdrantPayload; text: string }[],
): Promise<void> {
	const qdrant = getQdrantClient();
	const { collectionName, hybrid } = RAG_CONFIG.qdrant;
	const texts = points.map((point) =>
		hybrid ? contextualText(point.payload) : point.text,
	);
	const inputs = texts.map((text) => embeddingInput(text, "passage"));
	const localEmbeddings = RAG_CONFIG.embedding.url
		? await embedLocally(inputs)
		: undefined;

	// Qdrant requires numeric or UUID point IDs.
	const qdrantPoints = points.map((p, index) => ({
		id: pointId(p.id),
		vector: localEmbeddings?.[index] ?? {
			text: inputs[index],
			model: RAG_CONFIG.embedding.model,
		},
		payload: hybrid
			? { ...p.payload, [SEARCH_TEXT_FIELD]: texts[index] }
			: p.payload,
	}));

	await qdrant.upsert(collectionName, {
		wait: true,
		points: qdrantPoints,
	});
}

/**
 * Get existing content hashes for a set of chunk IDs
 */
export async function getExistingHashes(
	chunkIds: string[],
): Promise<Map<string, string>> {
	const qdrant = getQdrantClient();
	const { collectionName, hybrid } = RAG_CONFIG.qdrant;

	const hashMap = new Map<string, string>();

	if (chunkIds.length === 0) return hashMap;

	const ids = chunkIds.map((id) => pointId(id));
	for (let start = 0; start < ids.length; start += 256) {
		const result = await qdrant
			.retrieve(collectionName, {
				ids: ids.slice(start, start + 256),
				with_payload: ["chunk_id", "content_hash"],
			})
			.catch((error: unknown) => {
				if (hybrid) throw error;
				return null;
			});
		if (!result) return new Map();

		for (const point of result) {
			const payload = point.payload as QdrantPayload;
			// oxlint-disable-next-line typescript/no-unnecessary-condition -- Qdrant retrieve() returns an untyped runtime payload that can be null/undefined or missing fields despite the cast
			if (payload?.chunk_id && payload?.content_hash) {
				hashMap.set(payload.chunk_id, payload.content_hash);
			}
		}
	}

	return hashMap;
}

/**
 * Search for similar documents (uses Qdrant Inference for server-side embedding)
 */
export async function search(
	queryText: string,
	options: {
		filter?: {
			content_type?: ContentType | ContentType[];
			top_heading?: string;
			type?: "markdown_note" | "bookmark_json";
		};
		topK?: number;
	} = {},
): Promise<SearchResult[]> {
	const qdrant = getQdrantClient();
	const { collectionName, hybrid } = RAG_CONFIG.qdrant;
	const { topK = 10, filter } = options;

	// Build filter conditions
	const filterConditions: {
		key: string;
		match: { value: string } | { any: string[] };
	}[] = [];

	if (filter?.type) {
		filterConditions.push({
			key: "type",
			match: { value: filter.type },
		});
	}

	if (filter?.top_heading) {
		filterConditions.push({
			key: "top_heading",
			match: { value: filter.top_heading },
		});
	}

	if (filter?.content_type) {
		if (Array.isArray(filter.content_type)) {
			filterConditions.push({
				key: "content_type",
				match: { any: filter.content_type },
			});
		} else {
			filterConditions.push({
				key: "content_type",
				match: { value: filter.content_type },
			});
		}
	}

	const text = hybrid ? normalizeText(queryText) : queryText;
	if (hybrid && !text) return [];
	const input = embeddingInput(text, "query");
	const query = RAG_CONFIG.embedding.url
		? (await embedLocally([input]))[0]
		: { text: input, model: RAG_CONFIG.embedding.model };
	const qdrantFilter =
		filterConditions.length > 0 ? { must: filterConditions } : undefined;
	const candidateLimit = Math.min(1000, Math.max(100, topK * 8));
	const result = await (hybrid
		? qdrant.query(collectionName, {
				prefetch: [
					{ query, limit: candidateLimit, filter: qdrantFilter },
					{
						query: { text },
						using: SEARCH_TEXT_FIELD,
						limit: candidateLimit,
						filter: qdrantFilter,
					},
				],
				query: { fusion: "rrf" },
				limit: candidateLimit,
				with_payload: [
					"text",
					"title",
					"url",
					"heading_path",
					"type",
					"content_type",
					"doc_id",
				],
			})
		: qdrant.query(collectionName, {
				query,
				limit: topK,
				with_payload: true,
				filter: qdrantFilter,
			}));

	const seen = new Set<string>();
	const results: SearchResult[] = [];
	for (const r of result.points) {
		const payload = r.payload as QdrantPayload;
		if (hybrid) {
			const key = `${payload.content_type}:${searchDocumentKey(payload) || payload.doc_id}`;
			if (seen.has(key)) continue;
			seen.add(key);
		}
		results.push({
			score: r.score,
			text: payload.text,
			title: payload.title,
			url: payload.url,
			heading_path: payload.heading_path,
			type: payload.type,
			content_type: payload.content_type,
			doc_id: payload.doc_id,
		});
		if (results.length >= topK) break;
	}
	return results;
}

/**
 * List all chunk_ids stored in the collection by scrolling through payloads.
 */
export async function listAllChunkIds(): Promise<string[]> {
	const qdrant = getQdrantClient();
	const { collectionName } = RAG_CONFIG.qdrant;

	const chunkIds: string[] = [];
	const pageSize = 256;
	let nextOffset: string | number | Record<string, unknown> | undefined | null;

	do {
		const result = await qdrant.scroll(collectionName, {
			limit: pageSize,
			offset:
				typeof nextOffset === "string" || typeof nextOffset === "number"
					? nextOffset
					: undefined,
			with_payload: ["chunk_id"],
			with_vector: false,
		});

		for (const point of result.points) {
			const payload = point.payload as QdrantPayload | undefined;
			if (payload?.chunk_id) {
				chunkIds.push(payload.chunk_id);
			}
		}

		nextOffset = result.next_page_offset;
	} while (nextOffset !== null && nextOffset !== undefined);

	return chunkIds;
}

/**
 * Delete points by their chunk_ids (hashed to numeric Qdrant IDs).
 */
export async function deletePointsByChunkIds(
	chunkIds: string[],
): Promise<void> {
	if (chunkIds.length === 0) return;

	const qdrant = getQdrantClient();
	const { collectionName } = RAG_CONFIG.qdrant;

	const ids = chunkIds.map((id) => pointId(id));

	await qdrant.delete(collectionName, {
		wait: true,
		points: ids,
	});
}

/**
 * Get collection stats
 */
export async function getCollectionStats(): Promise<{
	pointsCount: number;
	status: string;
}> {
	const qdrant = getQdrantClient();
	const { collectionName } = RAG_CONFIG.qdrant;

	try {
		const info = await qdrant.getCollection(collectionName);
		return {
			pointsCount: info.points_count ?? 0,
			status: info.status,
		};
	} catch {
		return {
			pointsCount: 0,
			status: "not_found",
		};
	}
}

/**
 * Generate a stable point ID within the selected collection format.
 */
function pointId(str: string): number | string {
	if (RAG_CONFIG.qdrant.hybrid) {
		// Use 122 bits of a UUID-shaped digest to avoid collisions between chunks.
		const hash = createHash("sha256").update(str).digest("hex");
		return `${hash.slice(0, 8)}-${hash.slice(8, 12)}-8${hash.slice(13, 16)}-a${hash.slice(17, 20)}-${hash.slice(20, 32)}`;
	}
	let hash = 0;
	for (let i = 0; i < str.length; i++) {
		const char = str.codePointAt(i) ?? 0;
		hash = (hash << 5) - hash + char;
		hash = hash & hash; // Convert to 32bit integer
	}
	return Math.abs(hash);
}
