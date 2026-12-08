---
description: Five statuses, with plans reviewed in Planning and pull requests reviewed in Development
date: 2026-12-03
deciders:
  - Aadit Shah
aliases:
  - Statuses
  - Board columns
---

# Review inside Planning and Development

The board has five statuses: Backlog, Planning, Ready for development, Development and Resolved. Plans are reviewed in Planning and pull requests in Development, while the work goes on.

## Context

The board's first statuses, designed on 23 November and [kept apart from GitHub's issue statuses](decision-project-status.md), separated queues, where work waits, from activities, where someone works on it:

> Backlog → Planning → Ready for development → Development → Ready to review → Review → Resolved

When a reviewer requested changes, the item went back to Ready for development. Plans were approved in conversation, and the planner moved the item forward.

On 3 December, we looked back at how the flow had worked, from the board's history:

- **The review loop was ceremony.** #9 had 14 status changes and 11 assignment changes, most of them for two rounds of requested changes. Each round took four manual moves, and the second round's were missed.
- **The review statuses went unused.** #12 and #7 never entered Review.
- **The board duplicated the pull requests.** A pull request already records whether a review is requested, changes are requested, or it's approved.
- **An issue isn't what gets reviewed.** An issue can have any number of pull requests. If the issue moves to Ready to review when its first pull request is ready, the author can't go on with the next one; if it doesn't, the reviewer can't start on the first.
- **Approving a plan left no trace.** Moving an item to Ready for development is the commitment point, but nothing on GitHub showed who approved the plan, or when.

The plan to record this decision is in [#15](https://github.com/kybernetic-systems/mangrove/issues/15).

## Options

1. **Keep the seven statuses.**
   - Pros: time waiting for review and time in review are measured separately.
   - Cons: all the problems above.
2. **Review a whole stack of pull requests at once,** keeping development and review as separate phases.
   - Pros: the issue's status stays meaningful.
   - Cons: the reviewer waits for the whole stack, and every round of changes moves the item back.
3. **Merge Ready to review and Review into one Review status,** where the item stays during every round of changes.
   - Pros: fewer moves, and the pull request carries the review loop.
   - Cons: an issue still can't be in development and in review at once.
4. **Review inside Development, like pair programming,** and plans inside Planning.
   - Pros: the author drives and the reviewer navigates, so each pull request is reviewed as soon as it's ready. The review loop moves nothing on the board.
   - Cons: the board no longer shows how long work waits for review.

## Decision

Option 4. Development and review are both part of developing an item, so they share a phase, and review is a property of a plan or a pull request, not of the issue.

Plans are reviewed the same way. The reviewer approves a plan by moving the item to Ready for development, or asks for changes on the issue, and the item stays in Planning.

## Consequences

- Ready to review and Review are removed from the board.
- Ready for development is upstream Kanban's [commitment point](decision-kanban-guide.md). The reviewer crosses it by approving the plan, so the timeline records who committed, and when.
- Requested changes are handled on the pull request, by its author and reviewer, without moving the item.
- An item finishes when its last pull request merges.
- Time waiting for review is no longer visible on the board. The pull requests' timelines still record it.
