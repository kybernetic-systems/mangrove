import process from "node:process";

import babel from "@rolldown/plugin-babel";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import viteReact, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig } from "vite-plus";

const host = process.env["TAURI_DEV_HOST"];

// https://vite.dev/config/
export default defineConfig({
	// Vite options tailored for Tauri development and only applied in `tauri dev` or `tauri build`
	//
	// 1. prevent Vite from obscuring rust errors
	clearScreen: false,
	// 2. tauri expects a fixed port, fail if that port is not available
	server: {
		port: 1420,
		strictPort: true,
		host: host || false,
		hmr: {
			port: 1421,
			protocol: "ws",
			...(host ? { host } : {}),
		},
		watch: {
			// 3. tell Vite to ignore watching `src-tauri`
			ignored: ["**/src-tauri/**"],
		},
	},
	resolve: {
		tsconfigPaths: true,
	},
	plugins: [
		tanstackRouter({
			target: "react",
			autoCodeSplitting: true,
		}),
		viteReact(),
		babel({ presets: [reactCompilerPreset()] }),
	],
	fmt: {
		ignorePatterns: ["**/routeTree.gen.ts"],
		sortPackageJson: {
			sortScripts: true,
		},
		sortImports: {},
		quoteProps: "consistent",
	},
	lint: {
		ignorePatterns: ["**/routeTree.gen.ts"],
		options: {
			typeAware: true,
			typeCheck: true,
		},
		plugins: [
			"eslint",
			"typescript",
			"unicorn",
			"react",
			"oxc",
			"import",
			"jsdoc",
			"jsx-a11y",
			"node",
			"promise",
			"vitest",
		],
		categories: {
			correctness: "error",
			suspicious: "error",
			perf: "error",
		},
		rules: {
			"import/no-unassigned-import": ["error", { allow: ["**/*.css"] }],
			"react/react-in-jsx-scope": "off",
		},
	},
});
