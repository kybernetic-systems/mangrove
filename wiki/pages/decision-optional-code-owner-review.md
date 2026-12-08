---
description: CODEOWNERS asks the owners to review, but merging needs one approval from anyone, not a code owner's
date: 2026-11-23
deciders:
  - Aadit Shah
aliases:
  - CODEOWNERS
  - Code owners
  - Required approvals
---

# Ask code owners to review without requiring them

`CODEOWNERS` names who GitHub asks to review each path, but the `main` ruleset doesn't require a code owner's approval: one approval of the latest push, from anyone, is enough.

## Context

`main` needed protecting, so that nobody could merge to it without a review. Aadit created a `CODEOWNERS` file naming Aadit as the owner of every file, merged as [#1](https://github.com/kybernetic-systems/mangrove/pull/1), while setting up the `main` ruleset. Aadit was the only person in the organization, and Claude worked through its own bot account ([#13](https://github.com/kybernetic-systems/mangrove/issues/13)). GitHub never lets the author of a pull request approve it.

## Options

1. **Require a code owner's approval.**
   - Pros: an owner approves every change to their paths.
   - Cons: Aadit was the only owner, and nobody can approve their own pull requests, so Aadit's could never merge.
2. **Require one approval of the latest push, and use `CODEOWNERS` only to ask for reviews.**
   - Pros: Claude approves Aadit's pull requests, and Aadit approves Claude's.
   - Cons: a change can merge without its owner's approval.

## Decision

Option 2. What keeps changes from reaching `main` unchecked is a review, and the ruleset requires one without code owners.

## Consequences

- `CODEOWNERS` only decides who GitHub asks to review a pull request.
- Revisit when a second person joins, with a bot account of their own.
