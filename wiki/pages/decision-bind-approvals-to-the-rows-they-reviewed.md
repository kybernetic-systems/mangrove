---
description: An approval names the same-row patches its reviewer had accepted, and lapses when those rows change
date: 2027-01-02
deciders:
  - Aadit Shah
aliases:
  - Approvals
  - Review records
  - Stale approvals
---

# Bind approvals to the rows they reviewed

An approval is a review record, checked when integrating, that names the patch and the patches touching the same rows that the reviewer had accepted, survives a move only past patches that touch none of those rows, and doesn't count towards endorsement thresholds.

## Context

[#70](https://github.com/kybernetic-systems/mangrove/issues/70) asked whether patches carry endorsements, and its review asked whether an approval survives when its patch moves. Under the table model that [Patch theory](explanation-patch-theory.md) analyses, dependencies are per cell, so nearly every pair of patches commutes, and commuting alone would let an approval survive a change to the same row that alters what the reviewer judged, such as a new currency beside an approved price. Item 6 of the recommended design in [Trust in peer-to-peer systems](reference-trust-in-peer-to-peer-systems.md) answers, drawing on [approval bound to the reviewed state](concept-approval-bound-to-reviewed-state.md). [#94](https://github.com/kybernetic-systems/mangrove/pull/94) holds the review.

## Options

1. **Dismiss an approval on any change,** as GitHub can dismiss stale approvals.
   - Pros: safe.
   - Cons: every unrelated patch forces a new review.
2. **Keep it while the patch commutes past what came between.**
   - Pros: approvals rarely lapse.
   - Cons: with per-cell dependencies, it keeps an approval across a change to the same row that alters what the reviewer judged.
3. **Bind it to the resulting state,** as gittuf's approval names the merge tree.
   - Pros: exact.
   - Cons: any change anywhere invalidates it.
4. **Keep it while nothing touches its rows,** a context like Gerrit's, which keeps a review when a rebase needs no conflict resolution, and keeps a Verified vote only when the code is unchanged.
   - Pros: it survives unrelated work and lapses when the rows the reviewer saw change.
   - Cons: it doesn't protect a judgement that rested on other rows, such as an exchange rate in another table.

## Decision

Option 4:

1. **An approval names the patch and the patches touching the same rows that the reviewer had accepted.**
2. **It survives a move only past patches that touch none of the rows the approved patch touches,** checked against the patches the copy accepts, when integrating.
3. **An approval of validity, such as a test result, doesn't survive a move,** as Gerrit drops a Verified vote on a rebase.
4. **Approvals don't count towards endorsement thresholds,** which [Count a patch through its author's grants](decision-count-patches-through-grants.md) defines.

It was chosen as the narrowest context that still lets approvals survive unrelated work.

## Consequences

- Whether row-level context is the right test, or whether a patch should record what its reviewer read, is to be settled by an experiment once patches exist. [Trust in peer-to-peer systems](reference-trust-in-peer-to-peer-systems.md) lists it under Still open.
- A judgement that rested on rows elsewhere isn't protected, and reviewers need to know that.
