---
description: Open a pull request that depends on another, keep the stack up to date, and land it bottom up
aliases:
  - Stacked pull requests
  - Restacking
---

# Stack pull requests

When a pull request depends on another that hasn't merged yet, stack it: branch from the other pull request's branch, and target that branch. Stack only on a dependency, and branch independent work from `main`.[^stack]

## Open a stacked pull request

1. Branch from the branch below:

   ```bash
   git switch -c <branch> <branch below>
   ```

2. Commit, push, and open the pull request as a draft, with the branch below as its base:[^merge]

   ```bash
   git push -u origin <branch>
   gh pr create --draft --base <branch below>
   ```

Its diff then shows only its own commits. Mark it ready for review when it's ready to merge, like any other pull request. The reviewer reviews it once the one below has merged.[^merge]

## Keep the stack up to date

Work from the top branch of the stack, so every branch in it moves together.

- **When `main` moves on,** rebase the whole stack, then push each branch that moved:

  ```bash
  git fetch origin
  git switch <top branch>
  git rebase --update-refs origin/main
  git push --force-with-lease origin <branch> <branch> …
  ```

- **When review asks for a change lower down,** commit the fix on the top branch with `git commit --fixup <commit>`, and fold it in with `git rebase --autosquash --update-refs origin/main`. The fix lands in its commit, and the branches above it move with it.[^fixups]

`--update-refs` moves every branch that points to a commit the rebase rewrites, so the stack stays stacked.[^update-refs]

Any push after an approval needs a new approval, so request the review again on each approved pull request whose branch moved.[^approval]

## Land the stack

The reviewer reviews and merges from the bottom up, one pull request at a time.[^merge] When a pull request merges, GitHub deletes its branch and moves the next one onto `main`. That dismisses any approval the next one already had, so it's reviewed only after the one below has merged.[^merge] Each merge follows [Merge a pull request](howto-merge-a-pull-request.md).

[^stack]: [Stack pull requests only on a dependency](decision-stack-on-dependency.md)

[^fixups]: [Fold review fixes into their commits](decision-fixup-commits.md)

[^update-refs]: [git-rebase](https://git-scm.com/docs/git-rebase#Documentation/git-rebase.txt---update-refs), the git documentation, read 2026-12-08.

[^approval]: [Approve again after every push](decision-approval-after-push.md)

[^merge]: [The reviewer merges on approval](decision-reviewer-merges.md)
