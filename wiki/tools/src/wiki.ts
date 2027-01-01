import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, dirname, join, relative, resolve } from "node:path";

import type { RootContent, TableCell } from "mdast";
import { toString } from "mdast-util-to-string";

import type { Document } from "./markdown.ts";
import { isExternal, parseDocument, splitUrl } from "./markdown.ts";

export const Kind = {
	record: "record",
	description: "description",
	source: "source",
} as const;

export type Kind = (typeof Kind)[keyof typeof Kind];

const KINDS = new Set<string>(Object.values(Kind));

export const isKind = (string: string): string is Kind => KINDS.has(string);

export interface PageType {
	name: string;
	kind: Kind;
	sections: string[];
}

/** A relation a connection can use. */
export interface Relation {
	name: string;
	/** The pairs of page types it can join, each from the page it's on to the linked page. */
	joins: [from: string, to: string][];
	/** True when a connection can rest on our reading, rather than a cited source. */
	ourReading: boolean;
}

export interface Page extends Document {
	/** File name, such as `index-git.md`. */
	file: string;
	path: string;
	/** Path relative to the repository root, for messages. */
	displayPath: string;
	/** The type named in the file name, or undefined when the name doesn't follow the convention. */
	typeName: string | undefined;
	type: PageType | undefined;
	text: string;
}

export interface Wiki {
	repoRoot: string;
	wikiDir: string;
	pagesDir: string;
	mediaDir: string;
	conventionsPath: string;
	conventions: Document;
	types: Map<string, PageType>;
	/** Problems found while reading the page-type table. */
	typeErrors: string[];
	/** The relations a `## Connections` section may use, by name, from the conventions. */
	relations: Map<string, Relation>;
	/** Problems found while reading the relations table. */
	relationErrors: string[];
	pages: Map<string, Page>;
	/** Entries in the pages folder that aren't Markdown files. */
	strayEntries: string[];
	mediaFiles: string[];
}

export const ROOT_INDEX = "index.md";
export const PAGE_NAME = /^([a-z]+)-[a-z0-9]+(?:-[a-z0-9]+)*\.md$/;

export function loadWiki(wikiDir: string, repoRoot: string): Wiki {
	const pagesDir = join(wikiDir, "pages");
	const mediaDir = join(wikiDir, "media");
	const conventionsPath = join(wikiDir, "CLAUDE.md");
	const conventions = parseDocument(readFileSync(conventionsPath, "utf8"));
	const { types, errors } = readTypes(conventions);
	const { relations, errors: relationErrors } = readRelations(conventions);

	const pages = new Map<string, Page>();
	const strayEntries: string[] = [];
	for (const file of visibleEntries(pagesDir)) {
		const path = join(pagesDir, file);
		if (!file.endsWith(".md") || !statSync(path).isFile()) {
			strayEntries.push(file);
			continue;
		}
		const text = readFileSync(path, "utf8");
		const typeName = file === ROOT_INDEX ? "index" : PAGE_NAME.exec(file)?.[1];
		pages.set(file, {
			...parseDocument(text),
			file,
			path,
			displayPath: relative(repoRoot, path),
			typeName,
			type: typeName === undefined ? undefined : types.get(typeName),
			text,
		});
	}

	const mediaFiles = existsSync(mediaDir) ? visibleEntries(mediaDir) : [];

	return {
		repoRoot,
		wikiDir,
		pagesDir,
		mediaDir,
		conventionsPath,
		conventions,
		types,
		typeErrors: errors,
		relations,
		relationErrors,
		pages,
		strayEntries,
		mediaFiles,
	};
}

/** Lists a folder's entries, skipping hidden ones such as editor settings. */
function visibleEntries(directory: string): string[] {
	return readdirSync(directory)
		.filter((entry) => !entry.startsWith("."))
		.toSorted();
}

/** Reads the first table under the `## Page types` heading of the conventions. */
function readTypes(conventions: Document): { types: Map<string, PageType>; errors: string[] } {
	const types = new Map<string, PageType>();
	const errors: string[] = [];
	const children = conventions.tree.children;
	const start = children.findIndex(
		(node) => node.type === "heading" && node.depth === 2 && toString(node) === "Page types",
	);
	let table: RootContent | undefined;
	if (start !== -1) {
		for (let i = start + 1; i < children.length; i++) {
			const node = children[i]!;
			if (node.type === "heading" && node.depth <= 2) break;
			if (node.type === "table") {
				table = node;
				break;
			}
		}
	}
	if (table?.type !== "table") {
		errors.push('no table under the "## Page types" heading');
		return { types, errors };
	}

	for (const row of table.children.slice(1)) {
		const [typeCell, kindCell, , sectionsCell] = row.children;
		const name = typeCell === undefined ? "" : toString(typeCell).trim();
		const kind = kindCell === undefined ? "" : toString(kindCell).trim();
		const line = row.position?.start.line ?? 0;
		if (!/^[a-z]+$/.test(name)) {
			errors.push(`line ${line}: type "${name}" must be a single lowercase word`);
		} else if (isKind(kind)) {
			types.set(name, { name, kind, sections: inlineCodes(sectionsCell) });
		} else {
			errors.push(
				`line ${line}: type "${name}" has kind "${kind}"; use one of ${Object.values(Kind).join(", ")}`,
			);
		}
	}
	return { types, errors };
}

/** The first table under a `##` heading of the conventions, or undefined when there's none. */
function tableUnder(conventions: Document, heading: string): RootContent | undefined {
	const children = conventions.tree.children;
	const start = children.findIndex(
		(node) => node.type === "heading" && node.depth === 2 && toString(node) === heading,
	);
	if (start === -1) return undefined;
	for (let i = start + 1; i < children.length; i++) {
		const node = children[i]!;
		if (node.type === "heading" && node.depth <= 2) return undefined;
		if (node.type === "table") return node;
	}
	return undefined;
}

/**
 * Reads the relations from the table under the `## Connections` heading: the name, the pairs of
 * page types it joins, such as `concept → problem`, and whether it can rest on our reading.
 */
function readRelations(conventions: Document): {
	relations: Map<string, Relation>;
	errors: string[];
} {
	const relations = new Map<string, Relation>();
	const errors: string[] = [];
	const table = tableUnder(conventions, "Connections");
	if (table?.type !== "table") return { relations, errors };
	for (const row of table.children.slice(1)) {
		const [nameCell, joinsCell, readingCell] = row.children;
		const name = nameCell === undefined ? "" : toString(nameCell).trim();
		const reading = readingCell === undefined ? "" : toString(readingCell).trim();
		const line = row.position?.start.line ?? 0;
		const joins: [string, string][] = [];
		let badPair = false;
		for (const code of inlineCodes(joinsCell)) {
			const match = /^([a-z]+) → ([a-z]+)$/.exec(code);
			if (match === null) badPair = true;
			else joins.push([match[1]!, match[2]!]);
		}
		if (!/^[A-Z][a-z]*(?: [a-z]+)*$/.test(name)) {
			errors.push(
				`line ${line}: relation "${name}" must be words in sentence case, such as "Builds on"`,
			);
		} else if (relations.has(name)) {
			errors.push(`line ${line}: relation "${name}" is listed twice`);
		} else if (badPair || joins.length === 0) {
			errors.push(
				`line ${line}: relation "${name}" needs the pairs of page types it joins, in code, such as \`concept → problem\``,
			);
		} else if (reading !== "Allowed" && reading !== "No") {
			errors.push(`line ${line}: relation "${name}" says "Allowed" or "No" for our reading`);
		} else {
			relations.set(name, { name, joins, ourReading: reading === "Allowed" });
		}
	}
	return { relations, errors };
}

function inlineCodes(cell: TableCell | undefined): string[] {
	return cell?.children.flatMap((node) => (node.type === "inlineCode" ? [node.value] : [])) ?? [];
}

/** Resolves a link in a file to the name of the wiki page it points to, or undefined when it points elsewhere. */
export function linkedPage(wiki: Wiki, fromPath: string, url: string): string | undefined {
	if (isExternal(url)) return undefined;
	const { path } = splitUrl(url);
	if (path === "" || path.startsWith("/")) return undefined;
	const target = resolve(dirname(fromPath), path);
	if (dirname(target) !== wiki.pagesDir) return undefined;
	const file = basename(target);
	return wiki.pages.has(file) ? file : undefined;
}
