import { defineConfig } from "vite-plus";

// https://vite.dev/config/
export default defineConfig({
	fmt: {
		sortPackageJson: {
			sortScripts: true,
		},
		sortImports: {},
		quoteProps: "consistent",
	},
	lint: {
		options: {
			typeAware: true,
			typeCheck: true,
		},
		plugins: [
			"eslint",
			"typescript",
			"unicorn",
			"oxc",
			"import",
			"jsdoc",
			"node",
			"promise",
			"vitest",
		],
		categories: {
			correctness: "error",
			suspicious: "error",
			perf: "error",
		},
	},
});
