// RAG Configuration

function requireEnv(name: string): string {
	const value = process.env[name];
	if (!value) throw new Error(`${name} environment variable is required`);
	return value;
}

function envWithDefault(name: string, defaultValue: string): string {
	return process.env[name] || defaultValue;
}

const profile = envWithDefault("QDRANT_SEARCH_PROFILE", "legacy");
if (profile !== "legacy" && profile !== "hybrid") {
	throw new Error("QDRANT_SEARCH_PROFILE must be legacy or hybrid");
}

export const RAG_CONFIG = {
	qdrant: {
		collectionName: requireEnv("QDRANT_COLLECTION_NAME"),
		hybrid: profile === "hybrid",
		vectorSize: Number(envWithDefault("EMBEDDING_VECTOR_SIZE", "384")),
		distance: "Cosine" as const,
	},
	embedding: {
		// Deployed services and ingestion jobs always use Qdrant Cloud Inference.
		// Keep TEI only for explicitly enabled, non-production local development.
		url:
			process.env.LOCAL_DEV_MODE === "true" &&
			process.env.VERCEL !== "1" &&
			process.env.NODE_ENV !== "production"
				? process.env.EMBEDDING_URL
				: undefined,
		model: envWithDefault("EMBEDDING_MODEL", "intfloat/multilingual-e5-small"),
	},
	chunking: { maxChunkLength: 2000, headingLevels: [2, 3] },
} as const;

// Content type for distinguishing articles, books, and notes
export type ContentType = "articles" | "books" | "notes";

// Payload type for Qdrant
export type QdrantPayload = {
	chunk_id: string;
	content_hash: string;
	content_type: ContentType;
	doc_id: string;
	heading_path: string[];
	search_context?: string[];
	text: string;
	title: string;
	top_heading: string;
	type: "markdown_note" | "bookmark_json";
	url?: string;
};

export function searchDocumentKey(
	hit: Pick<
		QdrantPayload,
		"content_type" | "doc_id" | "heading_path" | "title" | "url"
	>,
): string {
	if (hit.content_type === "articles") return hit.url ?? "";
	if (hit.content_type === "books")
		return /(?:^|[:/])book\/([^/]+)\.md$/u.exec(hit.doc_id)?.[1] ?? "";
	return hit.heading_path[0] ?? hit.title;
}

// Search result type
export type SearchResult = {
	content_type: ContentType;
	doc_id: string;
	heading_path: string[];
	score: number;
	text: string;
	title: string;
	type: "markdown_note" | "bookmark_json";
	url?: string;
};
