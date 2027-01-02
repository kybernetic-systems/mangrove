---
description: A trusted person's integration of a change vouches for it and what it builds on, whoever wrote it
aliases:
  - Maintainer merge
  - Vouching by merging
  - Signed-off-by chain
  - Canonical branch by delegates
---

# Vouching by integration

When a trusted person takes someone else's change into their own history, by merging, pushing or forwarding it, others can trust the change because the trusted person did, whoever wrote it. The change brings its history with it, so vouching for it vouches for what it builds on too. Radicle makes a commit canonical when enough delegates have pushed it, and gittuf lets only named people "merge Clara's changes from other unprotected branches into the main branch".[^radicle][^gittuf]

## Where it's used

- **Radicle:** when "two delegates have pushed the same commit to their master branches, that commit is recognized as the authoritative, canonical state of the repository".[^radicle]
- **gittuf:** rules on refs are checked against the signer of the log entry that moves the ref, so by our reading a trusted person's entry covers the commits it brings in, though rules on files check the key that signed each commit touching the path.[^gittuf-verify][^gittuf]
- **The Linux kernel:** a sign-off can certify that "The contribution was provided directly to me by some other person who certified (a), (b) or (c) and I have not modified it", and "SoB chains should reflect the real route a patch took".[^linux] Subsystem maintainers "run their own trees", and "very few patches go through Linus directly".[^linux-tree][^linux-rec]
- **Wobber and others:** "a replica can forward an update authored elsewhere even if it lacks authorship privileges itself", since what's checked is the author's right.[^wobber] Our reading: forwarding without vouching, the opposite choice.

## What it assumes

- **The integrator reviewed what they took in.** The kernel's sign-off is a statement under "a known identity" about where a patch came from,[^linux] and review is recorded apart from it, with Reviewed-by.[^linux-review] Our reading: a sign-off is worth what the signer's accountability makes it, and vouching by integration assumes the integrator looked.
- **A history that carries its past,** so that accepting a change means accepting what it builds on.

## Where it stops holding

- **When a policy distrusts the author outright.** A copy that refuses everything by Charlie gains nothing from Bob vouching for Charlie's patch, unless its policy lets Bob's vouching override its distrust. This is the agreed example's second policy.[^explanation]

## Connections

- **Addresses** [Changes built on distrusted changes](problem-changes-built-on-distrusted-changes.md): Our reading: it gives the agreed example's second policy, in which Alice accepts Charlie's patch because Bob, whom she trusts, built on it.

[^radicle]: [Radicle Protocol Guide](publication-radicle-protocol-guide.md), "Trust through Self-Certification", "Canonical Branches".

[^gittuf]: [gittuf design document](publication-gittuf-design.md), "Example of Using gittuf".

[^gittuf-verify]: [gittuf design document](publication-gittuf-design.md), "Verification Workflow", "Verifying Changes Made".

[^linux]: [Submitting patches to the Linux kernel](publication-linux-submitting-patches.md), "Sign your work - the Developer’s Certificate of Origin".

[^linux-tree]: [Submitting patches to the Linux kernel](publication-linux-submitting-patches.md), "Obtain a current source tree".

[^linux-rec]: [Submitting patches to the Linux kernel](publication-linux-submitting-patches.md), "Select the recipients for your patch".

[^wobber]: [Policy-based Access Control for Weakly Consistent Replication](publication-policy-based-access-control-for-weakly-consistent-replication.md), Section 2.1, "Principals and rights", p. 3.

[^explanation]: [How Mangrove decides whom to trust](explanation-distributed-trust.md), "Each copy chooses".

[^linux-review]: [Submitting patches to the Linux kernel](publication-linux-submitting-patches.md), "Using Reported-by:, Tested-by:, Reviewed-by:, Suggested-by: and Fixes:".
