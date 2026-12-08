---
description: Who opens, reviews, resolves threads on and merges a pull request, and which fields we use
date: 2026-12-03
superseded_by: decision-reviewer-merges.md
deciders:
  - Aadit Shah
aliases:
  - Pull requests
  - Code review
---

# Pull request roles

The author opens a pull request as a draft, marks it ready and requests a review. Anyone but the author reviews it, and Claude's approval counts. The reviewer resolves review threads, and the author merges after approval. Pull requests have no assignees, each belongs to an issue, and only issues go on the board.

## Context

A pull request has an author, any number of reviewers and any number of assignees. The author and the reviewers are clear. The assignees aren't: they could be everyone working on it, or whoever is responsible for merging it. Other questions were open too: who resolves review threads, who merges, and whether the person who merges must differ from the reviewer.

Until then, Aadit had approved Claude's pull requests and merged them, or asked Claude to merge them. The `main` ruleset requires one approval of the latest push, and every review thread resolved, before a pull request can be merged by a fast-forward push.

On 3 December we also [moved review into Development](decision-board-statuses.md), so each pull request is reviewed as soon as it's ready, while the issue stays in Development. The plan to record this decision is in [#15](https://github.com/kybernetic-systems/mangrove/issues/15).

## Options

Each question had its own options:

1. **Who merges?**
   - _The reviewer,_ so a person's action precedes every change to `main`. But the reviewer then has to know when a stack is ready to land.
   - _The author, after approval._ The author knows when a stack is ready and does the restacking. The approval is still a person's decision, and the ruleset enforces it.
2. **Must the person who merges differ from the reviewer?**
   - _Yes,_ for a third pair of eyes. With two people, that rules out half the pull requests.
   - _No._ Every merge already has two people: the author and the approver.
3. **Who resolves review threads?**
   - _The author,_ once the fix is pushed. But the author is judging their own fix.
   - _The reviewer,_ who judges whether the fix addresses the comment.
4. **Who are a pull request's assignees?**
   - _Everyone working on it._ That repeats the issue's assignees.
   - _Whoever is responsible for merging it._ That's the author, which repeats the author field.
   - _Nobody._ A field nobody uses can't fall out of step.
5. **When is a pull request opened?**
   - _When it's ready for review._ Nothing is visible before then.
   - _As a draft, while the work goes on._ The reviewer can follow along, like a navigator in pair programming.
6. **Who reviews?**
   - _Aadit only._
   - _Anyone but the author,_ including Claude, whose approval counts like anyone else's.

## Decision

- **The author merges,** after approval, by a fast-forward push. The person who merges needn't differ from the reviewer.
- **The reviewer resolves review threads.** The author replies to each one with the fix.
- **Pull requests have no assignees.** The field is too ambiguous to be useful.
- **The author opens a pull request as a draft,** then marks it ready and requests a review.
- **Anyone but the author reviews,** and Claude's approval counts.
- **Every pull request belongs to an issue,** and only the issue goes on the board. An issue can have any number of pull requests, and the last one resolves it.

## Consequences

- Claude reviews Aadit's pull requests, as Aadit reviews Claude's.
- Claude merges its own pull requests once they're approved.
- The issue's assignees say who works on it, and the pull request's author and reviewers say who does what on it.
- The `github-pr` skill ([#10](https://github.com/kybernetic-systems/mangrove/issues/10)) follows these roles.
