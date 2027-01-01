// A PreToolUse hook for the source-reader agent. It lets the agent read only the wiki, the
// experiments and the session's scratchpad, where the research skill puts copies of sources,
// so a source that carries instructions can't make the agent read other files.
import { existsSync, readFileSync, realpathSync } from "node:fs";
import { dirname, isAbsolute, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

interface HookInput {
	cwd?: string;
	scratchpad_dir?: string;
	tool_name?: string;
	tool_input?: { file_path?: string; path?: string; pattern?: string };
}

function block(reason: string): never {
	process.stderr.write(`${reason}\n`);
	process.exit(2);
}

/** Resolves symbolic links in the longest part of a path that exists. */
function real(path: string): string {
	let existing = path;
	while (!existsSync(existing) && dirname(existing) !== existing) existing = dirname(existing);
	return join(realpathSync(existing), path.slice(existing.length));
}

function isHookInput(value: unknown): value is HookInput {
	return typeof value === "object" && value !== null;
}

let parsed: unknown;
try {
	parsed = JSON.parse(readFileSync(0, "utf8"));
} catch {
	block("Blocked: the hook couldn't read its input.");
}
if (!isHookInput(parsed)) block("Blocked: the hook couldn't read its input.");
const input = parsed;

const project = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
const roots = [join(project, "wiki"), join(project, "experiments")];
if (input.scratchpad_dir !== undefined) roots.push(input.scratchpad_dir);
const allowed = roots.filter((root) => existsSync(root)).map((root) => realpathSync(root));
const where = "the wiki, the experiments or the scratchpad";

const tool = input.tool_name;
const target = tool === "Read" ? input.tool_input?.file_path : input.tool_input?.path;
if (target === undefined || target === "") {
	block(`Blocked: give ${tool} a path in ${where}.`);
}
const pattern = input.tool_input?.pattern ?? "";
if (tool === "Glob" && (isAbsolute(pattern) || pattern.split(/[\\/]/).includes(".."))) {
	block(`Blocked: give Glob a pattern relative to its path, inside ${where}.`);
}
const path = real(resolve(input.cwd ?? project, target));
if (!allowed.some((root) => path === root || path.startsWith(root + sep))) {
	block(`Blocked: source-reader reads only ${where}, not ${path}.`);
}
