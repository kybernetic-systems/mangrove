---
description: Why each person works with Claude through a bot account of their own, and how to set one up
---

# Bot accounts

Pages about the bot accounts people work with Claude through: why they exist, how to set one up, and the decisions behind them.

## Pages

### How it works

- [Why Claude has its own account](explanation-bot-accounts.md) — Why each person works with Claude through a bot account, and what that does and doesn't guarantee
- [Set up a bot account](howto-set-up-a-bot-account.md) — Set up a GitHub bot account for your Claude, from creating it to checking that Claude acts as it
- [Organization access](reference-organization-access.md) — Who owns the kybernetic-systems organization, the team's access, and each repository's ruleset

### The decisions

- [Give each person a bot account](decision-bot-account-per-person.md) — Each person works with Claude through a GitHub machine account of their own, named after them
- [Set the bot's identity through the environment](decision-identity-from-environment.md) — Claude works in its person's clone, acting as the bot through environment variables in user settings
- [Enforce the rules on GitHub](decision-enforce-on-github.md) — Rules on who can push, approve and merge are enforced by GitHub, never by checks on anyone's machine
- [Accept that Claude runs as its person](decision-shared-unix-user.md) — Claude runs as its person's Unix user and could use their credentials, a risk we accept
- [Give the team the All-repository write role](decision-all-repository-write.md) — The Software Engineering team, people and bots, has Write everywhere through All-repository write
- [Keep signing keys separate](decision-separate-signing-keys.md) — Everyone, people and bots, has one SSH key to authenticate with and a separate one to sign with

### Related decisions

- [Sign every commit](decision-sign-every-commit.md) — Everyone signs every commit with an SSH key, and the main ruleset rejects unsigned commits
- [Leave out co-author trailers](decision-no-co-author-trailer.md) — Commits and pull requests from a bot account carry no co-author trailer or generated-with footer
- [Make Claude a code owner of the docs](decision-claude-owns-the-docs.md) — Claude is a code owner of the Markdown files, the wiki and the skills, alongside Aadit
