import {
	afterEach,
	beforeEach,
	describe,
	expect,
	test,
	vi,
} from "vite-plus/test";

const mockClient = {
	deleteCollection: vi.fn(),
	getCollections: vi.fn(),
	createCollection: vi.fn(),
	createPayloadIndex: vi.fn(),
	upsert: vi.fn(),
	retrieve: vi.fn(),
	query: vi.fn(),
	getCollection: vi.fn(),
};

vi.mock("@qdrant/js-client-rest", () => ({
	// must be a regular function (not arrow) for `new` to work
	QdrantClient: vi.fn().mockImplementation(function () {
		return mockClient;
	}),
}));

describe("qdrant-client", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		vi.resetModules();
		delete process.env.EMBEDDING_URL;
		vi.stubEnv("LOCAL_DEV_MODE", "false");
		vi.stubEnv("VERCEL", undefined);
		vi.stubEnv("QDRANT_SEARCH_PROFILE", undefined);
	});
	afterEach(() => {
		vi.unstubAllEnvs();
		vi.unstubAllGlobals();
	});

	async function loadModule() {
		return await import("./qdrant-client.js");
	}

	describe("getQdrantClient", () => {
		test("creates client with provided config", async () => {
			const { QdrantClient } = await import("@qdrant/js-client-rest");
			const { getQdrantClient } = await loadModule();

			const client = getQdrantClient({
				url: "http://localhost:6333",
				apiKey: "test-key",
			});

			expect(QdrantClient).toHaveBeenCalledWith({
				url: "http://localhost:6333",
				apiKey: "test-key",
			});
			expect(client).toBeDefined();
		});

		test("falls back to environment variables", async () => {
			process.env.QDRANT_URL = "http://env-url:6333";
			process.env.QDRANT_API_KEY = "env-key";
			const { QdrantClient } = await import("@qdrant/js-client-rest");
			const { getQdrantClient } = await loadModule();

			getQdrantClient();

			expect(QdrantClient).toHaveBeenCalledWith({
				url: "http://env-url:6333",
				apiKey: "env-key",
			});
			delete process.env.QDRANT_URL;
			delete process.env.QDRANT_API_KEY;
		});

		test("throws when no URL is available", async () => {
			delete process.env.QDRANT_URL;
			const { getQdrantClient } = await loadModule();

			expect(() => getQdrantClient()).toThrow(
				"QDRANT_URL environment variable is required",
			);
		});

		test("returns singleton on subsequent calls", async () => {
			const { QdrantClient } = await import("@qdrant/js-client-rest");
			const { getQdrantClient } = await loadModule();

			const first = getQdrantClient({ url: "http://localhost:6333" });
			const second = getQdrantClient();

			expect(first).toBe(second);
			expect(QdrantClient).toHaveBeenCalledTimes(1);
		});
	});

	describe("deleteCollection", () => {
		test("delegates to qdrant client", async () => {
			mockClient.deleteCollection.mockResolvedValue(true);
			const { deleteCollection, getQdrantClient } = await loadModule();
			getQdrantClient({ url: "http://localhost:6333" });

			await deleteCollection("test-collection");

			expect(mockClient.deleteCollection).toHaveBeenCalledWith(
				"test-collection",
			);
		});
	});

	describe("ensureCollection", () => {
		test("rejects hybrid ingestion into a populated legacy collection", async () => {
			vi.stubEnv("QDRANT_SEARCH_PROFILE", "hybrid");
			mockClient.getCollections.mockResolvedValue({
				collections: [{ name: "knowledge_v1" }],
			});
			mockClient.getCollection.mockResolvedValue({
				payload_schema: {},
				points_count: 20,
			});
			const { ensureCollection, getQdrantClient } = await loadModule();
			getQdrantClient({ url: "http://localhost:6333" });
			await expect(ensureCollection({ forIngest: true })).rejects.toThrow(
				"Search profile does not match",
			);
			expect(mockClient.createPayloadIndex).not.toHaveBeenCalled();
		});

		test("creates collection when it does not exist", async () => {
			mockClient.getCollections.mockResolvedValue({ collections: [] });
			mockClient.createCollection.mockResolvedValue(true);
			mockClient.createPayloadIndex.mockResolvedValue({});
			const { ensureCollection, getQdrantClient } = await loadModule();
			getQdrantClient({ url: "http://localhost:6333" });

			await ensureCollection();

			expect(mockClient.createCollection).toHaveBeenCalledOnce();
			expect(mockClient.createPayloadIndex).toHaveBeenCalledTimes(3);
		});

		test("skips creation when collection already exists", async () => {
			mockClient.getCollections.mockResolvedValue({
				collections: [{ name: "knowledge_v1" }],
			});
			mockClient.createPayloadIndex.mockResolvedValue({});
			const { ensureCollection, getQdrantClient } = await loadModule();
			getQdrantClient({ url: "http://localhost:6333" });

			await ensureCollection();

			expect(mockClient.createCollection).not.toHaveBeenCalled();
			expect(mockClient.createPayloadIndex).toHaveBeenCalledTimes(3);
		});

		test("creates payload indexes for type, top_heading, content_type", async () => {
			mockClient.getCollections.mockResolvedValue({
				collections: [{ name: "knowledge_v1" }],
			});
			mockClient.createPayloadIndex.mockResolvedValue({});
			const { ensureCollection, getQdrantClient } = await loadModule();
			getQdrantClient({ url: "http://localhost:6333" });

			await ensureCollection();

			expect(mockClient.createPayloadIndex).toHaveBeenNthCalledWith(
				1,
				expect.any(String),
				expect.objectContaining({
					field_name: "type",
					field_schema: "keyword",
				}),
			);
			expect(mockClient.createPayloadIndex).toHaveBeenNthCalledWith(
				2,
				expect.any(String),
				expect.objectContaining({
					field_name: "top_heading",
					field_schema: "keyword",
				}),
			);
			expect(mockClient.createPayloadIndex).toHaveBeenNthCalledWith(
				3,
				expect.any(String),
				expect.objectContaining({
					field_name: "content_type",
					field_schema: "keyword",
				}),
			);
		});
	});

	describe("upsertPoints", () => {
		test.each([
			{ local: "false", vercel: undefined, nodeEnv: "test" },
			{ local: "true", vercel: "1", nodeEnv: "test" },
			{ local: "true", vercel: undefined, nodeEnv: "production" },
		])(
			"upserts with Cloud Inference even with a stale TEI URL: %j",
			async ({ local, vercel, nodeEnv }) => {
				vi.stubEnv("LOCAL_DEV_MODE", local);
				vi.stubEnv("VERCEL", vercel);
				vi.stubEnv("NODE_ENV", nodeEnv);
				vi.stubEnv("EMBEDDING_URL", "https://obsolete-tei.example.com");
				const fetcher = vi.fn();
				vi.stubGlobal("fetch", fetcher);
				mockClient.upsert.mockResolvedValue({});
				const { upsertPoints, getQdrantClient } = await loadModule();
				getQdrantClient({ url: "http://localhost:6333" });

				await upsertPoints([
					{
						id: "chunk-1",
						text: "hello",
						payload: {
							type: "markdown_note",
							content_type: "notes",
							top_heading: "Test",
							doc_id: "doc1",
							chunk_id: "chunk-1",
							title: "Test",
							heading_path: [],
							text: "hello",
							content_hash: "abc",
						},
					},
				]);

				expect(mockClient.upsert).toHaveBeenCalledOnce();
				const call = mockClient.upsert.mock.calls[0];
				expect(call[0]).toBe("knowledge_v1");
				const point = call[1].points[0];
				expect(typeof point.id).toBe("number");
				expect(point.id).toBeGreaterThanOrEqual(0);
				expect(point.vector).toEqual({
					text: "hello",
					model: "intfloat/multilingual-e5-small",
				});
				expect(fetcher).not.toHaveBeenCalled();
			},
		);

		test("uses local TEI vectors when EMBEDDING_URL is configured", async () => {
			vi.stubEnv("LOCAL_DEV_MODE", "true");
			process.env.EMBEDDING_URL = "http://localhost:3001";
			mockClient.upsert.mockResolvedValue({});
			vi.stubGlobal(
				"fetch",
				vi
					.fn()
					.mockResolvedValue(
						new Response(JSON.stringify([[0.1, 0.2, 0.3]]), { status: 200 }),
					),
			);
			const { upsertPoints, getQdrantClient } = await loadModule();
			getQdrantClient({ url: "http://localhost:6333" });

			await upsertPoints([
				{
					id: "chunk-1",
					text: "hello",
					payload: {
						type: "markdown_note",
						content_type: "notes",
						top_heading: "Test",
						doc_id: "doc1",
						chunk_id: "chunk-1",
						title: "Test",
						heading_path: [],
						text: "hello",
						content_hash: "abc",
					},
				},
			]);

			expect(fetch).toHaveBeenCalledWith(
				"http://localhost:3001/embed",
				expect.objectContaining({ method: "POST" }),
			);
			expect(mockClient.upsert.mock.calls[0][1].points[0].vector).toEqual([
				0.1, 0.2, 0.3,
			]);
			vi.unstubAllGlobals();
		});
	});

	describe("getExistingHashes", () => {
		test("builds hash map from retrieved points", async () => {
			mockClient.retrieve.mockResolvedValue([
				{
					payload: { chunk_id: "c1", content_hash: "hash-a" },
				},
				{
					payload: { chunk_id: "c2", content_hash: "hash-b" },
				},
			]);
			const { getExistingHashes, getQdrantClient } = await loadModule();
			getQdrantClient({ url: "http://localhost:6333" });

			const result = await getExistingHashes(["c1", "c2"]);

			expect(result.get("c1")).toBe("hash-a");
			expect(result.get("c2")).toBe("hash-b");
		});

		test("returns empty map for empty input", async () => {
			const { getExistingHashes, getQdrantClient } = await loadModule();
			getQdrantClient({ url: "http://localhost:6333" });

			const result = await getExistingHashes([]);

			expect(result.size).toBe(0);
			expect(mockClient.retrieve).not.toHaveBeenCalled();
		});

		test("returns empty map on error", async () => {
			mockClient.retrieve.mockRejectedValue(new Error("connection error"));
			const { getExistingHashes, getQdrantClient } = await loadModule();
			getQdrantClient({ url: "http://localhost:6333" });

			const result = await getExistingHashes(["c1"]);

			expect(result.size).toBe(0);
		});
	});

	describe("search", () => {
		const mockQueryResult = {
			points: [
				{
					score: 0.95,
					payload: {
						text: "hello world",
						title: "Test Doc",
						url: "https://example.com",
						heading_path: ["H1"],
						type: "markdown_note",
						content_type: "notes",
						doc_id: "doc1",
					},
				},
			],
		};

		test("fuses lexical and E5 candidates with filters and gives each document one slot", async () => {
			vi.stubEnv("QDRANT_SEARCH_PROFILE", "hybrid");
			const document = mockQueryResult.points[0];
			mockClient.query.mockResolvedValue({
				points: [
					document,
					{
						...document,
						payload: { ...document.payload, text: "Another passage" },
					},
					{
						...document,
						payload: {
							...document.payload,
							doc_id: "second",
							heading_path: ["Another note"],
						},
					},
				],
			});
			const { search, getQdrantClient } = await loadModule();
			getQdrantClient({ url: "http://localhost:6333" });
			const results = await search("ＣＳＳ", {
				topK: 2,
				filter: { content_type: "notes" },
			});
			const filter = {
				must: [{ key: "content_type", match: { value: "notes" } }],
			};
			expect(mockClient.query).toHaveBeenCalledWith(
				expect.any(String),
				expect.objectContaining({
					prefetch: [
						{
							query: {
								text: "query: CSS",
								model: "intfloat/multilingual-e5-small",
							},
							filter,
							limit: 100,
						},
						{
							query: { text: "CSS" },
							using: "search_text",
							filter,
							limit: 100,
						},
					],
					query: { fusion: "rrf" },
				}),
			);
			expect(results.map((result) => result.doc_id)).toEqual([
				"doc1",
				"second",
			]);
		});

		test("returns mapped search results", async () => {
			mockClient.query.mockResolvedValue(mockQueryResult);
			const { search, getQdrantClient } = await loadModule();
			getQdrantClient({ url: "http://localhost:6333" });

			const results = await search("hello world");

			expect(results).toEqual([
				{
					score: 0.95,
					text: "hello world",
					title: "Test Doc",
					url: "https://example.com",
					heading_path: ["H1"],
					type: "markdown_note",
					content_type: "notes",
					doc_id: "doc1",
				},
			]);
		});

		test.each([
			{ local: "false", vercel: undefined, nodeEnv: "test" },
			{ local: "true", vercel: "1", nodeEnv: "test" },
			{ local: "true", vercel: undefined, nodeEnv: "production" },
		])(
			"queries with Cloud Inference even with a stale TEI URL: %j",
			async ({ local, vercel, nodeEnv }) => {
				vi.stubEnv("LOCAL_DEV_MODE", local);
				vi.stubEnv("VERCEL", vercel);
				vi.stubEnv("NODE_ENV", nodeEnv);
				vi.stubEnv("EMBEDDING_URL", "https://obsolete-tei.example.com");
				const fetcher = vi.fn();
				vi.stubGlobal("fetch", fetcher);
				mockClient.query.mockResolvedValue({ points: [] });
				const { search, getQdrantClient } = await loadModule();
				getQdrantClient({ url: "http://localhost:6333" });

				await search("test query");

				expect(mockClient.query).toHaveBeenCalledWith(
					expect.any(String),
					expect.objectContaining({
						query: {
							text: "test query",
							model: "intfloat/multilingual-e5-small",
						},
					}),
				);
				expect(fetcher).not.toHaveBeenCalled();
			},
		);

		test("queries with a local TEI vector when configured", async () => {
			vi.stubEnv("LOCAL_DEV_MODE", "true");
			process.env.EMBEDDING_URL = "http://localhost:3001";
			mockClient.query.mockResolvedValue({ points: [] });
			vi.stubGlobal(
				"fetch",
				vi
					.fn()
					.mockResolvedValue(
						new Response(JSON.stringify([[0.4, 0.5]]), { status: 200 }),
					),
			);
			const { search, getQdrantClient } = await loadModule();
			getQdrantClient({ url: "http://localhost:6333" });

			await search("local query");

			expect(mockClient.query).toHaveBeenCalledWith(
				expect.any(String),
				expect.objectContaining({ query: [0.4, 0.5] }),
			);
			vi.unstubAllGlobals();
		});

		test("builds filter with type condition", async () => {
			mockClient.query.mockResolvedValue({ points: [] });
			const { search, getQdrantClient } = await loadModule();
			getQdrantClient({ url: "http://localhost:6333" });

			await search("test", { filter: { type: "markdown_note" } });

			expect(mockClient.query).toHaveBeenCalledWith(
				expect.any(String),
				expect.objectContaining({
					filter: {
						must: [{ key: "type", match: { value: "markdown_note" } }],
					},
				}),
			);
		});

		test("builds filter with top_heading condition", async () => {
			mockClient.query.mockResolvedValue({ points: [] });
			const { search, getQdrantClient } = await loadModule();
			getQdrantClient({ url: "http://localhost:6333" });

			await search("test", { filter: { top_heading: "Introduction" } });

			expect(mockClient.query).toHaveBeenCalledWith(
				expect.any(String),
				expect.objectContaining({
					filter: {
						must: [{ key: "top_heading", match: { value: "Introduction" } }],
					},
				}),
			);
		});

		test("builds filter with single content_type", async () => {
			mockClient.query.mockResolvedValue({ points: [] });
			const { search, getQdrantClient } = await loadModule();
			getQdrantClient({ url: "http://localhost:6333" });

			await search("test", { filter: { content_type: "articles" } });

			expect(mockClient.query).toHaveBeenCalledWith(
				expect.any(String),
				expect.objectContaining({
					filter: {
						must: [{ key: "content_type", match: { value: "articles" } }],
					},
				}),
			);
		});

		test("builds filter with content_type array", async () => {
			mockClient.query.mockResolvedValue({ points: [] });
			const { search, getQdrantClient } = await loadModule();
			getQdrantClient({ url: "http://localhost:6333" });

			await search("test", {
				filter: { content_type: ["articles", "books"] },
			});

			expect(mockClient.query).toHaveBeenCalledWith(
				expect.any(String),
				expect.objectContaining({
					filter: {
						must: [
							{ key: "content_type", match: { any: ["articles", "books"] } },
						],
					},
				}),
			);
		});

		test("passes no filter when none specified", async () => {
			mockClient.query.mockResolvedValue({ points: [] });
			const { search, getQdrantClient } = await loadModule();
			getQdrantClient({ url: "http://localhost:6333" });

			await search("test", { topK: 5 });

			const call = mockClient.query.mock.calls[0];
			expect(call[1].filter).toBeUndefined();
			expect(call[1].limit).toBe(5);
		});
	});

	describe("getCollectionStats", () => {
		test("returns collection stats", async () => {
			mockClient.getCollection.mockResolvedValue({
				points_count: 42,
				status: "green",
			});
			const { getCollectionStats, getQdrantClient } = await loadModule();
			getQdrantClient({ url: "http://localhost:6333" });

			const stats = await getCollectionStats();

			expect(stats).toEqual({ pointsCount: 42, status: "green" });
		});

		test("returns fallback on error", async () => {
			mockClient.getCollection.mockRejectedValue(
				new Error("collection not found"),
			);
			const { getCollectionStats, getQdrantClient } = await loadModule();
			getQdrantClient({ url: "http://localhost:6333" });

			const stats = await getCollectionStats();

			expect(stats).toEqual({ pointsCount: 0, status: "not_found" });
		});
	});
});
