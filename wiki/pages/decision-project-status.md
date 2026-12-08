---
description: The project's Status field is the one source of truth for status, not GitHub's issue statuses
date: 2026-11-24
deciders:
  - Aadit Shah
aliases:
  - Issue statuses
---

# Use the project's status, not GitHub's issue statuses

An issue's status is the Status field of the Mangrove project, and the issue status GitHub shows in the repository isn't used.

## Context

On 2026-11-23, GitHub [released issue statuses and repository boards](https://github.blog/changelog/2026-11-23-issue-statuses-and-repository-boards-are-in-public-preview/) as a public preview. Issue statuses are separate from a project's Status field, so an issue now had two statuses: the one on our board, and GitHub's.

- **GitHub's statuses are fixed:** Backlog, Todo, In progress, In review, Done, Not planned and Duplicate.
- **The two stay in step only where the names match.** Of [our statuses](decision-board-statuses.md), only Backlog did.
- **Built-in automations change the issue status,** for example to In review when an open pull request is linked. They don't follow our workflow.

Aadit sent GitHub feedback asking for configurable statuses, WIP limits and automations we can change. The plan to record this decision is in [#15](https://github.com/kybernetic-systems/mangrove/issues/15).

## Options

1. **The project's Status field is the only source of truth, and the issue status is ignored.**
   - Pros: our statuses express our workflow, and nothing moves them but us.
   - Cons: the issue status still shows in the repository, and drifts from the real one.
2. **Rename our statuses to match GitHub's, so the two stay in step.**
   - Pros: one status, visible on the issue itself.
   - Cons: GitHub's seven statuses can't express our workflow, and its automations would then move our board's items too.
3. **Move to issue statuses entirely.**
   - Pros: no project needed for status.
   - Cons: the same as option 2, and the feature is a preview that may change.

## Decision

Option 1. Only the project's statuses fit our workflow, and issue statuses can't be configured yet.

## Consequences

- People and agents read the status from the board, never from the issue.
- Backlog matches in both, so syncing it does no harm.
- If GitHub makes issue statuses configurable, we can reconsider and drop the duplicate.
