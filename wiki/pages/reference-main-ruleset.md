---
description: Each rule that protects main, its setting, and the decision behind it
aliases:
  - Ruleset
  - Branch protection
  - Default Branch Protection
---

# The main ruleset

The ruleset "Default Branch Protection" protects `main`, the default branch of the `mangrove` repository. [Organization access](reference-organization-access.md) lists the rulesets of the organization's other repositories. It requires a reviewed pull request, signed commits, linear history and passing checks, and nobody was on its bypass list when merging through it was first tried.[^ruleset][^ff]

## Branch rules

| Rule                   | Setting | Why                                                                      |
| ---------------------- | ------- | ------------------------------------------------------------------------ |
| Restrict deletions     | On      | `main` can't be deleted.[^ruleset]                                       |
| Block force pushes     | On      | `main` only moves forward, so merged commits stay as they are.[^ruleset] |
| Require linear history | On      | We merge by fast-forward, never with merge commits.[^ff]                 |
| Require signed commits | On      | Every commit is signed, so its author can be verified.[^sign]            |

## Pull request rules

| Rule                                         | Setting | Why                                                                                                        |
| -------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------- |
| Required approvals                           | 1       | One review keeps changes from reaching `main` unchecked.[^code-owners]                                     |
| Dismiss stale approvals on push              | On      | Any push after an approval, including a restack, needs a new approval.[^approval]                          |
| Require approval of the most recent push     | On      | Whoever pushed last can't approve their own push, so the author rebases and the reviewer approves.[^merge] |
| Require review from code owners              | Off     | Code owners are asked to review, not required to.[^code-owners]                                            |
| Require conversation resolution              | On      | The reviewer resolves each review thread before merging.[^merge]                                           |
| Allowed merge methods                        | Rebase  | GitHub needs one method enabled. Its rebase merges fail on our signed commits, so we push instead.[^ff]    |
| Extra approval for unattributed Copilot work | On      | A pull request Copilot opens without a person needs one more approval.[^copilot]                           |

## Required checks

The three jobs of the CI workflow must pass: "Lint the wiki", "TypeScript" and "Rust".[^ruleset][^ci] The branch must also be up to date with `main`, so the checks ran on exactly what will land.[^ruleset] A pull request that falls behind is rebased by its author.[^ff]

## Merging

Merging is a push: the reviewer pushes the approved commit to `main`, and the ruleset accepts the push only when every rule above holds.[^ff][^merge] [Merge a pull request](howto-merge-a-pull-request.md) gives the steps.

[^copilot]: [Available rules for rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets), GitHub Docs, read 2026-12-08.

[^ruleset]: [Default Branch Protection](https://github.com/kybernetic-systems/mangrove/rules/27854950), read through the GitHub API on 2026-12-08.

[^ff]: [Merge by fast-forward](decision-fast-forward-merges.md)

[^sign]: [Sign every commit](decision-sign-every-commit.md)

[^code-owners]: [Ask code owners to review without requiring them](decision-optional-code-owner-review.md)

[^approval]: [Approve again after every push](decision-approval-after-push.md)

[^merge]: [The reviewer merges on approval](decision-reviewer-merges.md)

[^ci]: [The CI workflow](../../.github/workflows/ci.yml)
