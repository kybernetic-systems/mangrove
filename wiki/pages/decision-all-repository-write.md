---
description: The Software Engineering team, people and bots, has Write everywhere through All-repository write
date: 2026-11-22
deciders:
  - Aadit Shah
supersedes: decision-team-write-access.md
aliases:
  - Permissions
  - Teams
  - Repository access
  - Organization roles
---

# Give the team the All-repository write role

The Software Engineering team, people and their bot accounts alike, has Write access to every repository in the organization, through the organization role "All-repository write" assigned to the team.

## Context

The [bot account](decision-bot-account-per-person.md) needed access to the organization's repositories. On 22 November Aadit created the Software Engineering team, added himself and his bot, `aaditmshah-claude`, and gave the team Write access to every repository ([#13](https://github.com/kybernetic-systems/mangrove/issues/13)).

[Give the team Write access everywhere](decision-team-write-access.md) recorded this as "one setting" without naming it, and the bot account can't read the organization's roles to find out. On 8 December Aadit confirmed the setting: the team has the predefined organization role "All-repository write", which grants write access to every repository in the organization ([#34](https://github.com/kybernetic-systems/mangrove/issues/34)). This record names it, and restates the rest of the decision, which hasn't changed. The old record's wording left open whether the setting was the organization's base permission, so that option is listed below.

## Options

1. **Access per repository.**
   - Pros: each repository grants only what it needs.
   - Cons: every repository is configured separately.
2. **The organization's base permission set to Write.**
   - Pros: one setting.
   - Cons: it covers every member of the organization, not only the team.
3. **The All-repository write role, assigned to the team.**
   - Pros: one setting, covering the team's members and every repository, with nothing to do for a new repository.
   - Cons: every member of the team can push to any repository that has no ruleset.

## Decision

Option 3, for now. It covers only the team, unlike the base permission, and needs no setup for each repository. Bots get Write through the team, not Admin, so they can't change settings or bypass a ruleset.

## Consequences

- A repository without a ruleset doesn't protect its `main` from direct pushes, so every repository that matters needs one.
- A new member of the team, person or bot, gets Write everywhere by joining the team.
- A new repository gets the team's Write access without any setup.
- Revisit as the organization grows.
