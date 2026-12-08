---
description: Rules on who can push, approve and merge are enforced by GitHub, never by checks on anyone's machine
date: 2026-11-22
deciders:
  - Aadit Shah
aliases:
  - Enforcement
  - Guardrails
  - Client-side hooks
---

# Enforce the rules on GitHub

The rules on who can push, approve and merge are enforced by GitHub's rulesets and permissions. Nothing on a person's machine, such as a hook, a plugin or an instruction to Claude, enforces them.

## Context

While setting up [bot accounts](decision-bot-account-per-person.md), Claude built a Claude Code hook that checked its git commands, such as refusing pushes to `main`, and proposed a plugin or skill that told Claude to use its bot account in every repository ([#13](https://github.com/kybernetic-systems/mangrove/issues/13)). Aadit pointed out that a check on the client isn't security, and that the problem to solve was only separating the person's account from the bot's. The [environment variables](decision-identity-from-environment.md) already make Claude act as the bot, without it knowing.

## Options

1. **A hook on each machine that checks Claude's git commands.**
   - Pros: it stops a mistake before it reaches GitHub.
   - Cons: it runs only where it's installed, anyone can turn it off, and it tells Claude what not to do after the fact.
2. **A plugin or skill that tells Claude to use its bot account.**
   - Pros: works in every repository.
   - Cons: unnecessary, since the environment already makes Claude act as the bot, and an instruction isn't enforcement either.
3. **GitHub's rulesets and permissions.**
   - Pros: they hold for everyone, from every machine.
   - Cons: each repository needs a ruleset.

## Decision

Option 3. The hook was removed on 22 November, and no plugin was built. People choose how they work on their own machines, and GitHub protects `main`.

## Consequences

- [The main ruleset](reference-main-ruleset.md) requires review, signatures, linear history and passing checks.
- Using a bot account is each person's choice. A person who works with Claude from their own account is responsible for that.
- A repository without a ruleset doesn't protect its `main`, as [Write access for the team](decision-team-write-access.md) notes.
