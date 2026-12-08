---
description: Git hooks are opt-in for each clone, turned on with vp hooks enable
date: 2026-11-26
deciders:
  - Aadit Shah
aliases:
  - Git hooks
  - Gitmoji picker
  - vp hooks
---

# Make git hooks opt-in

The repository's git hooks, such as the gitmoji picker, run only in a clone where someone has turned them on. Hooks became opt-in on 26 November, and since 2 December `vp hooks enable` turns them on.

## Context

On 26 November Aadit asked for `gitmoji-cli` to come with the `git-commit` skill, as in Aadit's other project. That project installed its hooks from a `.githooks` folder with a script of its own. Tools such as Husky instead install hooks for everyone when the dependencies are installed.

## Options

1. **Install hooks for everyone,** as Husky does.
   - Pros: nobody forgets to turn them on.
   - Cons: everyone's commits go through hooks they didn't choose.
2. **Opt in, with a hooks folder and an install script of our own,** as the other project did.
   - Pros: each person chooses.
   - Cons: a folder and a script to maintain.
3. **Opt in, through Vite+'s hook dispatcher.**
   - Pros: each person chooses, and Vite+ already provides the dispatcher, so the repository needs no folder or script of its own.
   - Cons: the hooks depend on Vite+.

## Decision

Hooks are opt-in, because git hooks should be each person's choice. When Aadit approved the plan for [#9](https://github.com/kybernetic-systems/mangrove/issues/9) on 2 December, option 3 replaced the other project's own solution.

## Consequences

- `vp hooks enable` turns the hooks on for one clone, and `vp hooks disable` turns them off. The root `CLAUDE.md` says so.
- The gitmoji picker runs only for a plain `git commit` in a terminal, so commits whose message already exists, including Claude's, skip it.
- The checks run in CI and in the `git-commit` skill, not in hooks.
