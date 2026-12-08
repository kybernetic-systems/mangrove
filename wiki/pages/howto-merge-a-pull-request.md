---
description: Merge an approved pull request by pushing it to main, and what to do when GitHub refuses
aliases:
  - Merging
  - Fast-forward merge
---

# Merge a pull request

As the reviewer, merge a pull request as soon as you approve it, by pushing its approved commit to `main` from the command line.[^merge][^ff] This guide assumes the pull request targets `main`. In a stack, that's the bottom pull request.[^stack]

## Merge it

1. Check that the required checks pass, with `gh pr checks <number> --required`, and that every review thread is resolved.[^ruleset] Read the list rather than relying on the command's exit status: a cancelled check doesn't make it fail.[^gh-checks] Run a cancelled check again from its page on GitHub, or with `gh run rerun <run id>`, before merging.
2. Approve the pull request on GitHub, or with `gh pr review <number> --approve`.
3. Get the commit you approved, and fetch it:

   ```bash
   gh pr view <number> --json headRefOid --jq .headRefOid
   git fetch origin pull/<number>/head
   ```

4. Push that commit to `main`:

   ```bash
   git push origin <commit>:refs/heads/main
   ```

GitHub then marks the pull request merged and deletes its branch.[^ff] If the pull request's description says `Resolve #N`, GitHub closes that issue as completed, and the board moves it to Resolved.[^keywords] That works for a pull request that was stacked, too: [#28](https://github.com/kybernetic-systems/mangrove/pull/28) was moved onto `main` before it merged, and closed [#15](https://github.com/kybernetic-systems/mangrove/issues/15). In a stack, GitHub moves the next pull request onto `main`, ready for its review.[^merge]

GitHub's "Rebase and merge" button fails on our pull requests, because it can't sign the commits it recreates.[^ff]

## When GitHub refuses the push

The ruleset accepts the push only when every rule holds, and otherwise refuses it.[^ruleset]

| Problem                               | What to do                                                                                              |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| The required checks are still running | Wait with `gh pr checks <number> --required --watch`, then push again.                                  |
| A required check was cancelled        | Run it again, wait for it to pass, then push again.[^gh-checks]                                         |
| A required check failed               | Request changes, so the author can fix it.                                                              |
| A review thread is unresolved         | Resolve each thread whose fix is in, and wait for the author on the rest.[^merge]                       |
| The branch is behind `main`           | Ask the author to rebase it. Approve again after their push, then merge.[^ruleset][^approval]           |
| The approval was dismissed            | Someone pushed after you approved. Review the new push, and approve it again before merging.[^approval] |

[^merge]: [The reviewer merges on approval](decision-reviewer-merges.md)

[^ff]: [Merge by fast-forward](decision-fast-forward-merges.md)

[^stack]: [Stack pull requests](howto-stack-pull-requests.md)

[^keywords]: [Link issues with References and Resolve](decision-issue-keywords.md)

[^gh-checks]: [`checks.go`](https://github.com/cli/cli/blob/trunk/pkg/cmd/pr/checks/checks.go) and [`aggregate.go`](https://github.com/cli/cli/blob/trunk/pkg/cmd/pr/checks/aggregate.go) in the GitHub CLI's source, read 2026-12-09: only errors, failures, timeouts and checks needing action count as failed.

[^ruleset]: [The main ruleset](reference-main-ruleset.md)

[^approval]: [Approve again after every push](decision-approval-after-push.md)
