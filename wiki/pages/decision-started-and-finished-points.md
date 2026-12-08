---
description: Planning, development and the whole workflow each have their own started and finished points
date: 2026-12-08
deciders:
  - Aadit Shah
aliases:
  - Started point
  - Finished point
  - Work in progress
---

# Measure planning, development and the whole workflow

Planning and development are separate processes, each with its own started and finished points, and the whole workflow is a third. Each one has its own work in progress, cycle time and throughput.

| Process        | Started            | Finished                     | Work in progress                                |
| -------------- | ------------------ | ---------------------------- | ----------------------------------------------- |
| Planning       | Enters Planning    | Enters Ready for development | Planning                                        |
| Development    | Enters Development | Enters Resolved              | Development                                     |
| Whole workflow | Enters Planning    | Enters Resolved              | Planning, Ready for development and Development |

Ready for development is a queue between the two processes, so it's part of the whole workflow but of neither process. An item aborted before it finishes a process finishes that process, and the whole workflow, when it enters Resolved.

## Context

The [Kanban Guide](publication-kanban-guide.md) defines work in progress as the items between a started point and a finished point, and allows a workflow more than one of each. Its flow metrics are measured between those points.

The plan for [#15](https://github.com/kybernetic-systems/mangrove/issues/15) had a single started point, Ready for development, which is also upstream Kanban's [commitment point](decision-kanban-guide.md). That left Planning outside the work in progress, although it has a [WIP limit](decision-wip-limits.md) of its own, shared with Ready for development, and although planning takes real work, including the reviewer's.

## Options

1. **One started point, at Ready for development.**
   - Pros: the started point and the commitment point coincide, as in upstream Kanban.
   - Cons: Planning is limited but not measured, and the WIP the metrics report differs from what the limits control.
2. **One started point, at Planning.**
   - Pros: everything the limits control is measured.
   - Cons: planning and development are mixed in one cycle time, though they're different work with different limits.
3. **Separate processes, with planning running until an item enters Development.**
   - Pros: planning's work in progress matches its shared limit, which covers Planning and Ready for development.
   - Cons: Ready for development is a queue, so planning's cycle time would include time spent waiting for development, not planning.
4. **Separate processes, with each process covering only its active status.**
   - Pros: each process measures only active work, and the whole workflow still gives the total, queue included.
   - Cons: three sets of metrics instead of one, and the shared limit spans a process and a queue rather than one process.

## Decision

Option 4. Planning and development are separate processes, so they're counted separately. Ready for development is a queue, not active work, so it belongs to neither process, only to the whole workflow.

## Consequences

- Ready for development remains the commitment point, but it's no longer a started point.
- The shared limit controls Planning and the queue after it, so planning stops when approved plans are waiting, even though the queue isn't part of planning's work in progress.
- When we measure the flow, we compute work in progress, cycle time and throughput for planning, development and the whole workflow.
