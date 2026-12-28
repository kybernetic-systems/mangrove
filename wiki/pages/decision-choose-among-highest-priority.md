---
description: Pull the highest priority first, and choose among its unblocked items, giving the reason
date: 2026-12-28
deciders:
  - Aadit Shah
supersedes: decision-pull-order.md
aliases:
  - Prioritization
  - Pull order
---

# Choose among the highest-priority items when pulling

When there's [capacity](decision-wip-limits.md), whoever pulls takes an item of the highest priority that has unblocked items, and chooses which of them comes next, giving the reason when they pull.

## Context

[Pull the highest-priority unblocked item](decision-pull-order.md) broke ties between items of the same priority by their position on the board. It rejected choosing by judgement, because the choice was unpredictable and a person's priorities were left to an agent's guess.

In practice, the first item in position order wasn't always the one we wanted next, and keeping the board's order up to date for every pull was work. On 2026-12-28, Aadit asked that whoever pulls choose among the highest-priority items instead. The plan is in [#74](https://github.com/kybernetic-systems/mangrove/issues/74).

## Options

1. **Priority, then position on the board,** the rule this replaces.
   - Pros: predictable, and people control the order by arranging the board.
   - Cons: the first item isn't always the one we want next, and the board's order has to be kept up to date.
2. **Priority, then judgement, with the reason given.**
   - Pros: whoever pulls can take what the work needs next, such as an item others build on. The reason makes the choice visible, and people still set the priorities.
   - Cons: less predictable than following the board's order. Within a priority, people's preferences are left to a judgement call, which giving the reason only makes visible.
3. **Judgement alone.**
   - Pros: flexible.
   - Cons: the Priority field stops meaning anything, and the choice is a guess at people's priorities.

## Decision

Option 2. Priority still comes first, so people decide what matters most:

- Blocked items are skipped until their blockers are resolved, as before.
- An item of a lower priority is pulled only when no item of a higher priority can be.

Among the unblocked items of the highest priority, whoever pulls chooses using:

- **What the work needs next,** such as an item that others build on, or, once versions are tracked ([#72](https://github.com/kybernetic-systems/mangrove/issues/72)), one the current version needs.
- **What people have said** about what they want next, in the conversation or the issues.
- **The board's order,** which people can still use to show what they'd prefer, without it deciding on its own.

Whoever pulls says which item they chose and why, to the people they're working with. People keep control: they can raise or lower a priority, mark an item as blocked, arrange the board, or say which item they want next.

## Consequences

- The reason for a pull is given when it's made, in the conversation. It isn't kept on the issue, so later readers can see from the timeline when an item was pulled, but not why.
