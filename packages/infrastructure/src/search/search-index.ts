import type { SearchIndex } from "@s-hirano-ist/s-application/content/queries";
import type { createVectorSearch } from "@s-hirano-ist/s-infrastructure/search/vector-search";
import { RAG_CONFIG, searchDocumentKey } from "@s-hirano-ist/s-search/config";

export function createSearchIndex(
	searchVectors: ReturnType<typeof createVectorSearch>,
): SearchIndex {
	return {
		async search(query, limit) {
			const { results } = await searchVectors(query, {
				topK: RAG_CONFIG.qdrant.hybrid ? limit * 3 : limit,
			});
			return results
				.map((hit) => ({ type: hit.content_type, key: searchDocumentKey(hit) }))
				.filter(({ key }) => key);
		},
	};
}
