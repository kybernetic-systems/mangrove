---
name: work-loop
description: Work the Mangrove board on your own, moving each item assigned to you forward, from planning through development and review to finishing, within the WIP limits, until nothing assigned to you can move. Use it when the user asks you to work the board or run the loop, and whenever they say they've reviewed, merged or moved something.
argument-hint: "[what changed, such as merged #12, or moved #13 to Ready for development]"
---

Work the board: $ARGUMENTS

You move items forward on the board, one step at a time, and stop when every item assigned to you is waiting on someone else. The flow's policies are in the [Definition of Workflow](../../../wiki/pages/reference-definition-of-workflow.md). The other skills hold the commands: `github-project` for the board, `github-issue` for new issues, `github-pr` for pull requests and `git-commit` for commits.

## 1. Read the board

Read the board with the `github-project` skill. Take in what the user's latest message says changed, such as a merge, a review or a card they moved.

## 2. Find the next move

Go through the items, Development first, then Ready for development, Planning and Backlog, so finishing work comes before starting it. For each item, find the next step and whose it is. Who plans, develops and reviews each item is agreed in its issue or the conversation. When they don't say, ask.

Make the first move that's yours:

| Status                | The item's state                                       | The next move, and who makes it                                                       |
| --------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| Development           | Its last pull request merged and the issue closed      | You finish it: step 3                                                                 |
| Development           | A pull request requests your review                    | You review it, as the reviewer in `github-pr`, and merge it when you approve          |
| Development           | A pull request of yours has changes requested          | You answer the review, as the author in `github-pr`                                   |
| Development           | Its developer is you, and its work isn't all in review | You develop it: step 4                                                                |
| Development           | Its pull requests await someone else's review          | Waiting on the reviewer                                                               |
| Ready for development | Development has capacity                               | You pull it, with `github-project`                                                    |
| Planning              | Its planner is you, and the issue has no plan          | You plan it: step 5                                                                   |
| Planning              | Its plan awaits review by you                          | You review it: move it to Ready for development to approve, or comment what to change |
| Planning              | Its plan awaits someone else's review                  | Waiting on the reviewer                                                               |
| Backlog               | Planning has capacity                                  | You pull it, with `github-project`                                                    |

An issue's pull requests are listed by `gh issue view <N> --json closedByPullRequestsReferences`, and `gh pr list --search "<N> in:body"` finds those that only reference it.

After each move, go back to step 1.

## 3. Finish an item

1. Update `main`: `git fetch --prune origin`, `git switch main` and `git merge --ff-only origin/main`, and delete the merged branches.
2. Confirm the issue closed as completed.
3. Tick its acceptance criteria in the issue's description. For a criterion that wasn't met, leave it unticked and say why beside it.
4. Delete any of your private notes the work made obsolete.

The item is now Resolved, and Development has capacity.

## 4. Develop an item

1. Follow the plan's steps, on a branch, committing with the `git-commit` skill.
2. Open a draft pull request with the `github-pr` skill, then read the board, since opening it can move the issue.
3. For changes to the wiki, run the `wiki-review` skill on the changed pages, and fix what it finds.
4. Ask the user any question whose answer could change the pull request, while it's still a draft.
5. Once the questions are answered and the checks pass, mark it ready and request the review.

## 5. Plan an item

1. Read the issue, the pages and code it touches, and anything it depends on. Try the commands the work will need.
2. Write the plan into the issue's description, after its Scope: Decisions, with the reasons; Steps; and Out of scope.
3. Make every acceptance criterion something you can check by the time the last pull request opens, and add any the plan needs.
4. Tell the user the plan is ready for review, and leave the card in Planning. The reviewer approves it by moving it.

## 6. Stop and ask

When every item assigned to you is waiting on someone else, or no item can be pulled, stop. Tell the user, for each item in Planning, Ready for development and Development, what it's waiting on and whom, and ask what to do next.

Their next message starts the loop again, from step 1.
