import { it, assert } from "vite-plus/test";

import { backlinks } from "../src/backlinks.ts";
import { Fixture, page, validFiles } from "./fixture.ts";

it("lists the pages that link to a page, with their sections", () => {
	using fixture = new Fixture({
		...validFiles(),
		"wiki/pages/concept-beta.md": page(
			"Beta",
			"Beta",
			"Builds on [Alpha](concept-alpha.md#details).\n\n## See also\n\n- [Alpha](./concept-alpha.md)\n\n`[code](concept-alpha.md)`\n",
		),
	});
	assert.deepEqual(backlinks(fixture.wiki(), "concept-alpha.md"), [
		{ from: "concept-beta.md", line: 9, section: undefined, footnote: false },
		{ from: "concept-beta.md", line: 13, section: "See also", footnote: false },
		{ from: "index-topics.md", line: 11, section: "Pages", footnote: false },
	]);
});

it("marks a link inside a footnote", () => {
	using fixture = new Fixture({
		...validFiles(),
		"wiki/pages/concept-beta.md": page(
			"Beta",
			"Beta",
			"A claim.[^1]\n\n## See also\n\n- [Root](index.md)\n\n[^1]: [Alpha](concept-alpha.md)\n",
		),
	});
	assert.deepEqual(
		backlinks(fixture.wiki(), "concept-alpha.md").filter(({ from }) => from === "concept-beta.md"),
		[{ from: "concept-beta.md", line: 15, section: "See also", footnote: true }],
	);
});

it("gives the relation of a connection, but not of a link in its footnote", () => {
	using fixture = new Fixture({
		...validFiles(),
		"wiki/pages/concept-beta.md": page(
			"Beta",
			"Beta",
			"## Connections\n\n- **Builds on** [Alpha](concept-alpha.md): it starts there.[^1]\n\n[^1]: [Alpha](concept-alpha.md)\n",
		),
	});
	assert.deepEqual(
		backlinks(fixture.wiki(), "concept-alpha.md").filter(({ from }) => from === "concept-beta.md"),
		[
			{
				from: "concept-beta.md",
				line: 11,
				section: "Connections",
				footnote: false,
				relation: "Builds on",
			},
			{ from: "concept-beta.md", line: 13, section: "Connections", footnote: true },
		],
	);
});

it("gives a relation only to the link a connection starts with", () => {
	using fixture = new Fixture({
		...validFiles(),
		"wiki/pages/concept-beta.md": page(
			"Beta",
			"Beta",
			[
				"## Connections",
				"",
				"- **Builds on** [Root](index.md): Our reading: as [Alpha](concept-alpha.md) shows.",
				"  - **Builds on** [Alpha](concept-alpha.md): Our reading: nested.",
				"",
				"**Builds on** [Alpha](concept-alpha.md): Our reading: a loose paragraph.",
				"",
			].join("\n"),
		),
	});
	const links = backlinks(fixture.wiki(), "concept-alpha.md").filter(
		({ from }) => from === "concept-beta.md",
	);
	assert.equal(links.length, 3);
	assert.isTrue(links.every((link) => link.relation === undefined));
});
