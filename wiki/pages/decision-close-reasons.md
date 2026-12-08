---
description: Record outcomes with GitHub's close reasons, completed or not planned, not a Resolution field
date: 2026-11-30
deciders:
  - Aadit Shah
aliases:
  - Resolution
  - Outcomes
---

# Record outcomes with GitHub's close reasons

An item's outcome is its issue's close reason: completed when it's finished, and not planned when it's aborted. There's no Resolution field.

## Context

Resolved items had a Resolution field, with Success, Failure, Aborted and Overdue, which was about to be renamed Over budget. Then we [adopted the Kanban Guide](decision-kanban-guide.md) and dropped per-item budgets, so nothing could trigger Over budget any more.

The guide only knows whether an item is finished. Many of our items are experiments, and a failed experiment still delivers what an experiment is for: knowledge. "This library can't handle conflicts" is a useful result. Calling it Failure mixes up whether the work was done well with whether the hypothesis held.

The plan to record this decision is in [#15](https://github.com/kybernetic-systems/mangrove/issues/15).

## Options

1. **Keep the four resolutions.**
   - Pros: the most detail about each outcome.
   - Cons: Over budget has nothing to trigger it, and Success and Failure judge hypotheses, not work.
2. **Keep three: Success, Failure and Aborted.**
   - Pros: still tells failed experiments apart.
   - Cons: the same confusion between the work and the hypothesis, and a custom field to maintain.
3. **Use GitHub's close reasons instead of a field.**
   - Pros: the two outcomes that matter, finished and aborted, are completed and not planned. GitHub records them, and reopening is built in.
   - Cons: whether an experiment's hypothesis held isn't a field; it's in the issue or the wiki.

## Decision

Option 3. Finished items close as completed, including failed experiments. Aborted items close as not planned, with the reason in a comment. Either way, the item moves to Resolved.

## Consequences

- The Resolution field is removed from the board.
- What an experiment found goes in its issue's findings, or in the wiki if it's worth keeping.
- Only an issue closed as not planned can be reopened, and it goes back to the backlog. Completed work stays resolved, and follow-up work gets a new item.
- When we measure the flow, aborted items stay out of cycle time and throughput, and are counted separately, because a rising abort rate tells us something. That departs from the Kanban Guide, whose metrics count every finished point.
- GitHub has a third close reason, duplicate, which this decision doesn't cover.
