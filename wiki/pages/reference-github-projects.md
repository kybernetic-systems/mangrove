---
description: How our board is stored in GitHub, what the API can read and change, and how to read status history
aliases:
  - GitHub Projects API
  - Project board API
  - Status history
---

# The board in GitHub's API

Our board is the organization project Mangrove, read and changed through GitHub's GraphQL API. The status and position live on the project, while priority, dates and everything else live on the issue. Milestones live on the repository, and are changed through the REST API. The API can read and change everything we use except the WIP limits, and each issue's timeline records every move. The `github-project` skill holds the queries.[^skill]

## Where the data lives

| Data                           | Lives on       | Read with                                     | Changed with                                       |
| ------------------------------ | -------------- | --------------------------------------------- | -------------------------------------------------- |
| Status                         | The project    | `fieldValueByName(name: "Status")` on an item | `updateProjectV2ItemFieldValue`, with an option ID |
| Position                       | The project    | The order of the project's `items`            | `updateProjectV2ItemPosition`                      |
| Priority, Start date, Due date | The issue      | `issueFieldValues` on the issue               | `setIssueFieldValue`                               |
| Blockers                       | The issue      | `blockedBy` on the issue                      | `addBlockedBy` and `removeBlockedBy`               |
| Assignees, type, labels        | The issue      | `gh issue view`                               | `gh issue edit`                                    |
| Open or closed, and the reason | The issue      | `gh issue view --json state,stateReason`      | `gh issue close --reason` and `gh issue reopen`    |
| An issue's milestone           | The issue      | `gh issue view --json milestone`              | `gh issue edit --milestone`                        |
| Milestones                     | The repository | The REST API's `milestones`                   | The REST API's `milestones`                        |

The skill holds a tested query or command for each of these.[^skill]

- **Status** is a single-select field on the project, with one option per status. A value is set by the option's ID, not its name.[^api] Each option's description holds its WIP limit as text, such as "Limit 1." for Development.[^status]
- **Issue status:** GitHub also has its own issue statuses, in public preview, which the API reads as `status` on an issue. We use the project's Status field instead.[^project-status][^issues]
- **Position:** the project's items come back in their manual position order, the only order the API offers, and `updateProjectV2ItemPosition` changes it.[^schema] The Kanban view sorts each column by priority.[^view] Within a column, an item can be dragged above or below other items of the same priority, but not past an item of another priority.[^reorder] GitHub's docs say a sorted board can't be reordered at all.[^layout] A drag within a priority changes the position the API returns, so the board and the API agree on the order of items with the same priority.[^drag] People can arrange items of one priority to show which they'd prefer next, and whoever pulls takes that into account.[^pull-order]
- **Priority and the dates** are issue fields of the organization, not fields of the project, so they're set on the issue.[^skill][^issues]
- **Milestones** belong to the repository, and the skill creates, changes and closes them with the REST API.[^skill] The project shows an issue's milestone in its Milestone field.[^fields]

The IDs can be looked up by name in one query, so the skill doesn't store them.[^skill] The items query takes a filter, such as `is:open is:issue`, so a read skips resolved items.[^skill]

## What the API can't do

- **Read the WIP limits.** A column's limit belongs to the view. The API exposes a view's layout, filter, sorting, grouping and visible fields, but not its column limits.[^schema] The limits are in the [Definition of Workflow](reference-definition-of-workflow.md#controlling-work-in-progress), and the Status options' descriptions repeat them.[^status][^visualize]
- **Enforce the WIP limits.** GitHub highlights a column over its limit, but doesn't stop anyone, or any automation, from adding cards to it.[^layout] For example, opening a pull request that links an issue moves the issue to Development, whatever the limit.[^automations]

## Status history

Every move adds a `ProjectV2ItemStatusChangedEvent` to the issue's timeline, with its time in UTC, its actor, the previous and the new status, and its project.[^schema] Moves the board's automations make have the actor `github-project-automation`. The events also have a `wasAutomated` field, but it's false even for the automation's moves.[^history] For example, #13's timeline shows the automation adding it to Backlog, then two pulls by Claude, Aadit's approval of its plan, and the automation moving it to Resolved when it closed.[^history]

Setting an item to the status it already has adds no event: #17 was set to Development while it was in Development, and its history shows no new move.[^noop]

Flow metrics will be computed from these events and each issue's close reason, which tells an aborted item from a finished one.[^metrics]

[^skill]: [`.claude/skills/github-project/SKILL.md`](../../.claude/skills/github-project/SKILL.md)

[^api]: [Using the API to manage Projects](https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/using-the-api-to-manage-projects), read 2026-12-08.

[^fields]: The Mangrove project's fields, queried on 2026-12-28: it has a Milestone field of type `MILESTONE`.

[^status]: The Mangrove project's Status field, queried on 2026-12-08.

[^project-status]: [Use the project's status, not GitHub's issue statuses](decision-project-status.md)

[^issues]: [GraphQL reference: Issues](https://docs.github.com/en/graphql/reference/issues), read 2026-12-08, and the schema, queried on 2026-12-08.

[^schema]: [GraphQL reference: Projects](https://docs.github.com/en/graphql/reference/projects), read 2026-12-08, and the schema, queried on 2026-12-08.

[^view]: The Mangrove project's Kanban view, queried on 2026-12-08: its `sortByFields` is Priority, ascending.

[^pull-order]: [Choose among the highest-priority items when pulling](decision-choose-among-highest-priority.md)

[^drag]: [#46](https://github.com/kybernetic-systems/mangrove/issues/46#issuecomment-7528187335): after Aadit dragged #46 above #45 on 2026-12-09, the API returned #46 first.

[^reorder]: Aadit's test on the board, reported on 2026-12-08 in [#34](https://github.com/kybernetic-systems/mangrove/issues/34).

[^layout]: [Customizing the board layout](https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-board-layout), read 2026-12-08.

[^visualize]: [Use GitHub Projects only to visualize the flow](decision-visualize-the-flow.md)

[^automations]: [Definition of Workflow: Automations](reference-definition-of-workflow.md#automations)

[^history]: [#13](https://github.com/kybernetic-systems/mangrove/issues/13)'s status history, read on 2026-12-08.

[^noop]: [#17](https://github.com/kybernetic-systems/mangrove/issues/17), set to Development on 2026-12-08 while it was in Development, and its status history read afterwards.

[^metrics]: [Definition of Workflow: Metrics](reference-definition-of-workflow.md#metrics)
