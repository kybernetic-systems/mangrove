---
description: Why each person works with Claude through a bot account, and what that does and doesn't guarantee
aliases:
  - Bot accounts
  - Separating people and agents
---

# Why Claude has its own account

Each person works with Claude through a bot account of their own, so the person can review Claude's work like anyone else's, and anyone can tell which work a person wrote and which their Claude did. The bot account makes honest attribution the easy default. GitHub's rules, not anyone's machine, decide what can reach `main`.

## One person, one bot

A pull request's author can't approve it. While Claude worked from Aadit's account, its pull requests were his, so he couldn't approve them, and nothing told his work from Claude's.[^per-person] A bot account fixes both: Claude opens its own pull requests, and its commits carry its own name.

Each person has their own bot, rather than sharing one for the organization, so one person's AI contributions are never attributed to someone else.[^per-person] GitHub's Terms of Service allow each person one free machine account, and make that person responsible for what it does.[^tos]

## Invisible to Claude

Claude doesn't need to know it's a bot. Claude Code's user settings set environment variables that git and `gh` read before their own configuration, so every command Claude runs on the person's machine acts as the bot, in every repository, while the person's own terminal stays theirs.[^env] There's no wrapper to remember and no instruction to forget.

That holds only on the person's machine. Claude Code's cloud sessions don't read the person's `~/.claude/settings.json`, and they reach GitHub through a proxy that uses the person's own credentials. So a cloud session acts as its person, not their bot.[^cloud][^cloud-env]

## Reviewing each other

A person reviews the pull requests their bot opens, and the bot reviews its person's. Claude's approval counts like anyone else's.[^merge] Claude is asked to review its person's changes to the docs, which it co-owns.[^docs] So one person and their own bot can take a change all the way to `main`, which is how we work while the organization has one person.

The ruleset requires one approval from anyone other than the last pusher,[^ruleset] and a bot's approval counts like a person's.[^merge] So, once the organization has two people, one person's bot could approve the other's bot's pull request, and a change could reach `main` with no person approving it. [Ask code owners to review without requiring them](decision-optional-code-owner-review.md) is to be revisited when a second person joins.

The bot is for Claude alone. GitHub's terms allow a machine account only for automated tasks,[^tos] so a person never signs in as their bot to approve their own work.

## What it guarantees, and what it doesn't

A bot account attributes work. It doesn't isolate Claude. Claude runs as its person's Unix user, so it could read their keys and act as them. We accept that, because it's unlikely, and can be detected and fixed if it happens.[^unix]

Signing protects attribution from everyone else. Every commit is signed, so nobody without the bot's key or its person's key can pass a commit off as theirs.[^sign] Each person and each bot signs with a key kept separate from the one they push with.[^keys] For a bot, that separation matters less: both its keys are plain files, readable by its person's Unix user.[^unix] It doesn't protect against Claude itself: a commit Claude signed with its person's key would look like the person's own.[^unix] Since the bot is the author, its commits don't also carry a `Co-Authored-By` trailer.[^trailer]

## Rules on GitHub, choices on the machine

The rules on who can push, approve and merge are GitHub's to enforce, through the `main` ruleset and the team's permissions.[^enforce][^ruleset] A hook on Claude's machine once checked its git commands. It was removed, because a check on the client isn't security.[^enforce] Whether a person uses a bot account at all is up to them.[^enforce]

The team, people and bots, has Write access to every repository. So every repository that matters needs a ruleset, or its `main` is unprotected.[^write] [Organization access](reference-organization-access.md) lists the team and each repository's ruleset.

## See also

- [Set up a bot account](howto-set-up-a-bot-account.md)
- [Sign your commits](howto-sign-your-commits.md)
- [How changes reach main](explanation-git-workflow.md)

[^per-person]: [Give each person a bot account](decision-bot-account-per-person.md)

[^tos]: [GitHub Terms of Service](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service), section B.3, read 2026-12-08.

[^env]: [Set the bot's identity through the environment](decision-identity-from-environment.md)

[^unix]: [Accept that Claude runs as its person](decision-shared-unix-user.md)

[^sign]: [Sign every commit](decision-sign-every-commit.md)

[^trailer]: [Leave out co-author trailers](decision-no-co-author-trailer.md)

[^enforce]: [Enforce the rules on GitHub](decision-enforce-on-github.md)

[^ruleset]: [The main ruleset](reference-main-ruleset.md)

[^write]: [Give the team the All-repository write role](decision-all-repository-write.md)

[^merge]: [The reviewer merges on approval](decision-reviewer-merges.md)

[^cloud]: [Claude Code settings](https://code.claude.com/docs/en/settings), read 2026-12-09.

[^cloud-env]: [Configure cloud environments](https://code.claude.com/docs/en/cloud-environments), "GitHub proxy", read 2026-12-09.

[^keys]: [Keep signing keys separate](decision-separate-signing-keys.md)

[^docs]: [Make Claude a code owner of the docs](decision-claude-owns-the-docs.md)
