---
description: One item in Development, and two shared by Planning and Ready for development
date: 2026-12-03
deciders:
  - Aadit Shah
aliases:
  - Work in progress limits
  - Backpressure
---

# Limit work in progress to protect the reviewer

Development takes one item, and Planning and Ready for development share a limit of two. When no work can be pulled, Claude stops and asks what to do next.

## Context

The first limits were one item each in Planning, Development and Review. Looking back on 3 December:

- **Review is the bottleneck.** Claude developed four items in about 17 minutes; reviewing them took about 45. A machine writes faster than a person reviews, and that's expected.
- **The limits didn't hold back development.** Claude developed all four items and moved their cards afterwards, while the reviewer's queue, which had no limit, filled up.

What was missing was backpressure: something that stops new work from being created faster than it can be reviewed. At the same time, we [moved review into Planning and Development](decision-board-statuses.md), so the Review statuses and their limit went away.

The plan to record this decision is in [#15](https://github.com/kybernetic-systems/mangrove/issues/15).

## Options

1. **One limit for each status,** as before.
   - Pros: simple, and GitHub shows a limit on each column.
   - Cons: a full Ready for development column blocks moving an approved plan forward.
2. **One limit spanning Development and review,** such as two items.
   - Pros: development stops when the reviewer's queue is full.
   - Cons: nothing limits planning, which the reviewer also reviews.
3. **One item in Development, and a limit of two shared by Planning and Ready for development.**
   - Pros: the reviewer works on one item at a time. Moving an approved plan from Planning to Ready for development doesn't change the shared count, so it never waits. When both places are full, no new work enters Planning until an item moves into Development.
   - Cons: GitHub can't show a limit shared by two columns.

## Decision

Option 3. Development takes one item because the reviewer can focus on one thing at a time. Two is the shared limit so that one item can be in Planning while another waits in Ready for development.

When the limits are full, Claude stops and asks Aadit what to do next, rather than finding other work. Urgent items wait for Development to free up, like any other item.

## Consequences

- At most three items are in progress: one in Development, and two between Planning and Ready for development. Which statuses count as each process's work in progress is in [Measure planning, development and the whole workflow](decision-started-and-finished-points.md).
- Claude multitasks within an item, such as a stack of pull requests, but not across items.
- GitHub shows a column's limit without enforcing it, so we keep the limits ourselves, as [the board only visualizes the flow](decision-visualize-the-flow.md).
- Urgent items have no fast lane, which suits a project that has no product yet. That may change once people depend on it.
