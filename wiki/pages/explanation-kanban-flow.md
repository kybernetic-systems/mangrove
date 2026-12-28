---
description: How work flows from idea to resolution, and why the flow is shaped the way it is
aliases:
  - Kanban flow
  - How we track work
---

# How work flows

Work flows through a Kanban board shaped around one fact: a person reviews more slowly than an agent writes. So review happens inside the phases it belongs to, the WIP limits hold new work back until the reviewer is ready, and the main forecast is how long items usually take. This page explains why. The exact statuses and policies are in the [Definition of Workflow](reference-definition-of-workflow.md).

## Kanban, kept small

We follow the [Kanban Guide](publication-kanban-guide.md), which defines Kanban as optimizing the flow of value through a process.[^guide] It's deliberately minimal: it asks for a Definition of Workflow, active management of the items in it, continuous improvement, and four flow metrics, and leaves the rest to each team.[^guide-dow][^guide-metrics] That suits a project with one developer and an agent. We took one more idea from the larger Kanban Method: everything before the commitment point is an option, and discarding options is expected.[^kanban]

The board lives in GitHub Projects, next to the issues and pull requests, because the bot accounts already work there.[^tools] GitHub can show the flow but can't enforce or measure it, and for now that's enough: the person moving the cards is the person who wrote the policies.[^visualize] [The board in GitHub's API](reference-github-projects.md) describes what GitHub's API can and can't read.

## The reviewer is the bottleneck

In the first week of working this way, Claude developed four items in about 17 minutes, and reviewing them took about 45.[^wip] That's no failing on either side. It's what happens when a machine writes and a person reads, and it decides how the rest of the flow works.

A Kanban system controls work in progress to create a pull system: new work starts only when there's a clear signal of capacity.[^guide-manage] Ours puts that signal at the reviewer. Development takes one item, because the reviewer can focus on one thing at a time. Planning and Ready for development share a limit of two, so planning can run at most two items ahead.[^wip] When everything is full, Claude stops and asks rather than finding other work, so the backpressure reaches the source.[^wip]

The shared limit is a small trick. Moving an approved plan from Planning to Ready for development doesn't change the count, so approving a plan never waits for space.[^wip]

## Review happens inside the work

The board once had separate statuses for waiting for review and being reviewed. In practice, each round of requested changes meant moving the item back and handing it between people, and those moves were easy to forget.[^statuses]

The deeper problem was what "ready for review" meant. An issue can have any number of pull requests. If the issue is ready for review when its first pull request is, its author can't go on with the second; if it isn't, the reviewer can't start on the first.[^statuses] What's reviewed is a plan or a pull request, never the issue.

So review moved into the phases it serves, like pair programming: the author drives, and the reviewer navigates. Plans are reviewed in Planning, and pull requests in Development, each as soon as it's ready, and a stack from the bottom up.[^statuses][^merge] The pull request already records whether changes were requested or the work approved, so the board doesn't repeat it.[^statuses]

The reviewer also merges. When a pull request in a stack merges, its branch is deleted, so GitHub moves the next one onto `main`, and our ruleset dismisses its approval.[^merge][^approval] A stack approved all at once would need approving twice. Instead, the reviewer merges each pull request as soon as they approve it, then reviews the next, and the stack lands from the bottom up without waiting for its author.[^merge] For that to work, a pull request marked ready for review must be ready to merge.[^merge] [How changes reach main](explanation-git-workflow.md) covers the rest of the git workflow.

## Committing to the work

Backlog items are options: we haven't committed to any of them.[^kanban] The next one to plan comes from the highest priority that has an item nothing blocks. Among those, whoever pulls chooses the one that should come next, weighing what the work needs, what people have said they want, and the board's order, and gives the reason. People set the priorities, and can say which item they want next, so prioritization stays with people.[^pull-order] The items the current version needs are one sign of what comes next. A version is a milestone rather than an item, so it stays outside the flow and its limits.[^milestones]

The commitment point is Ready for development. The reviewer crosses it by approving the plan, so the issue's timeline records who committed to the work, and when.[^statuses] It isn't where the work starts, though. Planning is work too, so planning and development are measured as separate processes, each with its own work in progress, and the whole workflow as a third.[^points] What we commit to is starting the work, not that it will succeed: many items are experiments, and a failed experiment still delivers what it was for, which is knowledge.[^kanban][^close-reasons]

## Forecasts aren't promises

We don't estimate or budget each item. Items are right-sized instead: one that looks too big is split before it's committed.[^kanban] Our forecast is the service level expectation, such as "85% of items finish within eight days", which describes every item rather than promising anything about one.[^kanban][^vocabulary]

The service level expectation also tells us when an item needs attention. An item older than it isn't late: it's one of the 15% we expected. It's a prompt to decide whether to continue, split or abort it.[^kanban] Until we have enough history to set one, that's a judgement.[^dow]

Promises are rarer. A commitment to others, such as a demo, is made only when it can reasonably be kept, and written in the issue's description, or for a version in its milestone's description.[^vocabulary]

## Finishing and aborting

An item finishes when its last pull request merges, and its issue closes as completed.[^statuses][^close-reasons] Aborting is a second way to finish: the issue closes as not planned, with the reason in a comment.[^close-reasons] Without it, an abandoned item would count as work in progress forever.[^kanban]

The two are kept apart because they measure different things. Cycle time and throughput describe delivered work, so aborted items stay out of them and are counted on their own, where a rising abort rate is a signal of its own.[^close-reasons] Only an aborted item can be reopened, because completed work stays done, and follow-up work is a new item.[^close-reasons]

An item can also spawn children, as sub-issues. They start in the backlog and compete for capacity like any other item, so a parent that finds more work than it planned gets it through the same flow.[^kanban]

## What could change

Most of this rests on the team being one person and an agent. When the team grows, the tool, time tracking and how roles are recorded are all due for another look.[^visualize][^time][^assignees]

[^guide]: [The Kanban Guide](publication-kanban-guide.md#definition-of-kanban), p. 1.

[^guide-dow]: [The Kanban Guide](publication-kanban-guide.md#defining-and-visualizing-the-workflow), p. 2.

[^guide-metrics]: [The Kanban Guide](publication-kanban-guide.md#flow-metrics), p. 3.

[^guide-manage]: [The Kanban Guide](publication-kanban-guide.md#actively-managing-items-in-the-workflow), p. 3.

[^kanban]: [Follow the Kanban Guide](decision-kanban-guide.md)

[^tools]: [Track work with GitHub Issues and Projects](decision-github-issues-and-projects.md)

[^visualize]: [Use GitHub Projects only to visualize the flow](decision-visualize-the-flow.md)

[^wip]: [Limit work in progress to protect the reviewer](decision-wip-limits.md)

[^statuses]: [Review inside Planning and Development](decision-board-statuses.md)

[^pull-order]: [Choose among the highest-priority items when pulling](decision-choose-among-highest-priority.md)

[^merge]: [The reviewer merges on approval](decision-reviewer-merges.md)

[^approval]: [Approve again after every push](decision-approval-after-push.md)

[^close-reasons]: [Record outcomes with GitHub's close reasons](decision-close-reasons.md)

[^vocabulary]: [Planning vocabulary](reference-planning-vocabulary.md)

[^dow]: [Definition of Workflow](reference-definition-of-workflow.md#service-level-expectation)

[^points]: [Measure planning, development and the whole workflow](decision-started-and-finished-points.md)

[^time]: [Defer time tracking](decision-defer-time-tracking.md)

[^assignees]: [Assign everyone working on an issue](decision-issue-assignees.md)

[^milestones]: [Track versions with GitHub milestones](decision-track-versions-with-milestones.md)
