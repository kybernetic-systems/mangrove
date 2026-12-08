---
description: Why each person works with Claude through a bot account of their own, and how to set one up
---

# Bot accounts

Pages about the bot accounts people work with Claude through, and the decisions behind them.

## Pages

### The decisions

- [Give each person a bot account](decision-bot-account-per-person.md) — Each person works with Claude through a GitHub machine account of their own, named after them
- [Set the bot's identity through the environment](decision-identity-from-environment.md) — Claude works in its person's clone, acting as the bot through environment variables in user settings
- [Enforce the rules on GitHub](decision-enforce-on-github.md) — Rules on who can push, approve and merge are enforced by GitHub, never by checks on anyone's machine
- [Accept that Claude runs as its person](decision-shared-unix-user.md) — Claude runs as its person's Unix user and could use their credentials, a risk we accept
- [Give the team Write access everywhere](decision-team-write-access.md) — The Software Engineering team, people and bots alike, has Write access to every repository
