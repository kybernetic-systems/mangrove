---
description: Stack a pull request on another only when it depends on it, and branch independent work from main
date: 2026-12-03
deciders:
  - Aadit Shah
aliases:
  - Stacked pull requests
  - Stacking
  - Restacking
---

# Stack pull requests only on a dependency

A pull request targets another pull request's branch only when it depends on it. Independent work branches from `main`.

## Context

On 2 December Claude opened four pull requests as one stack, [#21](https://github.com/kybernetic-systems/mangrove/pull/21) to [#24](https://github.com/kybernetic-systems/mangrove/pull/24), although some didn't depend on the ones below them. Changes requested on #23 meant restacking #24 twice. In the retrospective on 3 December ([#15](https://github.com/kybernetic-systems/mangrove/issues/15)), Aadit noted that a stack will always need restacking from time to time, so the question is when to stack at all.

## Options

1. **Stack every pull request on the one before.**
   - Pros: one line of work, merged in order.
   - Cons: unrelated changes wait on each other, and a change low in the stack restacks everything above it.
2. **Stack only when a pull request depends on another.**
   - Pros: independent pull requests are reviewed and merged in any order, and only real dependencies cost restacks.
   - Cons: whoever opens a pull request has to decide what it depends on.
3. **Never stack.**
   - Pros: no restacking.
   - Cons: dependent work waits for the review of what it builds on, or grows into one large pull request.

## Decision

Option 2.

## Consequences

- A stack is reviewed and merged from the bottom up, as [the reviewer merges on approval](decision-reviewer-merges.md) records.
- With [one item in Development](decision-wip-limits.md), a stack usually holds one issue's pull requests.
