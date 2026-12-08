---
description: Claude is a code owner of the Markdown files, the wiki and the skills, alongside Aadit
date: 2026-12-02
deciders:
  - Aadit Shah
aliases:
  - CODEOWNERS
  - Code owners
---

# Make Claude a code owner of the docs

Claude's bot account is a code owner of every Markdown file, the wiki and the Claude skills, and Aadit stays listed as an owner of the same paths.

## Context

Claude writes most of the docs: the wiki, the skills and the `CLAUDE.md` files. On 26 November Aadit suggested making it an owner of the files it looks after, and on 2 December [asked for it](https://github.com/kybernetic-systems/mangrove/pull/20#pullrequestreview-6138939832) in the review of [#20](https://github.com/kybernetic-systems/mangrove/pull/20). Owners are [asked to review, not required to](decision-optional-code-owner-review.md), so ownership decides who GitHub asks to review a pull request. GitHub never asks a pull request's author.

## Options

1. **Aadit owns everything.**
   - Pros: one owner to keep track of.
   - Cons: GitHub never asks Claude to review Aadit's changes to the docs.
2. **Claude alone owns the docs.**
   - Pros: ownership says who looks after the docs.
   - Cons: Claude's own changes to the docs would ask nobody to review them.
3. **Claude and Aadit both own the docs.**
   - Pros: Aadit's changes to the docs ask Claude to review them, and Claude's ask Aadit.
   - Cons: two owners for the same paths.

## Decision

Option 3, made in the same pull request.

## Consequences

- `CODEOWNERS` lists both accounts for `*.md`, `/wiki/` and `/.claude/skills/`, and Aadit alone for everything else.
