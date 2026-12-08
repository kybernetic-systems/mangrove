---
description: Claude runs as its person's Unix user and could use their credentials, a risk we accept
date: 2026-11-23
deciders:
  - Aadit Shah
aliases:
  - Unix user
  - Sandbox
  - Accepted risk
---

# Accept that Claude runs as its person

Claude runs as its person's own Unix user, so it could read their SSH keys and `gh` login and act as them. We accept that risk.

## Context

A [bot account](decision-bot-account-per-person.md) gives Claude its own identity, but it attributes work rather than isolating Claude. Claude Code runs commands as the Unix user who started it, and that user can read the person's `~/.ssh` and `~/.config/gh`. The research for [#13](https://github.com/kybernetic-systems/mangrove/issues/13) noted this, and listed ways to close it.

## Options

1. **A separate Unix user or a container for Claude.**
   - Pros: Claude can't read the person's credentials.
   - Cons: separate files and permissions for every person, and a harder setup.
2. **Claude Code's sandbox, with rules that deny reading the credential paths.**
   - Pros: no second user.
   - Cons: rules to keep up to date as tools and paths change.
3. **Accept the risk.**
   - Pros: nothing more to set up.
   - Cons: nothing on the machine stops Claude acting as its person.

## Decision

Option 3. In Aadit's judgement, Claude acting as its person is unlikely, and if it happens, it can be detected and fixed.

## Consequences

- The bot account makes honest attribution the default, not a guarantee. A commit Claude signed with its person's key would look like the person's own.
- Revisit if an agent ever acts as its person, or when agents run without a person watching.
