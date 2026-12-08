---
description: GitHub Projects only visualizes the flow; it doesn't enforce our policies or measure the flow
date: 2026-11-30
deciders:
  - Aadit Shah
aliases:
  - Flow tooling
---

# Use GitHub Projects only to visualize the flow

The Mangrove board in GitHub Projects only visualizes our flow. We follow the policies ourselves, and measuring the flow waits until it's worth doing.

## Context

Aadit's reservation was that GitHub Projects isn't the best place for a proper Kanban board. It lacks what a Kanban tool usually has:

- WIP limits are only shown, never enforced, and the API can't read them.
- There are no transition rules: any status can move to any other.
- There are no flow analytics, such as a cumulative flow diagram, a cycle time scatterplot or a work item age chart.
- Only a blocking issue marks a card as blocked. Nothing marks work blocked for other reasons, such as waiting on a person.

It does keep a timestamped history of every status change in each issue's timeline, which is the data the flow metrics need. The plan to record this decision is in [#15](https://github.com/kybernetic-systems/mangrove/issues/15).

## Options

1. **Stay on GitHub Projects and only visualize the flow,** doing everything else later.
   - Pros: no new tool or work, and nothing is lost: the timelines keep the history.
   - Cons: the policies hold only by convention, and there are no metrics.
2. **Stay on GitHub Projects and build our own tooling,** such as a skill that follows the policies and a script that computes the flow metrics from the timelines.
   - Pros: enforcement for agents, and real metrics.
   - Cons: tooling to build and maintain, before there's enough history to measure.
3. **Add ActionableAgile for analytics,** exporting the timelines to it.
   - Pros: Daniel Vacanti's own analytics tool.
   - Cons: a subscription and a manual export.
4. **Move to Businessmap,** formerly Kanbanize.
   - Pros: real WIP limits, transition rules and full Kanban analytics.
   - Cons: a new tool with new bot identities, and the board split from the issues and pull requests it tracks.
5. **Move to Jira.**
   - Pros: workflow rules, WIP limits and flow charts built in.
   - Cons: heavyweight, and [already ruled out](decision-github-issues-and-projects.md).

## Decision

Option 1. With one developer, the person moving the cards is the person who wrote the policies, so enforcing them matters little. Switching tools would give up what made GitHub the choice: the bot accounts already work there.

## Consequences

- We follow the policies, including the WIP limits, by convention. Claude follows them through the `github-project` skill ([#17](https://github.com/kybernetic-systems/mangrove/issues/17)).
- When the flow metrics are worth having, we compute them ourselves from the timelines.
- We revisit the tool when the team grows, or when the workarounds cost more than a dedicated tool.
