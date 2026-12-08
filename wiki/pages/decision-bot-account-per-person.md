---
description: Each person works with Claude through a GitHub machine account of their own, named after them
date: 2026-11-22
deciders:
  - Aadit Shah
aliases:
  - Bot accounts
  - Machine accounts
  - Claude's account
---

# Give each person a bot account

Each person who works with Claude gets a GitHub machine account of their own for it, named `<username>-claude`. The organization has no shared bot.

## Context

Until 22 November, Claude committed and opened pull requests from Aadit's own account. Aadit wanted to review Claude's pull requests, which GitHub doesn't allow on your own pull requests, and to tell which work was written by a person and which by Claude ([#13](https://github.com/kybernetic-systems/mangrove/issues/13)). The repository is public, and the organization is on GitHub's Free plan.

GitHub's [Terms of Service](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service), read 2026-12-08, allow each person "no more than one free machine account in addition to your free Personal Account". The human who sets up a machine account "is responsible for its actions".

## Options

1. **A `Co-Authored-By` trailer on the person's own commits.**
   - Pros: no second account.
   - Cons: a trailer can't be verified, and the person still can't approve Claude's pull requests, which are their own.
2. **One bot account for the organization.**
   - Pros: one account to set up.
   - Cons: every person's work with Claude is attributed to the same account, so one person's AI contributions mix with another's.
3. **A GitHub App.**
   - Pros: fine-grained permissions, short-lived tokens, and no limit on accounts.
   - Cons: a private key to keep, tokens to mint every hour, and care to make commits pushed with git show up as the app.
4. **A machine account per person.**
   - Pros: each person's AI work is attributed to their own bot, and the Terms allow one free machine account per person. It works with ordinary SSH keys and `gh`.
   - Cons: each person sets up and is responsible for an account.

## Decision

Option 4. Aadit didn't want his AI contributions attributed to someone else's, or theirs to his. Aadit's bot account is `aaditmshah-claude`.

## Consequences

- Each person can review the pull requests their bot opens, and anyone can tell their work from their bot's.
- Using a bot account is each person's choice, as [enforcing rules on GitHub](decision-enforce-on-github.md) records.
- A GitHub App stays an option for agents that run without a person, such as in CI.
