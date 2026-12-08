---
description: Any push after an approval needs a new approval, including a restack of unchanged commits
date: 2026-12-08
deciders:
  - Aadit Shah
aliases:
  - Stale approvals
  - Restacking
---

# Approve again after every push

Any push to a pull request after it's approved needs a new approval, including a restack that leaves the commits' content unchanged.

## Context

The plan for [#15](https://github.com/kybernetic-systems/mangrove/issues/15) proposed that restacking unchanged commits should keep an approval, so a stack of pull requests isn't reviewed twice when a lower one changes.

The `main` ruleset already dismisses approvals when new commits are pushed, and requires an approval of the latest push. GitHub has one setting for dismissing stale approvals, and it applies both when new commits are added and when existing commits are restacked. It can't be turned on for one and off for the other.

## Options

1. **Keep the approval after a restack,** by turning off the dismissal of stale approvals.
   - Pros: a restack of unchanged commits isn't reviewed again.
   - Cons: GitHub can't tell a restack from new work, so turning it off lets any later push keep its approval, and unreviewed changes could reach `main`.
2. **Approve again after every push,** keeping the ruleset as it is.
   - Pros: every commit that reaches `main` was approved as pushed. A restack creates new signed commits, so approving them again is right in itself.
   - Cons: when a lower pull request changes, each one above it needs its approval again.

## Decision

Option 2. A restacked commit is a new commit with a new signature, so it needs approval again, and GitHub's setting keeps it that way.

## Consequences

- After a restack, the author requests the review again on each pull request it changed.
- A stack is cheapest to review when its lower pull requests settle before the upper ones are reviewed. Merging by fast-forward means merging a lower pull request doesn't restack the ones above it.
