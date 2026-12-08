---
description: A Unicode gitmoji, an imperative subject, and a body on every commit that says what changed and why
date: 2026-12-02
deciders:
  - Aadit Shah
aliases:
  - Commit messages
  - Gitmoji
---

# Write a gitmoji, a subject and a body

A commit message starts with one Unicode gitmoji and a subject in the imperative mood, and every commit has a body that says what changed and why.

## Context

Aadit's other project had a `git-commit` skill with these conventions, and on 26 November Aadit asked for it to be adapted here. [#9](https://github.com/kybernetic-systems/mangrove/issues/9) planned the details, and Aadit approved the plan on 2 December. Commits are [atomic](decision-atomic-commits.md), so each message describes one logical change.

## Options

Each part of the message had its own choice:

1. **The gitmoji:**
   - _As a `:shortcode:`,_ such as `:sparkles:`. Only tools that translate shortcodes show the emoji.
   - _As a Unicode character,_ such as ✨. It reads the same in every tool.
2. **A scope prefix:**
   - _A scope,_ such as `wiki:`, which takes room from a short subject.
   - _No scope._ The gitmoji already says what kind of change it is.
3. **The body:**
   - _Only when needed._ Small commits go without one.
   - _On every commit._ Why a change was made is what the diff can't say.

## Decision

- **The subject** is one Unicode gitmoji, then the change in the imperative mood, so it completes "If applied, this commit will…". It's capitalised, has no final period and no scope, and has 50 characters after the gitmoji, or 72 at most.
- **The body** is on every commit, wrapped at 72 columns. It says what changed in the imperative mood, and why in the indicative mood, and leaves the how to the diff.
- **The gitmoji** fits the commit's main intent. When two fit equally well, the commit probably holds two changes.

## Consequences

- The message ends with a link to its issue, as [link issues with References and Resolve](decision-issue-keywords.md) records.
- `gitmoji-cli` is a dev dependency, and its picker runs through an [opt-in git hook](decision-opt-in-git-hooks.md).
- The `git-commit` skill writes messages this way.
