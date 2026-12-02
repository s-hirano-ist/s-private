#!/usr/bin/env node
import {
	makeUnexportedStatus,
	makeUserId,
	type Status,
	type UserId,
} from "@s-hirano-ist/s-core/shared-kernel/entities/common-entity";
import { createPrismaClient } from "@s-hirano-ist/s-database";
import { readFile, writeFile } from "node:fs/promises";
import { runCli, cliNotifications } from "./lib/cli-observability.js";
import { prepareExportPath } from "./lib/export-path.js";

type Article = {
	categoryName: string;
	id: string;
	quote: string | null;
	title: string;
	url: string;
};

type Template = {
	body: BodyItem[];
	description: string;
	heading: string;
};

type BodyItem = {
	quote: string;
	title: string;
	url: string;
};

const OUTPUT_PATH = "json/article";

async function exportData(articles: Article[]) {
	for (const [key, items] of Map.groupBy(
		articles,
		(item) => item.categoryName,
	)) {
		const { file, exists } = await prepareExportPath(
			process.cwd(),
			`${OUTPUT_PATH}/${key}.json`,
		);
		console.log(`Key: ${key}`);
		const originalData: Template = exists
			? (JSON.parse(await readFile(file, "utf8")) as Template)
			: { heading: key, description: "FIXME", body: [] };
		originalData.body.push(
			...items.map(({ title, quote, url }) => ({
				title,
				quote: quote ?? "",
				url,
			})),
		);
		await writeFile(file, `${JSON.stringify(originalData, null, 2)}\n`);
	}
}

async function main() {
	const env = {
		DATABASE_URL: process.env.DATABASE_URL,
		USERNAME_TO_EXPORT: process.env.USERNAME_TO_EXPORT,
	} as const;

	if (Object.values(env).some((v) => !v)) {
		throw new Error("Required environment variables are not set.");
	}

	const prisma = createPrismaClient(env.DATABASE_URL ?? "");

	const notificationService = cliNotifications;

	const userId: UserId = makeUserId(env.USERNAME_TO_EXPORT ?? "");
	const UNEXPORTED: Status = makeUnexportedStatus();

	async function fetchArticles() {
		const rawArticles = await prisma.article.findMany({
			where: { userId, status: UNEXPORTED },
			select: {
				id: true,
				title: true,
				quote: true,
				url: true,
				Category: true,
			},
		});
		const articles: Article[] = rawArticles.map(
			(d: (typeof rawArticles)[number]) => ({
				id: d.id,
				title: d.title,
				url: d.url,
				quote: d.quote,
				// oxlint-disable-next-line typescript/no-unnecessary-condition -- Prisma row is an external runtime boundary; relation/name may differ from declared non-null type
				categoryName: d.Category?.name ?? "",
			}),
		);
		console.log(`📊 ${articles.length} 件のデータを取得しました。`);

		await exportData(articles);
		console.log("💾 データがJSONファイルに書き出されました。");
	}

	try {
		await fetchArticles();
		await notificationService.notifyInfo("fetch-articles completed", {
			caller: "fetch-articles",
		});
	} finally {
		await prisma.$disconnect();
	}
}

await runCli("fetch-articles", main);
