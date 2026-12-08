---
description: The Software Engineering team, people and bots alike, has Write access to every repository
date: 2026-11-22
superseded_by: decision-all-repository-write.md
deciders:
  - Aadit Shah
aliases:
  - Permissions
  - Teams
  - Repository access
---

# Give the team Write access everywhere

The Software Engineering team, people and their bot accounts alike, has Write access to every repository in the organization, through one setting.

## Context

The [bot account](decision-bot-account-per-person.md) needed access to the organization's repositories. On 22 November Aadit created the Software Engineering team, added himself and his bot, `aaditmshah-claude`, and gave the team Write access to every repository ([#13](https://github.com/kybernetic-systems/mangrove/issues/13)).

## Options

1. **Access per repository.**
   - Pros: each repository grants only what it needs.
   - Cons: every repository is configured separately.
2. **Write access to every repository, for the whole team.**
   - Pros: one setting, and nothing to do for a new repository.
   - Cons: every member can push to any repository that has no ruleset.

## Decision

Option 2, for now. The bot gets Write through the team, not Admin, so it can't change settings or bypass a ruleset.

## Consequences

- A repository without a ruleset doesn't protect its `main` from direct pushes, so every repository that matters needs one.
- Revisit as the organization grows.
