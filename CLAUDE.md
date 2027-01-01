# Mangrove

## Development

Mangrove is a Tauri app. The front end in `src/` uses React and TanStack Router, the Rust crate is in `src-tauri/`, and Vite+ is the toolchain.

- `vp install` installs the dependencies.
- `vp check` formats, lints and type-checks the TypeScript; `vp check --fix` fixes what it can.
- `vp test` runs the TypeScript tests.
- `vpx tauri dev` runs the app.
- In `src-tauri/`, `cargo fmt --check`, `cargo clippy --all-targets -- -D warnings` and `cargo test` check the Rust.
- `vpr wiki lint` checks the wiki.
- `vp hooks enable` turns on the gitmoji picker for `git commit` in this clone, and `vp hooks disable` turns it off.

CI runs these checks on every pull request, and all of them must pass. Run the ones that cover your change before you commit.

## Wiki

This project has a wiki in `wiki/`. Its conventions are in `wiki/CLAUDE.md`, and its root index is `wiki/pages/index.md`.

- **Query the wiki with its skill.** To find out what the wiki says, such as what was decided and why, what was researched, or how something works, use the `wiki-query` skill, so the answer keeps its provenance. Read pages directly when you're editing them, or finding the lines a change makes stale.
- **Keep the provenance.** When you pass on what the wiki says, keep the labels and the citations: what the wiki **states**, what you **inferred** and from what, and what was **not found**.
- **Ask before you update the wiki.** When a session produces something worth keeping, such as a decision and its reasons, research findings, or an explanation of how something works, ask the user whether to add it to the wiki. Use the `wiki-update` skill only after they agree.
- **Research with its skill.** For research an issue covers, or any research for the project, use the `research` skill. The research an issue covers counts as agreed to be recorded, so it writes its pages without asking again.
- **Keep the wiki in good shape.** After changing the wiki, run the `wiki-lint` skill. When the user asks for a deeper review, use the `wiki-review` skill.

## Where knowledge belongs

- **Project knowledge** goes in the wiki: decisions and their reasons, research, and how things work.
- **Project management** goes in GitHub: plans, status and discussion of work belong in issues, the project board and pull requests. Look there for context on current work.
- **Your private auto-memory** keeps only what's specific to the user, such as their personal preferences. Guidance that would help anyone working on the project goes in this file or a skill, through an issue and a pull request. When it's unclear which, ask the user.

## Work tracking

Work is tracked on the Mangrove project board. Before you plan, develop or review an item, or open, review or merge a pull request, read the [Definition of Workflow](wiki/pages/reference-definition-of-workflow.md) and follow its policies.

Work the board with the `work-loop` skill. When someone says they merged, reviewed or moved something, run the loop until every item assigned to you waits on someone else, then ask what to do next.

When a question doesn't block the next step, record it as open, in its issue or page or as a research item, and move on. Development covers the whole life cycle, from planning to maintenance, so answers can come during it.

## Writing instructions for agents

These rules apply to everything an agent reads as instructions: `CLAUDE.md` files, skills, and the output of tools such as the wiki lint.

- **State the behaviour you want.** Naming a behaviour primes a model toward it, even when the instruction forbids it. This is the pink elephant paradox. Rewrite a prohibition as the behaviour you want: "Never push to `main`" becomes "Push to a branch and open a pull request".
- **Leave a rule out when another rule already implies it.**
- **Describing what to look for is fine.** Review checklists and diagnostics name problems, such as "citations that don't support the claim" or "no index lists this page".
