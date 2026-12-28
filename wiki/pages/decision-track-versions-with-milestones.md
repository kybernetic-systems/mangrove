---
description: Track each version with a GitHub milestone, rather than a parent issue, an epic type or a label
date: 2026-12-28
deciders:
  - Aadit Shah
aliases:
  - Versions
  - Version planning
  - Epics
---

# Track versions with GitHub milestones

Each version of Mangrove is a GitHub milestone, which groups the issues the version can't be released without.

## Context

We're about to plan the first version of Mangrove, in [#73](https://github.com/kybernetic-systems/mangrove/issues/73), and needed a way to group the work that makes up a version. The board holds one item in Development at a time,[^wip] so whatever groups a version mustn't take that place for months. Sub-issues already split one item into children, which start in Backlog and compete for capacity like any other item.[^children]

Aadit agreed on milestones on 2026-12-28. The plan is in [#72](https://github.com/kybernetic-systems/mangrove/issues/72).

## Options

1. **A milestone.**
   - Pros: it isn't a work item, so it stays off the board and outside the WIP limits. GitHub shows its progress as its issues close, and it has a description and an optional due date. The project already has a Milestone field, so the board can filter or group by it.
   - Cons: an issue can be in only one milestone, and a milestone has none of an issue's fields, such as assignees or priority. Its progress counts every closed issue, including aborted ones.
2. **A parent issue,** with the version's work as its sub-issues.
   - Pros: the project's Sub-issues progress field shows progress on the parent, and the version can be discussed in its issue.
   - Cons: it's a work item, so it either takes a place within the WIP limits for months, or waits in Backlog as an option nobody means to pull. Either needs an exception to the flow.
3. **An epic issue type.**
   - Pros: the version is easy to tell apart from other items.
   - Cons: the same problem as a parent issue, and a new type needs its own template and policies.
4. **A label, or a project field, for each version.**
   - Pros: simple, and an issue could carry several labels.
   - Cons: no progress or due date, and each version needs a new label or field option.
5. **A project iteration field.**
   - Pros: GitHub Projects supports it, and it has dates.
   - Cons: an iteration is a timebox of fixed length, which our flow doesn't use, and a version is defined by what it contains rather than by a period of time.

## Decision

Option 1. A milestone groups a version's work without being a work item, so it stays outside the flow and its limits, and GitHub already shows its progress and due date.

## Consequences

- The rules for using milestones, planned in [#72](https://github.com/kybernetic-systems/mangrove/issues/72), are in the [Definition of Workflow](reference-definition-of-workflow.md#milestones): how a milestone is named and described, which issues belong to it, which version is current, and when it closes.
- A milestone's progress counts aborted issues as closed, so an aborted issue leaves its milestone.
- The `github-issue` skill agrees on a milestone along with an issue's other fields, and the `github-project` skill creates, reads and closes milestones.
- When choosing among items of the same priority, the current version's issues are one sign of what the work needs next.
- The first version's milestone is `0.1.0`, which #73 fills.

[^wip]: [Limit work in progress to protect the reviewer](decision-wip-limits.md)

[^children]: [Definition of Workflow](reference-definition-of-workflow.md#work-items)
