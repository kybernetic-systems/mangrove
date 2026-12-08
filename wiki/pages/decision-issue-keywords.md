---
description: "Commits end with References #N, and the pull request that finishes an issue says Resolve #N"
date: 2026-11-26
deciders:
  - Aadit Shah
aliases:
  - Closing keywords
  - References
  - Resolve
---

# Link issues with References and Resolve

Every commit ends with `References #N`, which links its issue. The pull request that finishes the issue says `Resolve #N`, which closes the issue when the pull request merges.

## Context

Every commit and pull request belongs to an issue. The keywords were chosen while planning the `git-commit` skill ([#9](https://github.com/kybernetic-systems/mangrove/issues/9)) and the `github-pr` skill ([#10](https://github.com/kybernetic-systems/mangrove/issues/10)). The `git-commit` skill in Aadit's other project ended commits with `refs #n`. GitHub closes an issue when a commit or pull request that uses one of its closing keywords, such as "resolve", reaches the default branch. Other words, such as "refs", only link the issue.

## Options

1. **`Refs #N` on commits.**
   - Pros: short.
   - Cons: an abbreviation.
2. **`Resolve #N` on commits.**
   - Pros: the imperative mood, like a commit's subject, and it matches the Resolved status.
   - Cons: it's a closing keyword, so the first commit to land would close the issue, though more work might follow.
3. **`References #N` on commits, and `Resolve #N` on the pull request that finishes the issue.**
   - Pros: commits link the issue without closing it, and the issue closes when its last pull request merges.
   - Cons: two keywords to remember.

## Decision

Option 3. "References" reads in the indicative mood, as a statement about the commit. "Resolve" reads in the imperative mood, like a commit's subject, and matches the Resolved status.

## Consequences

- The issue closes as completed when its last pull request merges, and the board moves it to Resolved.
- Other pull requests for the issue say `References #N`.
- The pull request template starts with the keyword line.
