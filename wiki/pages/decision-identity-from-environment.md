---
description: Claude works in its person's clone, acting as the bot through environment variables in user settings
date: 2026-11-22
deciders:
  - Aadit Shah
aliases:
  - Git identity
  - Claude Code settings
  - Environment variables
---

# Set the bot's identity through the environment

Claude works in the same clone as its person, and environment variables in Claude Code's user settings make every `git` and `gh` command it runs act as the [bot account](decision-bot-account-per-person.md).

## Context

Git and `gh` choose an identity for each process. Environment variables override their configuration: `GIT_AUTHOR_*` and `GIT_COMMITTER_*` for the commit's identity, `GIT_SSH_COMMAND` for the key that pushes, `GIT_CONFIG_*` for signing, and `GH_CONFIG_DIR` for the `gh` login. Claude Code sets the variables in its `env` setting for every command it runs.

The first setup put the variables in the project's `.claude/settings.local.json`. Aadit asked to move them to the user's `~/.claude/settings.json`, so they'd work in every repository.

## Options

1. **Two clones, with `includeIf` choosing the identity by directory.**
   - Pros: widely documented.
   - Cons: two copies of each repository to keep in sync.
2. **A worktree for Claude, with worktree-specific configuration.**
   - Pros: the identity is stored on disk, and the two don't edit the same files.
   - Cons: it doesn't cover the `gh` login, and gitignored settings aren't copied into new worktrees.
3. **Environment variables in each project's local settings.**
   - Pros: one clone.
   - Cons: set up again in every repository.
4. **Environment variables in Claude Code's user settings.**
   - Pros: one clone, set up once for every repository, and Claude runs ordinary commands without knowing it's a bot.
   - Cons: every Claude session acts as the bot, in every repository.

## Decision

Option 4.

## Consequences

- Claude needs no instructions about its identity: its ordinary `git` and `gh` commands act as the bot.
- The person's own terminal keeps the person's identity.
- Both the author and the committer variables are set. Otherwise every commit records the person as its committer, and GitHub can't verify the bot's signature.
- The bot's `gh` login has its own `GH_CONFIG_DIR`, because `gh auth switch` changes the active account for every terminal.
- The bot's SSH command offers only the bot's key, with `IdentitiesOnly=yes`. Otherwise the SSH agent could offer the person's key first, and GitHub would take the push as the person's.
