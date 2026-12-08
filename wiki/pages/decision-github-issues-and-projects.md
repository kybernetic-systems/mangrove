---
description: Track work with GitHub Issues and an organization project, rather than Jira, Linear or Plane
date: 2026-11-23
deciders:
  - Aadit Shah
aliases:
  - Issue tracker
---

# Track work with GitHub Issues and Projects

We track work with GitHub Issues, on a board in a GitHub Project owned by the organization, with the issues public.

## Context

Mangrove needed a way to create, prioritise and track work. Knowledge lives in the wiki, in version control, where it's reviewed like code. Work items are different: people outside the project need to file them, and they change state constantly, so they belong outside the repository.

The deciding factor was identity. Each person works with Claude through their own bot account on GitHub ([#13](https://github.com/kybernetic-systems/mangrove/issues/13)), which had just been set up. Any other tool would need that separation set up again: an account for each bot, its credentials, its permissions and its attribution.

The plan to record this decision is in [#15](https://github.com/kybernetic-systems/mangrove/issues/15).

## Options

1. **GitHub Issues and Projects.**
   - Pros: free, and the bot accounts already work there. Claude works with it through `gh`. Issues link to pull requests and commits, and a pull request can close its issue. Issue types, sub-issues, custom fields, boards and roadmaps cover most of what a tracker needs.
   - Cons: issues on a public repository are public. Reporting is weaker than Jira's.
2. **Linear.**
   - Pros: the best user experience of these, opinionated about workflow, with a good GitHub integration and support for agents.
   - Cons: paid beyond its free tier. Every person and bot needs an identity there too, and the planning lives with another vendor.
3. **Jira.**
   - Pros: the most powerful: custom workflows, permissions and reporting. Free for small teams.
   - Cons: heavy and slow to set up, and more than a small team needs. Bots need their own identities again.
4. **Plane,** an open-source tracker.
   - Pros: can be self-hosted, so we'd own the data.
   - Cons: we'd run and maintain it, its ecosystem is smaller, and bots need identities again.
5. **A tracker inside the repository,** such as Backlog.md or git-bug.
   - Pros: version-controlled, like the wiki.
   - Cons: shared state causes merge conflicts, there are no notifications, and outsiders can't file bugs.

## Decision

Option 1, with public issues. It keeps the work next to the code and the pull requests that carry it out, and it needs no new identities.

## Consequences

- The board is the organization's project #3, "Mangrove".
- Anyone can read the project's issues and plans.
- GitHub's limits as a Kanban tool become ours, such as WIP limits it shows but doesn't enforce. We revisit the choice if planning outgrows GitHub.
