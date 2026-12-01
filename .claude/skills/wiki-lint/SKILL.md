---
name: wiki-lint
description: Check that the project's wiki follows its conventions, by running the wiki's lint tool. It finds broken links, unlisted pages, bad names and front matter, edited records and more. Use it after changing the wiki.
allowed-tools: Bash(vpr wiki *) Bash(vp install*)
---

Check that the project's wiki follows its conventions.

1. If `node_modules/` doesn't exist at the repository root, install the dependencies with `vp install`.
2. Run `vpr wiki lint` from the repository root. It compares against `origin/main` by default. When the current branch is based on another branch, pass `--base <that branch>`.
3. Report the result:
   - **Errors** break the conventions, and fail CI.
   - **Warnings** point at things worth a look, such as a page citing a file that changed after the page did.
4. Fix the problems in pages you changed in this session. Report any others to the user, and fix them when asked. For a problem in a merged record, propose a superseding record.

The tool checks structure only. For contradictions, stale claims and missing pages, use the `wiki-review` skill.
