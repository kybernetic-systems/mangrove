---
description: How we commit, sign, review and merge changes with git and GitHub, and why
---

# Git workflow

Pages about how changes reach `main`: how we commit, sign, review and merge them, and the decisions behind each step.

## Pages

### Signing and merging

- [Sign every commit](decision-sign-every-commit.md) — Everyone signs every commit with an SSH key, and the main ruleset rejects unsigned commits
- [Leave out co-author trailers](decision-no-co-author-trailer.md) — Commits and pull requests from a bot account carry no co-author trailer or generated-with footer
- [Merge by fast-forward](decision-fast-forward-merges.md) — Merge each pull request by fast-forwarding main to it with a push, keeping history linear and signed
- [Stack pull requests only on a dependency](decision-stack-on-dependency.md) — Stack a pull request on another only when it depends on it, and branch independent work from main

### Review

- [Ask code owners to review without requiring them](decision-optional-code-owner-review.md) — CODEOWNERS asks the owners to review, but merging needs one approval from anyone, not a code owner's
- [Make Claude a code owner of the docs](decision-claude-owns-the-docs.md) — Claude is a code owner of the Markdown files, the wiki and the skills, alongside Aadit
- [The reviewer merges on approval](decision-reviewer-merges.md) — The reviewer merges each pull request on approval, so a stack is reviewed and merged bottom up
- [Approve again after every push](decision-approval-after-push.md) — Any push after an approval needs a new approval, including a restack of unchanged commits
