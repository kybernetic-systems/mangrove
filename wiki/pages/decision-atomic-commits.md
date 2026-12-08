---
description: Each commit is one logical change that passes the checks and can be reverted on its own
date: 2026-12-02
deciders:
  - Aadit Shah
aliases:
  - Atomic commits
  - Checking every commit
---

# Make every commit atomic

Each commit is one logical change that passes the checks on its own and can be reverted on its own, and every commit on a branch is checked before it's reviewed.

## Context

[#9](https://github.com/kybernetic-systems/mangrove/issues/9) planned a `git-commit` skill, adapted from one in another of Aadit's projects. On 1 December, Aadit had asked Claude to stage the changes for [#6](https://github.com/kybernetic-systems/mangrove/issues/6) as atomic commits, which Aadit then made with their own key. We [merge by fast-forward](decision-fast-forward-merges.md), so every commit on a branch lands on `main` as it is.

## Options

1. **Commit as the work goes.**
   - Pros: no planning.
   - Cons: commits mix changes and hold broken states, which then land on `main`, so a bisect stops at commits that fail.
2. **Atomic commits, each checked.**
   - Pros: each commit can be reviewed, reverted and bisected on its own.
   - Cons: planning the commits and checking each one take time, and a file with changes for two commits has to be staged in parts.

## Decision

Option 2. Changes are grouped by intent, one group per commit, with a change's tests and documentation in the same commit. Replaying the branch with `git rebase --exec` runs the checks at every commit.

## Consequences

- The `git-commit` skill plans the commits and checks each one.
- A reviewer can read a pull request one commit at a time.
- Review fixes go into the commits they fix, as [fold review fixes into their commits](decision-fixup-commits.md) records.
