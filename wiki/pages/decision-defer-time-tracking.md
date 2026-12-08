---
description: Don't track the time spent on work items yet; revisit when someone needs the data
date: 2026-11-30
deciders:
  - Aadit Shah
aliases:
  - Time tracking
---

# Defer time tracking

We don't track the time spent on work items for now.

## Context

While reconsidering a rule for overdue items, which later went with [per-item budgets](decision-kanban-guide.md) and [the Overdue resolution](decision-close-reasons.md), Aadit wanted to know how much time each work item consumed. That's accounting, and GitHub Projects has no time tracking built in. He judged that it isn't mature enough to track time properly, and that it would be too much ceremony for one developer.

The plan to record this decision is in [#15](https://github.com/kybernetic-systems/mangrove/issues/15).

## Options

1. **Track time on GitHub,** in a field or in comments.
   - Pros: next to the work.
   - Cons: GitHub has no support for it, so it's all manual.
2. **Track time in a dedicated tool,** such as Harvest or Toggl.
   - Pros: proper timesheets and reports.
   - Cons: another tool and another habit, for data nothing uses yet.
3. **Defer it.**
   - Pros: no ceremony. Kanban's forecasts work from the board's timestamps, not from effort.
   - Cons: we can't tell how much time an item took.

## Decision

Option 3. Nothing would use the data yet: time logs pay off when someone decides something with them, such as billing a client or reporting hours. With one developer, we already know where the time goes. Logging hours is also the habit that slips first under pressure, and an incomplete log is worse than none, because it looks trustworthy.

## Consequences

- The flow metrics don't need time logs, so we lose nothing for forecasting.
- We revisit time tracking when a second person joins, when hourly billing or reporting comes up, or when we need to know where the time goes. If it comes back, it comes back as accounting, in its own tool.
