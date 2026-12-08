---
description: Fold review fixes into the commits they fix, with fixup commits and an autosquash rebase
date: 2026-12-02
deciders:
  - Aadit Shah
aliases:
  - Fixup commits
  - Autosquash
  - Rewriting history
---

# Fold review fixes into their commits

A fix asked for in review goes into the commit it fixes: it's committed with `git commit --fixup`, and folded in with an autosquash rebase.

## Context

Commits are [atomic](decision-atomic-commits.md), and review asks for changes to commits that are already pushed. [#9](https://github.com/kybernetic-systems/mangrove/issues/9) planned how the `git-commit` skill handles them.

## Options

1. **Add fix commits on top.**
   - Pros: nothing is rewritten.
   - Cons: a change and its fix are separate commits, and the commit before the fix may fail the checks.
2. **Edit the commits by hand, in an interactive rebase.**
   - Pros: the history keeps one commit per change.
   - Cons: manual, and easy to get wrong.
3. **Commit fixups, and fold them in with an autosquash rebase.**
   - Pros: each fix is recorded against its commit, and the folding is automatic.
   - Cons: the branch is rewritten, so it has to be force-pushed.

## Decision

Option 3. Rewriting a pull request's branch is normal in our workflow, so the history keeps one commit per logical change.

## Consequences

- Every commit is checked again after the fixups are folded in.
- The rewritten branch is pushed with `--force-with-lease`, and [any push after an approval needs a new approval](decision-approval-after-push.md).
