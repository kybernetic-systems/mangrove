---
description: How we commit, sign, review and merge changes with git and GitHub, and why
---

# Git workflow

Pages about how changes reach `main`: how it works, how to merge and stack pull requests, and the decisions behind each step.

## Pages

### How it works

- [How changes reach main](explanation-git-workflow.md) — How a change reaches main as signed, atomic commits on a linear history, and why
- [The main ruleset](reference-main-ruleset.md) — Each rule that protects main, its setting, and the decision behind it
- [Organization access](reference-organization-access.md) — Who owns the kybernetic-systems organization, the team's access, and each repository's ruleset
- [Sign your commits](howto-sign-your-commits.md) — Set up SSH keys to push and to sign, so every commit you make is signed and verified
- [Merge a pull request](howto-merge-a-pull-request.md) — Merge an approved pull request by pushing it to main, and what to do when GitHub refuses
- [Stack pull requests](howto-stack-pull-requests.md) — Open a pull request that depends on another, keep the stack up to date, and land it bottom up

### Signing and merging

- [Sign every commit](decision-sign-every-commit.md) — Everyone signs every commit with an SSH key, and the main ruleset rejects unsigned commits
- [Keep signing keys separate](decision-separate-signing-keys.md) — Everyone, people and bots, has one SSH key to authenticate with and a separate one to sign with
- [Leave out co-author trailers](decision-no-co-author-trailer.md) — Commits and pull requests from a bot account carry no co-author trailer or generated-with footer
- [Merge by fast-forward](decision-fast-forward-merges.md) — Merge each pull request by fast-forwarding main to it with a push, keeping history linear and signed
- [Stack pull requests only on a dependency](decision-stack-on-dependency.md) — Stack a pull request on another only when it depends on it, and branch independent work from main

### Review

- [Ask code owners to review without requiring them](decision-optional-code-owner-review.md) — CODEOWNERS asks the owners to review, but merging needs one approval from anyone, not a code owner's
- [Make Claude a code owner of the docs](decision-claude-owns-the-docs.md) — Claude is a code owner of the Markdown files, the wiki and the skills, alongside Aadit
- [The reviewer merges on approval](decision-reviewer-merges.md) — The reviewer merges each pull request on approval, so a stack is reviewed and merged bottom up
- [Approve again after every push](decision-approval-after-push.md) — Any push after an approval needs a new approval, including a restack of unchanged commits

### Commits

- [Make every commit atomic](decision-atomic-commits.md) — Each commit is one logical change that passes the checks and can be reverted on its own
- [Write a gitmoji, a subject and a body](decision-commit-messages.md) — A Unicode gitmoji, an imperative subject, and a body on every commit that says what changed and why
- [Make git hooks opt-in](decision-opt-in-git-hooks.md) — Git hooks are opt-in for each clone, turned on with vp hooks enable
- [Link issues with References and Resolve](decision-issue-keywords.md) — Commits end with References #N, and the pull request that finishes an issue says Resolve #N
- [Fold review fixes into their commits](decision-fixup-commits.md) — Fold review fixes into the commits they fix, with fixup commits and an autosquash rebase
