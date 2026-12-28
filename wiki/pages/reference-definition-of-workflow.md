---
description: How work flows on our board, from work items and statuses to WIP limits, policies and automations
aliases:
  - DoW
  - Board
  - Workflow
---

# Definition of Workflow

How work flows through the Mangrove board: what a work item is, where it starts and finishes, its statuses, how work in progress is limited, and the policies we follow. The [Kanban Guide](publication-kanban-guide.md) calls this a Definition of Workflow, and requires one of every team.[^guide-dow]

## Work items

A work item is a GitHub issue in the `kybernetic-systems/mangrove` repository, on the organization's project #3, "Mangrove".[^tools]

Each issue has a type, and its template gives it sections:[^templates]

| Type  | Template   | Sections                                                           |
| ----- | ---------- | ------------------------------------------------------------------ |
| Task  | Task       | Context, Scope, Acceptance criteria                                |
| Story | Story      | Context, Scope, Acceptance criteria                                |
| Bug   | Bug report | What happened, What should happen, Steps to reproduce, Environment |

Planning adds the sections Decisions, Steps and Out of scope.[^templates]

An item can spawn children, as sub-issues. Children start in Backlog and compete for capacity like any other item.[^kanban]

### Labels

Issues use GitHub's default labels, plus any added when a need arises.[^labels] Each issue's labels are chosen on their own merits, even when a label repeats its type.[^labels-independent]

### Milestones

Each version of Mangrove is a GitHub milestone. A milestone isn't a work item, so it's off the board and outside the WIP limits.[^milestones]

These rules were planned in [#72](https://github.com/kybernetic-systems/mangrove/issues/72):

- **The title** is the version number the release will carry, such as `0.1.0`.
- **The description** says what the version is for: who it's for and what it lets them do. A commitment, such as a promise to the version's users, is written there too.
- **The due date** is optional, and a forecast, like the Start date and Due date fields.
- **Its issues** are those the version can't be released without. An issue is in at most one milestone. Research and process items, and the children of an issue in a milestone, join one only when the version needs them. Pull requests aren't given milestones: their issues are.
- **An aborted issue leaves its milestone,** because a milestone's progress counts every closed issue, whatever its close reason.
- **The current version** is the open milestone with the lowest version number. Its issues are one sign of what the work needs next when [pulling](#pulling).
- **When the version is released,** its milestone closes. An issue still open in it turned out not to be needed for the version, so it moves to the next milestone or leaves it. How versions are released is researched in [#55](https://github.com/kybernetic-systems/mangrove/issues/55).

## Started and finished

Planning and development are separate processes, and the whole workflow is a third. Each has its own started and finished points, and its own work in progress.[^points]

| Process        | Started            | Finished                     | Work in progress                                |
| -------------- | ------------------ | ---------------------------- | ----------------------------------------------- |
| Planning       | Enters Planning    | Enters Ready for development | Planning                                        |
| Development    | Enters Development | Enters Resolved              | Development                                     |
| Whole workflow | Enters Planning    | Enters Resolved              | Planning, Ready for development and Development |

Ready for development is a queue between the two processes, so it's part of the whole workflow but of neither process.[^points] An item aborted before it finishes a process finishes that process, and the whole workflow, when it enters Resolved.[^points] Its issue is closed as completed if it was finished, or as not planned if it was aborted.[^close-reasons]

Ready for development is the commitment point: the reviewer crosses it by approving the plan.[^statuses]

## Statuses

The status is the project's Status field. The issue status GitHub shows in the repository isn't used.[^project-status]

| Status                | Meaning                                               |
| --------------------- | ----------------------------------------------------- |
| Backlog               | Not selected for development. Items here are options. |
| Planning              | Being planned, and the plan reviewed.                 |
| Ready for development | Planned and approved, waiting to be developed.        |
| Development           | Being developed, and its pull requests reviewed.      |
| Resolved              | Finished or aborted. Its issue is closed.             |

Sources: the statuses,[^statuses] and the Kanban Guide's upstream options.[^kanban]

```mermaid
stateDiagram-v2
    state "Ready for development" as Ready
    [*] --> Backlog
    Backlog --> Planning: pulled
    Planning --> Planning: changes requested on the plan
    Planning --> Ready: plan approved by the reviewer
    Ready --> Development: pulled
    Development --> Development: changes requested on a pull request
    Development --> Resolved: last pull request merged, closed as completed
    Backlog --> Resolved: aborted, closed as not planned
    Planning --> Resolved: aborted, closed as not planned
    Ready --> Resolved: aborted, closed as not planned
    Development --> Resolved: aborted, closed as not planned
    Resolved --> Backlog: reopened, if closed as not planned
    Resolved --> [*]
```

## Controlling work in progress

| Statuses                           | Limit                 |
| ---------------------------------- | --------------------- |
| Development                        | 1 item                |
| Planning and Ready for development | 2 items, between them |

GitHub shows a column's limit without enforcing it, and can't show a limit shared by two columns, so we keep the limits ourselves.[^wip][^visualize] Moving an item from Planning to Ready for development doesn't change the shared count.[^wip]

When no item can be pulled, Claude stops and asks Aadit what to do next. Urgent items wait for Development to free up, like any other item.[^wip]

## Policies

### Pulling

- Pull an item only when its next status has capacity.[^wip]
- Pull from the highest priority that has an item nothing blocks. Among those items, choose the one that should come next, by what the work needs, what people have said they want, and the board's order, and give the reason when you pull.[^pull-order]

### Planning

- Planning requires no fields.[^issue-15]
- The author of a plan writes it into the issue. The reviewer approves it by moving the item to Ready for development, or asks for changes on the issue, and the item stays in Planning.[^statuses]

### Development and review

- Pull requests are reviewed while the item is in Development, as each one is ready, and a stack from the bottom up.[^statuses][^pr-roles]
- Requested changes are handled on the pull request, and the item stays in Development.[^statuses]

### Pull requests

- Every pull request belongs to an issue, and only the issue goes on the board. An issue can have any number of pull requests, and the last one resolves it.[^pr-roles]
- The author opens a pull request as a draft, then marks it ready and requests a review. Ready for review means ready to merge: work that isn't ready to land stays a draft.[^pr-roles]
- Anyone but the author reviews it, and Claude's approval counts.[^pr-roles]
- The reviewer resolves review threads, and the author replies to each one with the fix.[^pr-roles]
- The reviewer merges each pull request by a fast-forward push as soon as they approve it, then reviews the next one, so a stack is reviewed and merged from the bottom up.[^pr-roles] [Merge a pull request](howto-merge-a-pull-request.md) and [Stack pull requests](howto-stack-pull-requests.md) give the steps.
- Any push after an approval, including a restack, needs a new approval.[^approval] So does a change of base branch, which GitHub makes itself when the pull request below merges and its branch is deleted. That's why a stack is reviewed only from the bottom up.[^pr-roles]
- When `main` moves on before a pull request is reviewed, or after it's approved, the author rebases it, and the reviewer approves it again. [The ruleset](reference-main-ruleset.md) requires the latest push to be approved by someone other than whoever pushed it.[^pr-roles]
- Pull requests have no assignees.[^pr-roles]

### Assignees

- An issue's assignees are everyone working on it, from planning to review. Anyone can be assigned or unassigned at any time, in any status.[^assignees]
- Who plans, implements and reviews is agreed per issue, by discussion.[^assignees]

### Aging

When an item's age passes the service level expectation, we decide whether to continue, split or abort it. Until there's a service level expectation, that's a judgement.[^kanban]

### Finishing, aborting and reopening

- An item finishes when its last pull request merges. Its issue closes as completed, and the item moves to Resolved.[^statuses][^close-reasons]
- An item can be aborted from any unresolved status. Close its issue as not planned, with the reason in a comment, and the board moves it to Resolved.[^close-reasons][^auto-close] Remove it from its milestone, if it has one. Moving the item to Resolved by hand closes it as completed instead.[^auto-close]
- Only an issue closed as not planned can be reopened, and it goes back to Backlog. Completed work stays resolved, and follow-up work gets a new item.[^close-reasons]

### Metrics

We don't measure the flow yet. When we do, we'll compute the flow metrics from the issues' timelines, for planning, development and the whole workflow, and leave aborted items out of cycle time and throughput, counting them separately.[^visualize][^points][^close-reasons] We don't track time.[^time]

## Service level expectation

Not set yet. It needs enough finished items to base it on their cycle times.[^kanban]

## Fields

| Field      | Values                    | Use                                                                                             |
| ---------- | ------------------------- | ----------------------------------------------------------------------------------------------- |
| Status     | The five statuses         | Where the item is in the flow.                                                                  |
| Priority   | Urgent, High, Medium, Low | Which items are pulled first.                                                                   |
| Start date | A date                    | Optional. A forecast, which places the item on the roadmap.                                     |
| Due date   | A date                    | Optional. A forecast, which places the item on the roadmap.                                     |
| Milestone  | An open milestone         | Optional. The version that can't be released without the item, as in [Milestones](#milestones). |

The dates are forecasts, updated when circumstances change. A commitment, such as a demo or a legal deadline, is written in the issue's description instead,[^issue-15] or, for a version, in its milestone's description.

## Automations

The project has GitHub's built-in workflows turned on. [The board in GitHub's API](reference-github-projects.md) describes how the board's data is stored and read. What we've seen the workflows do:

- **New issues and sub-issues** are added to the project, in Backlog.[^backlog]
- **Closing an issue** moves it to Resolved.[^closed]
- **Moving an item to Resolved** closes its issue as completed.[^auto-close]
- **Linking a pull request to an issue** moves the issue to Development.[^linked]
- **Merging a pull request** moved its issue to Development a moment before closing the issue moved it to Resolved.[^merged]

[^guide-dow]: [The Kanban Guide](publication-kanban-guide.md#defining-and-visualizing-the-workflow), p. 2.

[^tools]: [Track work with GitHub Issues and Projects](decision-github-issues-and-projects.md)

[^templates]: [The issue templates](../../.github/ISSUE_TEMPLATE/)

[^kanban]: [Follow the Kanban Guide](decision-kanban-guide.md)

[^labels]: [Keep GitHub's default labels](decision-default-labels.md)

[^labels-independent]: [Choose labels independently of other fields](decision-labels-independent-of-type.md)

[^statuses]: [Review inside Planning and Development](decision-board-statuses.md)

[^close-reasons]: [Record outcomes with GitHub's close reasons](decision-close-reasons.md)

[^points]: [Measure planning, development and the whole workflow](decision-started-and-finished-points.md)

[^project-status]: [Use the project's status, not GitHub's issue statuses](decision-project-status.md)

[^wip]: [Limit work in progress to protect the reviewer](decision-wip-limits.md)

[^visualize]: [Use GitHub Projects only to visualize the flow](decision-visualize-the-flow.md)

[^pull-order]: [Choose among the highest-priority items when pulling](decision-choose-among-highest-priority.md)

[^milestones]: [Track versions with GitHub milestones](decision-track-versions-with-milestones.md)

[^issue-15]: [#15](https://github.com/kybernetic-systems/mangrove/issues/15)

[^assignees]: [Assign everyone working on an issue](decision-issue-assignees.md)

[^pr-roles]: [The reviewer merges on approval](decision-reviewer-merges.md)

[^approval]: [Approve again after every push](decision-approval-after-push.md)

[^time]: [Defer time tracking](decision-defer-time-tracking.md)

[^auto-close]: [#9](https://github.com/kybernetic-systems/mangrove/issues/9), closed by the project when moved to Resolved on 2026-12-02.

[^backlog]: [#25](https://github.com/kybernetic-systems/mangrove/issues/25), added to Backlog by the project's automation on 2026-12-02.

[^closed]: [#12](https://github.com/kybernetic-systems/mangrove/issues/12), moved to Resolved by the project's automation when closed on 2026-12-02.

[^linked]: [#6](https://github.com/kybernetic-systems/mangrove/issues/6), moved to Development when [#19](https://github.com/kybernetic-systems/mangrove/pull/19) was opened on 2026-12-01.

[^merged]: [#7](https://github.com/kybernetic-systems/mangrove/issues/7) and [#8](https://github.com/kybernetic-systems/mangrove/issues/8), when their pull requests merged on 2026-12-02.
