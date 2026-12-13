export function rawArticleFilename(url: string): string {
	return `${encodeURIComponent(url.replace(/^https?:\/\//u, ""))}.md`;
}

export function rawArticleBody(
	url: string,
	markdown: string,
): string | undefined {
	const text = markdown.replaceAll("\r\n", "\n");
	if (!text.slice(0, text.indexOf("\n")).endsWith(`](${url})`))
		return undefined;
	const marker = "\n## Content\n";
	const start = text.indexOf(marker);
	const body = start < 0 ? "" : text.slice(start + marker.length).trim();
	if (!body)
		throw new Error(`No article content in ${rawArticleFilename(url)}`);
	return body;
}
