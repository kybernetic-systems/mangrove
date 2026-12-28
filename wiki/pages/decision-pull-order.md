---
description: Pull the highest-priority unblocked item next, breaking ties by its position on the board
date: 2026-12-03
deciders:
  - Aadit Shah
aliases:
  - Prioritization
superseded_by: decision-choose-among-highest-priority.md
---

# Pull the highest-priority unblocked item

When there's [capacity](decision-wip-limits.md), the next item pulled into Planning is the highest-priority item that nothing blocks. Ties are broken by position on the board.

## Context

Items carry a Priority field (Urgent, High, Medium or Low), and issues can be blocked by other issues. By 3 December, several unblocked items had the same priority, and Claude chose the next one by judgement, so the choice was neither predictable nor visibly Aadit's.

The plan to record this decision is in [#15](https://github.com/kybernetic-systems/mangrove/issues/15).

## Options

1. **Judgement.**
   - Pros: flexible.
   - Cons: unpredictable, and a person's priorities are left to an agent's guess.
2. **Priority, then position on the board.**
   - Pros: predictable. People set the board's order, so they stay in control of what comes next.
   - Cons: the board's order has to be kept up to date.
3. **Position on the board only.**
   - Pros: one ordering to maintain.
   - Cons: the Priority field stops meaning anything.

## Decision

Option 2. It keeps prioritization with people: they set the priorities and the order, and whoever pulls follows them.

## Consequences

- Blocked items are skipped until their blockers are resolved.
- Reordering the board is how people change what comes next among items of the same priority.
