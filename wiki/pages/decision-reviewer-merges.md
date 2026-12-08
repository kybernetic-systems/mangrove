---
description: The reviewer merges each pull request on approval, so a stack is reviewed and merged bottom up
date: 2026-12-08
deciders:
  - Aadit Shah
supersedes: decision-pull-request-roles.md
aliases:
  - Pull request roles
  - Code review
  - Merging
  - Stacked pull requests
---

# The reviewer merges on approval

The reviewer merges each pull request as soon as they approve it, then reviews the next one, so a stack is reviewed and merged from the bottom up.

## Context

On 3 December we decided that [the author merges](decision-pull-request-roles.md) a pull request after approval, by a fast-forward push, because the author knows when a stack is ready to land. Pull requests are [reviewed inside Development](decision-board-statuses.md), one at a time as each is ready, while the item stays in Development.

On 8 December Aadit approved the three stacked pull requests for [#15](https://github.com/kybernetic-systems/mangrove/issues/15), [#26](https://github.com/kybernetic-systems/mangrove/pull/26), [#27](https://github.com/kybernetic-systems/mangrove/pull/27) and [#28](https://github.com/kybernetic-systems/mangrove/pull/28), each targeting the branch of the one below. Claude merged #26, and moving #27 onto `main` dismissed its approval. Aadit approved #27 again and merged it. The repository deletes a pull request's branch when it merges, so GitHub moved #28 onto `main`, and that dismissed #28's approval too.

GitHub dismisses a pull request's approvals when its base branch changes, even when GitHub changes the base itself. It has done so since June 2023, and it's a [known issue](https://github.com/orgs/community/discussions/57513), read 2026-12-08. Our `main` ruleset [dismisses stale approvals](decision-approval-after-push.md), so a pull request reviewed before the one below it merges needs approving twice.

Aadit met the same problem in 2023, and [answered it](https://github.com/orgs/community/discussions/57513#discussioncomment-6707132) with a workflow: the reviewer merges each pull request as soon as they're done reviewing it, and a pull request marked ready for review is also ready to merge.

## Options

1. **The author merges, and the reviewer waits.** The reviewer reviews a stack from the bottom up, and waits for the author to merge each pull request before reviewing the next.
   - Pros: the author decides when their work lands.
   - Cons: every step waits on the other person. While the author isn't working, such as when Claude's session is idle, the reviewer can't go on.
2. **The author merges, and the reviewer approves twice.** The reviewer reviews the whole stack at once, and approves each pull request again after the one below merges.
   - Pros: the reviewer reads the whole stack in one sitting.
   - Cons: every pull request above the bottom of a stack needs a second approval, and the author waits for each one.
3. **Stop stacking pull requests,** and put dependent changes in one pull request.
   - Pros: nothing is moved onto `main`, so nothing is dismissed.
   - Cons: pull requests grow, and a large pull request is harder to review than a stack of small ones.
4. **The reviewer merges on approval.** The reviewer reviews a stack from the bottom up, and merges each pull request by a fast-forward push as soon as they approve it.
   - Pros: the reviewer works through a stack in one sitting, without waiting for the author, and each approval holds, because the pull request below has merged before the next is reviewed.
   - Cons: the author no longer chooses when their work lands, so a pull request marked ready for review must be ready to merge.

## Decision

Option 4, the workflow from Aadit's 2023 comment. The author merged so that a stack landed only when it was ready, and that holds as long as a pull request is marked ready for review only when it's ready to merge.

- **The reviewer merges** each pull request by a fast-forward push as soon as they approve it, then reviews the next one.
- **Ready for review means ready to merge.** Work that isn't ready to land stays a draft.
- **The other roles stay as they were.** The author opens a pull request as a draft, marks it ready and requests a review. Anyone but the author reviews it, and Claude's approval counts. The reviewer resolves review threads, and the author replies to each one with the fix. Pull requests have no assignees. Every pull request belongs to an issue, and only the issue goes on the board. An issue can have any number of pull requests, and the last one resolves it.

## Consequences

- Claude merges Aadit's pull requests once it approves them, as Aadit merges Claude's.
- After each merge, GitHub moves the next pull request in the stack onto `main`. It hasn't been approved yet, so nothing is dismissed.
- When `main` moves on before a pull request is reviewed, its author rebases it first. The ruleset requires the latest push to be approved by someone other than whoever pushed it, so the reviewer can't rebase and then approve.
- The ruleset merges only a pull request whose required checks pass on a branch that's up to date with `main`. If the checks are still running, the reviewer merges once they pass. If `main` moves on after the approval, the author rebases, and the reviewer approves again and merges.
- [Approve again after every push](decision-approval-after-push.md) says that merging a lower pull request by a fast-forward doesn't restack the ones above it. That's still true, but moving them onto `main` dismisses their approvals all the same, which this decision works around.
- The `github-pr` skill ([#10](https://github.com/kybernetic-systems/mangrove/issues/10)) gives the merging step to the reviewer.
