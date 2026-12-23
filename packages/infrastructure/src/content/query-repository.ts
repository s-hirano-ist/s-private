import type { MobileDomain } from "@s-hirano-ist/s-application/content/models";
import type {
	ContentFilter,
	ContentPageQuery,
	ContentQueryRepository,
} from "@s-hirano-ist/s-application/content/queries";
import type { DatabaseClient } from "@s-hirano-ist/s-infrastructure/database";
import { parseReadModel } from "@s-hirano-ist/s-infrastructure/mobile/read-model-decoder";

function contentWhere(owner: string, { status }: ContentFilter) {
	return { userId: owner, ...(status ? { status } : {}) };
}

export function createContentQueryRepository(
	database: DatabaseClient,
): ContentQueryRepository {
	function count(domain: MobileDomain, where: ReturnType<typeof contentWhere>) {
		switch (domain) {
			case "articles":
				return database.article.count({ where });
			case "notes":
				return database.note.count({ where });
			case "images":
				return database.image.count({ where });
			case "books":
				return database.book.count({ where });
		}
		throw new Error("Unsupported content domain");
	}
	async function rows(
		domain: MobileDomain,
		where: ReturnType<typeof contentWhere>,
		{ limit, offset }: ContentPageQuery,
	) {
		const args = {
			where,
			orderBy: { createdAt: "desc" as const },
			skip: offset,
			take: limit,
		};
		switch (domain) {
			case "articles": {
				const articles = await database.article.findMany({
					...args,
					include: { Category: { select: { name: true } } },
				});
				return articles.map(({ Category, ...article }) =>
					Object.assign(article, { categoryName: Category.name }),
				);
			}
			case "notes":
				return database.note.findMany(args);
			case "images":
				return database.image.findMany(args);
			case "books":
				return database.book.findMany(args);
		}
		throw new Error("Unsupported content domain");
	}
	return {
		async page(domain, owner, query) {
			const where = contentWhere(owner, query);
			const [records, totalCount] = await Promise.all([
				rows(domain, where, query),
				count(domain, where),
			]);
			return {
				data: records.map((record) => parseReadModel(domain, record)),
				totalCount,
			};
		},
		count(domain, owner, filter) {
			return count(domain, contentWhere(owner, filter));
		},
		async resolve(owner, candidates) {
			const keys = (type: string) =>
				candidates.filter((c) => c.type === type).map((c) => c.key);
			const [articles, notes, books] = await Promise.all([
				database.article.findMany({
					where: { userId: owner, url: { in: keys("articles") } },
					include: { Category: { select: { id: true, name: true } } },
				}),
				database.note.findMany({
					where: { userId: owner, title: { in: keys("notes") } },
				}),
				database.book.findMany({
					where: { userId: owner, isbn: { in: keys("books") } },
				}),
			]);
			return [
				...articles.map((record) => ({
					key: record.url,
					hit: {
						id: record.id,
						type: "articles" as const,
						title: record.title,
						snippet: (record.quote ?? record.ogDescription ?? "").slice(0, 150),
						url: record.url,
						category: record.Category,
					},
				})),
				...notes.map((record) => ({
					key: record.title,
					hit: {
						id: record.id,
						type: "notes" as const,
						title: record.title,
						snippet: record.markdown.slice(0, 150),
					},
				})),
				...books.map((record) => ({
					key: record.isbn,
					hit: {
						id: record.id,
						type: "books" as const,
						title: record.title,
						snippet: (record.markdown ?? record.googleDescription ?? "").slice(
							0,
							150,
						),
						isbn: record.isbn,
						rating: record.rating,
						tags: record.tags,
					},
				})),
			];
		},
	};
}
