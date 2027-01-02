---
description: An approval names the exact state it approved, and stops counting once that state changes
aliases:
  - Stale review dismissal
  - Approval invalidation
  - Review binding
---

# Approval bound to the reviewed state

An approval counts only for the exact change, or the exact result, that the approver saw. When the change moves on, with new commits, a rebase or a substantial revision, the approval lapses and someone has to approve again. Without this, an approved change can be swapped for an unapproved one: GitHub warns of pull requests "hijacked", "where unapproved content is added to approved pull requests".[^gh]

## Where it's used

- **GitHub:** "GitHub records the state of the diff at the point when a pull request is approved", and with stale approvals dismissed a new push means "the pull request cannot be merged until someone approves the work again".[^gh]
- **gittuf:** an approval names a ref and the states it moves from and to, and for a branch "`ToTargetID` pre-computes the Git merge tree resulting from the change being approved".[^gittuf]
- **Gerrit:** a label's copy condition decides whether a vote carries over to a new patch set. By default a Code-Review vote is kept after a rebase that "did not require git to perform any conflict resolution", with "the same diff (including context lines)", and a Verified vote only when the code didn't change at all.[^gerrit]
- **The Linux kernel:** "if the patch has changed substantially in following version, these tags might not be applicable anymore and thus should be removed".[^linux]

## What it assumes

- **A way to name the state,** such as a diff, a tree hash or a patch version.[^gh][^gittuf]
- **Someone to judge "substantially".** The kernel leaves it to people; GitHub and gittuf compare states exactly.[^linux][^gh][^gittuf]

## Where it stops holding

- **Rebases and merges of unrelated changes.** GitHub dismisses an approval when the diff changes "because a related pull request is merged into the target branch", and "if the merge base introduces new changes after the review was submitted",[^gh] so an approval can lapse though the approved lines didn't change. Gerrit keeps a review through such a rebase when the diff and its context lines are unchanged.[^gerrit] Our reading: with patches that commute, an approval could name the patch rather than the state and survive such moves by the patch's identity, where Gerrit decides by comparing diffs. But where dependencies are per cell, nearly every pair of patches commutes,[^patch-theory] so identity alone would keep an approval past a change to the same row that alters what the reviewer judged. Something like Gerrit's context lines, such as the rows the patch touches, would still be needed. An approval that the result is valid, such as a test result, is about the state, and Gerrit drops it on any rebase.[^gerrit]

## Connections

- **Has been combined with** [Threshold endorsement](concept-threshold-endorsement.md): GitHub can require a number of approving reviews and dismiss stale ones,[^gh-web] and gittuf counts approvals, each bound to the resulting tree, toward a rule's threshold.[^gittuf-web]

[^gh]: [About protected branches](publication-github-protected-branches.md), "Require pull request reviews before merging".

[^gittuf]: [gittuf design document](publication-gittuf-design.md), "Tracking Repository Activity", "Attestations for Authorization Records".

[^linux]: [Submitting patches to the Linux kernel](publication-linux-submitting-patches.md), "Using Reported-by:, Tested-by:, Reviewed-by:, Suggested-by: and Fixes:".

[^gh-web]: [About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches#require-pull-request-reviews-before-merging), "Require pull request reviews before merging", read on 2027-01-02.

[^gittuf-web]: [gittuf design document](https://github.com/gittuf/gittuf/blob/main/docs/design-document.md#attestations-for-authorization-records), "Attestations for Authorization Records" and "Verifying Changes Made", read on 2027-01-02.

[^gerrit]: [Gerrit Code Review: Review Labels](publication-gerrit-review-labels.md), "`label.Label-Name.copyCondition`", including "changekind".

[^patch-theory]: [Patch theory](explanation-patch-theory.md), "Applying it to tables", "What a patch changes".
