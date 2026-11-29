import type { ParsedEntry } from "@s-hirano-ist/s-core/rss/types";
import { EntityDecoder } from "@nodable/entities";
import { XMLParser } from "fast-xml-parser";
import { SyntaxValidator } from "fast-xml-validator";
export function parseXml(xml: string): unknown {
	try {
		// Inspect tokens without deleting text: removing comments can join adjacent
		// fragments into a declaration that was not present in the original XML.
		for (const token of xml.matchAll(
			/<!\[CDATA\[[\s\S]*?\]\]>|<!--[\s\S]*?-->|<!DOCTYPE|<!ENTITY/giu,
		)) {
			if (/^<!DOCTYPE|^<!ENTITY/iu.test(token[0]))
				throw new Error("Unsafe declaration");
		}
		SyntaxValidator.validate(xml);
	} catch {
		throw new Error("Invalid XML");
	}
	return new XMLParser({
		ignoreAttributes: false,
		attributeNamePrefix: "@",
		parseTagValue: false,
		processEntities: true,
		entityDecoder: new EntityDecoder({
			numericAllowed: true,
			limit: { maxExpandedLength: 100000, applyLimitsTo: "all" },
		}),
	}).parse(xml) as unknown;
}
export function record(value: unknown): Record<string, unknown> {
	return typeof value === "object" && value !== null && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}
export function array(value: unknown): unknown[] {
	if (value === undefined) return [];
	return Array.isArray(value) ? value : [value];
}
export function text(value: unknown): string {
	if (typeof value === "string") return value;
	if (typeof value === "number") return String(value);
	const content = record(value)["#text"];
	return typeof content === "string" ? content : "";
}
export function httpUrl(value: string, base?: string): string {
	const url = new URL(value, base);
	if (
		!["https:", "http:"].includes(url.protocol) ||
		url.username ||
		url.password ||
		url.href.length > 2048
	)
		throw new Error("Invalid URL");
	url.hash = "";
	return url.href;
}
export function isoDate(value: unknown): string | null {
	const date = new Date(typeof value === "number" ? value * 1000 : text(value));
	return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function escapeBareFeedAmpersands(xml: string): string {
	// Consume markup whole, including quoted attributes. Leave the rest of the
	// document to strict validation if we encounter unrecognized markup.
	const markupOrBareAmpersand =
		/<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<\?[\s\S]*?\?>|<(?![!?])(?:[^<>"']|"[^"]*"|'[^']*')*>|<[\s\S]*|(?<=[\t\n\r ])&(?=[\t\n\r ])/gu;
	return xml.replaceAll(markupOrBareAmpersand, (token) =>
		token === "&" ? "&amp;" : token,
	);
}

export function parseFeed(
	xml: string,
	base: string,
): { entries: ParsedEntry[]; title: string } {
	const root = record(parseXml(escapeBareFeedAmpersands(xml)));
	const rdf = rss1Channel(root);
	const channel = rdf ?? record(record(root.rss).channel);
	const atom = record(root.feed);
	if (!root.rss && !root.feed && !rdf)
		throw new Error("Expected RSS 1.0, RSS 2.0 or Atom");
	const entries: ParsedEntry[] = [];
	for (const value of array(root.feed ? atom.entry : channel.item)) {
		const item = record(value);
		const link = root.feed
			? array(item.link)
					.map((linkValue) => record(linkValue))
					.find(
						(candidate) =>
							!candidate["@rel"] || candidate["@rel"] === "alternate",
					)?.["@href"]
			: item.link;
		// Skip items without a usable web URL; never create a link to javascript:.
		try {
			const url = httpUrl(text(link), base);
			const identity = text(item.id ?? item.guid) || url;
			if (identity.length > 8192) continue;
			entries.push({
				identity,
				url,
				title: (text(item.title) || url).slice(0, 512),
				...imageMetadata(item, url),
				publishedAt: isoDate(item.published ?? item.pubDate ?? item.updated),
			});
		} catch {
			/* Non-web items are not actionable in this reader. */
		}
	}
	if (entries.length > 10000) throw new Error("Too many entries");
	return { title: text(atom.title ?? channel.title).slice(0, 512), entries };
}

const RDF_NAMESPACE = "http://www.w3.org/1999/02/22-rdf-syntax-ns#";
const RSS1_NAMESPACE = "http://purl.org/rss/1.0/";
const DC_NAMESPACE = "http://purl.org/dc/elements/1.1/";

function xmlNameMatches(
	name: string,
	scope: Record<string, unknown>,
	namespace: string,
	localName: string,
	attribute = false,
): boolean {
	if (name.startsWith("@") !== attribute) return false;
	const qualified = attribute ? name.slice(1) : name;
	const parts = qualified.split(":");
	const local = parts.at(-1);
	const prefix = parts.length > 1 ? parts[0] : "";
	if (local !== localName) return false;
	if (prefix) return scope[`@xmlns:${prefix}`] === namespace;
	const declared = attribute ? "" : scope["@xmlns"];
	return declared === namespace;
}
function xmlValue(
	element: Record<string, unknown>,
	inherited: Record<string, unknown>,
	namespace: string,
	localName: string,
	attribute = false,
): unknown {
	const scope = { ...inherited, ...element };
	const matches = Object.entries(element).flatMap(([name, value]) =>
		array(value).filter((child) =>
			xmlNameMatches(
				name,
				{ ...scope, ...record(child) },
				namespace,
				localName,
				attribute,
			),
		),
	);
	if (matches.length > 1) return matches;
	return matches[0];
}
/** Normalize RSS 1.0's sibling items into the same metadata shape as RSS 2.0. */
function rss1Channel(
	root: Record<string, unknown>,
): Record<string, unknown> | undefined {
	const graph = Object.entries(root).find(([name, value]) =>
		xmlNameMatches(name, record(value), RDF_NAMESPACE, "RDF"),
	)?.[1];
	if (!graph) return undefined;
	const rdf = record(graph);
	const channel = xmlValue(rdf, {}, RSS1_NAMESPACE, "channel");
	if (channel === undefined) return undefined;
	return {
		title: xmlValue(record(channel), rdf, RSS1_NAMESPACE, "title"),
		item: array(xmlValue(rdf, {}, RSS1_NAMESPACE, "item")).map((value) => {
			const item = record(value);
			return Object.assign({}, item, {
				title: xmlValue(item, rdf, RSS1_NAMESPACE, "title"),
				link: xmlValue(item, rdf, RSS1_NAMESPACE, "link"),
				guid: xmlValue(item, rdf, RDF_NAMESPACE, "about", true),
				pubDate: xmlValue(item, rdf, DC_NAMESPACE, "date"),
			});
		}),
	};
}

/** Extract a thumbnail URL without retaining or rendering publisher HTML. */
export function imageMetadata(
	item: Record<string, unknown>,
	base: string,
): { imageUrl?: string } {
	const media = [
		item["media:thumbnail"],
		item["media:content"],
		record(item["media:group"])["media:thumbnail"],
		record(item["media:group"])["media:content"],
	]
		.flatMap((value) => array(value))
		.map((value) => record(value));
	const enclosures = [...array(item.enclosure), ...array(item.link)]
		.map((value) => record(value))
		.filter(
			(value) =>
				text(value["@type"]).startsWith("image/") &&
				(!value["@rel"] || value["@rel"] === "enclosure"),
		);
	const html = [
		item["content:encoded"],
		item.description,
		item.content,
		item.summary,
	]
		.map((value) => text(value) || text(record(value).content))
		.join(" ");
	const candidates = [
		...media
			.filter(
				(value) =>
					(!value["@medium"] || value["@medium"] === "image") &&
					(!value["@type"] || text(value["@type"]).startsWith("image/")),
			)
			.map((value) => text(value["@url"])),
		...enclosures.map((value) => text(value["@url"] ?? value["@href"])),
		...Array.from(
			html.matchAll(/<img\b[^>]*?\ssrc\s*=\s*["']([^"']+)["']/giu),
			(match) => match[1].replaceAll("&amp;", "&"),
		),
	];
	for (const candidate of candidates) {
		try {
			if (!candidate) continue;
			const imageUrl = httpUrl(candidate, base);
			const url = new URL(imageUrl);
			if (
				url.protocol !== "https:" ||
				url.port ||
				/\.svg$/iu.test(url.pathname)
			)
				continue;
			return { imageUrl };
		} catch {
			/* Invalid images must not discard otherwise usable articles. */
		}
	}
	return {};
}
