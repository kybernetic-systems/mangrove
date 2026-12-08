---
description: Follow the Kanban Guide, with upstream Kanban's options and our own extensions
date: 2026-11-30
deciders:
  - Aadit Shah
aliases:
  - Kanban method
---

# Follow the Kanban Guide

We follow [the Kanban Guide](publication-kanban-guide.md), edition 2025.5, with upstream Kanban's view of the backlog as options, and a few extensions of our own.

## Context

Over the week before, we had designed our own flow: statuses that separated queues from activities, budgets for each item, and four resolutions (Success, Failure, Aborted and Overdue). Aadit wanted to follow Kanban, not Scrum, and asked whether we should adopt a tried and tested method instead of inventing one.

"Kanban" names two distinct methods:

- **The Kanban Guide,** by Daniel Vacanti and John Coleman: a few pages, deliberately minimal, about flow in one workflow.
- **The Kanban Method,** from David Anderson's school at Kanban University: large, with principles, practices, a maturity model and upstream Kanban, about evolutionary change across an organization.

The plan to record this decision is in [#15](https://github.com/kybernetic-systems/mangrove/issues/15).

## Options

1. **Keep our own process, without a published method.**
   - Pros: nothing to learn or map.
   - Cons: we'd justify everything from first principles, and reinvent what the methods already name.
2. **The Kanban Method, in full.**
   - Pros: thorough, with guidance for growing organizations.
   - Cons: most of its machinery, such as maturity levels and service delivery reviews, is for organizations, not one developer.
3. **The Kanban Guide, borrowing upstream Kanban from the Kanban Method.**
   - Pros: a small structure that our flow already fits: the Definition of Workflow, three practices and four flow metrics. Upstream Kanban treats everything before the commitment point as options, which are expected to be discarded.
   - Cons: the guide is silent on much of what we need, so our extensions are ours to define.

## Decision

Option 3. The guide expects every team to write its own Definition of Workflow, so our board isn't a reinvention: it's our Definition of Workflow. Adopting the guide gives us its names, and a source to cite.

Following the guide, we dropped the parts of our design that it replaces:

- **No per-item estimates or budgets.** Items are right-sized instead: an item too big to finish within the service level expectation is split.
- **No per-item forecasts.** The service level expectation, based on historical cycle time, is our forecast.
- **Committing means committing to start the work.** Upstream Kanban calls this the commitment point.

Our extensions:

- **Aborting** is a second finished point, so an aborted item doesn't count as work in progress forever.
- **Reopening:** an aborted item can be reopened, and goes back to the backlog.
- **Children** spawned by an item start in the backlog and compete for resources like any other item.

## Consequences

- The reference for our board becomes our Definition of Workflow.
- Our measures are the guide's four flow metrics: WIP, throughput, work item age and cycle time. An item older than the service level expectation gets a decision to continue, split or abort it.
- The service level expectation is based on history. Until enough items have finished, we don't set one, and judgement stands in for it, where the guide would allow a best guess.
- Examples in our documentation avoid Scrum's terms, such as sprints and velocity.
