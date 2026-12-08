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
