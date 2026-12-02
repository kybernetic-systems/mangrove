import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, it, assert } from "vite-plus/test";

import { loadWiki } from "../src/wiki.ts";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "../../..");

describe("the wiki's conventions", () => {
	const wiki = loadWiki(join(repoRoot, "wiki"), repoRoot);

	it("define the page types without errors", () => {
		assert.deepEqual(wiki.typeErrors, []);
	});

	it("define the Diátaxis types as descriptions", () => {
		for (const name of ["tutorial", "howto", "reference", "explanation"]) {
			assert.deepInclude(wiki.types.get(name), { kind: "description", sections: [] });
		}
	});

	it("define decisions as records with four sections", () => {
		assert.deepEqual(wiki.types.get("decision"), {
			name: "decision",
			kind: "record",
			sections: ["Context", "Options", "Decision", "Consequences"],
		});
	});
});
