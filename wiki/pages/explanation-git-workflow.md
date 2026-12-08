---
description: How a change reaches main as signed, atomic commits on a linear history, and why
aliases:
  - Git conventions
  - How we use git
---

# How changes reach main

A change reaches `main` as signed, atomic commits, through a pull request that someone other than its author reviews and merges by fast-forward. The result is a straight history in which every commit says who wrote it, what it changed and why. GitHub enforces signatures, linear history, review and passing checks, while authors check each commit on their own machines.

## Who wrote it

Claude works through a bot account of its own, so its work can be reviewed by a person and told apart from a person's work.[^bots] That only means something if a commit's author can be trusted, and git takes the author from whatever the committer's configuration says. So everyone signs every commit, people and bots alike, with an SSH key of the same kind they push with, kept separate from it.[^sign][^keys]

Since the bot is a commit's author, the commit doesn't also need a `Co-Authored-By` trailer saying Claude helped.[^trailer]

## Commits that stand alone

Each commit is one logical change that passes the checks on its own, which the author checks before asking for a review. CI checks only the commit at the head of a pull request.[^atomic][^ruleset] That lets a reviewer read a pull request one commit at a time, and lets anyone revert or bisect a single change later.

A commit's message carries what the diff can't: a gitmoji and an imperative subject that say what kind of change it is and what it does, and a body that says why.[^messages] Its last line links the issue the work belongs to, and the pull request that finishes the issue closes it.[^keywords]

Review fixes don't pile up as extra commits. Each one is folded into the commit it fixes, so the history keeps one commit per change even after several rounds of review.[^fixups]

## One straight line

`main` is never merged into. Each pull request is rebased onto `main` by its author, and `main` is fast-forwarded to it with a push.[^ff] So `main` holds the very commits their authors signed, with the same hashes, in one straight line.

GitHub has no fast-forward button. Its "Rebase and merge" button recreates the commits, and can't sign them as us, so with signatures required it fails.[^ff] Merging is a push instead, which GitHub accepts only when the pull request satisfies the ruleset.[^ruleset]

## Review

Every change needs one approval of its latest push, from someone other than whoever pushed it.[^ruleset] `CODEOWNERS` decides whom GitHub asks, but doesn't require the owners' approval: with one person in the organization, that would have blocked Aadit's own pull requests.[^code-owners] Claude co-owns the docs, so a change to them always asks the other of the two.[^docs]

The reviewer merges as soon as they approve.[^merge] Any push after an approval needs a new approval, even a restack of unchanged commits, because rebased commits are new commits.[^approval]

Stacks are where these rules meet. A pull request stacked on another targets its branch, and when the lower one merges, GitHub moves the next onto `main`, which dismisses its approval. So a stack is reviewed and merged from the bottom up, one pull request at a time,[^merge] and pull requests are stacked only when one depends on another.[^stack]

## Choices on the machine, rules on GitHub

What happens on a person's machine is up to them. Git hooks, such as the gitmoji picker, are opt-in for each clone.[^hooks] The rules that protect `main`, such as signatures, linear history, review and passing checks, live in the ruleset on GitHub, where they hold for everyone.[^ruleset][^enforce]

## What could change

- When a second person joins, code owners' approval may become worth requiring.[^code-owners]
- GitHub dismisses approvals when a pull request's base changes, which is a [known issue](https://github.com/orgs/community/discussions/57513), read 2026-12-08.[^merge] If it's fixed, a stack could perhaps be approved all at once again.

## See also

- [Definition of Workflow](reference-definition-of-workflow.md)
- [How work flows](explanation-kanban-flow.md)
- [Merge a pull request](howto-merge-a-pull-request.md)
- [Stack pull requests](howto-stack-pull-requests.md)
- [Why Claude has its own account](explanation-bot-accounts.md)
- [Sign your commits](howto-sign-your-commits.md)

[^bots]: [Give each person a bot account](decision-bot-account-per-person.md)

[^enforce]: [Enforce the rules on GitHub](decision-enforce-on-github.md)

[^sign]: [Sign every commit](decision-sign-every-commit.md)

[^keys]: [Keep signing keys separate](decision-separate-signing-keys.md)

[^trailer]: [Leave out co-author trailers](decision-no-co-author-trailer.md)

[^atomic]: [Make every commit atomic](decision-atomic-commits.md)

[^messages]: [Write a gitmoji, a subject and a body](decision-commit-messages.md)

[^keywords]: [Link issues with References and Resolve](decision-issue-keywords.md)

[^fixups]: [Fold review fixes into their commits](decision-fixup-commits.md)

[^ff]: [Merge by fast-forward](decision-fast-forward-merges.md)

[^ruleset]: [The main ruleset](reference-main-ruleset.md)

[^code-owners]: [Ask code owners to review without requiring them](decision-optional-code-owner-review.md)

[^docs]: [Make Claude a code owner of the docs](decision-claude-owns-the-docs.md)

[^merge]: [The reviewer merges on approval](decision-reviewer-merges.md)

[^approval]: [Approve again after every push](decision-approval-after-push.md)

[^stack]: [Stack pull requests only on a dependency](decision-stack-on-dependency.md)

[^hooks]: [Make git hooks opt-in](decision-opt-in-git-hooks.md)
