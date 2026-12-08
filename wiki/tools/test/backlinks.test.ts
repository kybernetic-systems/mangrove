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
		{ from: "concept-beta.md", line: 9, section: undefined },
		{ from: "concept-beta.md", line: 13, section: "See also" },
		{ from: "index-topics.md", line: 11, section: "Pages" },
	]);
});

it.fails("marks a link inside a footnote", () => {
	using fixture = new Fixture({
		...validFiles(),
		"wiki/pages/concept-beta.md": page(
			"Beta",
			"Beta",
			"A claim.[^1]\n\n## See also\n\n- [Root](index.md)\n\n[^1]: [Alpha](concept-alpha.md)\n",
		),
	});
	// Typed loosely until Backlink has a footnote field.
	const expected: unknown = [
		{ from: "concept-beta.md", line: 15, section: "See also", footnote: true },
	];
	assert.deepEqual<unknown>(
		backlinks(fixture.wiki(), "concept-alpha.md").filter(({ from }) => from === "concept-beta.md"),
		expected,
	);
});
