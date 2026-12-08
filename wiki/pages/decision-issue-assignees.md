---
description: An issue's assignees are everyone working on it, and who does what is discussed, not recorded
date: 2026-12-03
deciders:
  - Aadit Shah
aliases:
  - Assignment
---

# Assign everyone working on an issue

An issue's assignees are everyone working on it, from planning to review. Anyone can be assigned or unassigned at any time, and who plans, implements and reviews is agreed per issue.

## Context

By 3 December, the assignee field meant too many things. Every backlog item was assigned to Claude, so "assigned to Claude" didn't mean "Claude acts now". Further along, the assignee was passed around like a baton: assigned to the reviewer when the work was ready, back to the author when changes were requested. #9 had 11 assignment changes, and the hand-back after the second round was missed.

GitHub gives an issue one author and any number of assignees. The author is whoever opened it, who may be outside the organization. Only people in the organization can work on it.

The plan to record this decision is in [#15](https://github.com/kybernetic-systems/mangrove/issues/15).

## Options

1. **Assign whoever acts next.**
   - Pros: the assignee says who's up.
   - Cons: every hand-off is a change to make, and to forget.
2. **Assign the owner for the item's life,** with the reviewer named on each pull request.
   - Pros: stable.
   - Cons: an issue has one owner, though several people work on it.
3. **Assign everyone working on it.**
   - Pros: stable, and true for any split of the work. Assignment can change at any time without ceremony.
   - Cons: the field doesn't say who does what.

## Decision

Option 3. People are assigned because they work on the issue. Who plans, implements and reviews changes from issue to issue: sometimes Claude plans and implements while Aadit reviews, and sometimes the other way round.

## Consequences

- Assignees change only when the people working on an issue change, not when it moves on the board.
- Backlog items can be assigned in advance, such as to both of us, to say who'll work on them.
- Who acts next follows from the item's status and its pull requests' review state.
- On 8 December, a Roles section in the issue description was tried in #15's plan, and dropped. With one person in the organization, we discuss roles rather than record them. When the team grows, we'll need a way to record them.
