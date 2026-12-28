---
description: What we mean by estimate, budget, measure, forecast and commitment
aliases:
  - Glossary
  - Vocabulary
---

# Planning vocabulary

Five words we use when planning work, with what each means here and how we use it. They follow [the Kanban Guide](publication-kanban-guide.md), which we [adopted as our method](decision-kanban-guide.md).[^kanban]

## Estimate

The relative size of a work item. We rarely need a number: work is right-sized instead, so an item that looks too big to finish within the service level expectation is split before it's committed.[^kanban]

For example, a settings page that bundles five unrelated options becomes five items.

## Budget

An allocation of a scarce resource. Money is only one such resource: attention, hours, compute, tokens and access to an environment can all be budgeted. We don't set budgets on work items. The concept matters when a resource is genuinely scarce.[^kanban]

For example, a month of paid compute is set aside for load testing. When it's spent, we stop and decide what to do next.

## Measure

An observation we learn from, never a target, because a measure that becomes a target stops being a good measure.[^goodhart] Our measures are the Kanban Guide's four flow metrics: WIP, throughput, work item age and cycle time.[^metrics]

For example, if cycle time became a target, work could be split into meaningless pieces and reviews rushed: the number would improve while the flow got worse.

## Forecast

An expectation that changes when circumstances change. Our forecast is the service level expectation, such as "85% of items finish within eight days", which holds for every item rather than one at a time.[^kanban][^sle] The Start date and Due date fields are forecasts too: they place items on GitHub's roadmap view, and they're updated when circumstances change.[^dow] So is a milestone's due date.[^milestones]

## Commitment

A promise to others, made only when it can reasonably be kept, and never to an experiment succeeding. A commitment is written in the issue's description, because the Start date and Due date fields are forecasts,[^dow] or, for a version, in its milestone's description.[^milestones]

For example, a team commits to a demo on a given date with what already works, rather than promising that a new feature will be in it.

[^kanban]: [Follow the Kanban Guide](decision-kanban-guide.md)

[^goodhart]: [Goodhart's law](https://en.wikipedia.org/wiki/Goodhart%27s_law), Wikipedia, read 2026-12-08.

[^metrics]: [The Kanban Guide](publication-kanban-guide.md#flow-metrics), p. 3.

[^sle]: [The Kanban Guide](publication-kanban-guide.md#defining-and-visualizing-the-workflow), p. 2.

[^dow]: [Definition of Workflow](reference-definition-of-workflow.md#fields)

[^milestones]: [Definition of Workflow](reference-definition-of-workflow.md#milestones)
