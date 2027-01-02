---
description: A revocation leaves valid what its issuer had already seen, and refuses only what came later
aliases:
  - Honoring historical claims
  - Revocation scoped by version vector
  - Causal cut-off
  - LastDotSeen
---

# Revocation that honours history

A revocation can carry what its issuer had seen of the revoked person's changes, such as a version vector or the number of their last change, and leave those changes valid while refusing the rest. The cut-off is then a point in the revoked person's own history rather than a time, so by our reading it needs no clock, and everything accepted before the revocation stays. Wobber and others argue that "it is more often appropriate to honor historical claims and disallow only new dependencies on revoked claims".[^wobber]

## Where it's used

- **Wobber and others:** a revocation carrying the issuer's version vector leaves the versions it stores valid, and "future updates to those items from replicas whose rights have been revoked will be refused".[^wobber]
- **Rault's thesis:** a policy operation carries "the Dot of the last document operation managed by their access tuple at the time of their generation", so a denial invalidates the target's operations numbered after the last one the denier saw.[^rault-p49]
- **Brocco:** a replica keeps what it already accepted, "without requiring retroactive invalidation".[^brocco-p6]
- **OpenPGP:** the reason for a revocation decides the past: "if it was merely superseded or retired, old signatures are still valid", while after a compromise "all signatures created by that key are suspect".[^openpgp]
- **gittuf:** after a key is compromised, only the log entries signed with it, and shown to be malicious, are skipped.[^gittuf] Our reading: the earlier entries stay valid.

## What it assumes

- **Changes that can be placed in their author's own sequence,** such as version vectors or contiguous numbering.[^wobber][^rault-p49][^rault-p68]
- **Trust in what the issuer had seen.** The cut-off is the issuer's view, so two issuers who saw different amounts set different cut-offs, and Rault's thesis has to merge them: taking the lower bound for denials "maximizes the denied interval".[^rault-p55]

## Where it stops holding

- **Changes others built on the revoked ones.** Wobber and others don't track "tainted versions".[^wobber]
- **Changes the issuer hadn't seen because they were withheld.** Our reading: a revoked author can hold back changes made before the revocation and release them later. With numbering that's contiguous for each author, as in Rault's thesis, the issuer can see the gap, and the thesis sends with each revocation "a list of Dots corresponding to operations that have to be invalidated".[^rault-p49]

## Connections

- **Addresses** [Revoking trust](problem-revoking-trust.md): Wobber and others use it to decide which of a revoked replica's versions stay valid.[^wobber]
- **Has been combined with** [Revocation reaches concurrent changes](concept-revocation-reaches-concurrent-changes.md): Rault's thesis lets a policy operation prevail over concurrent document operations while using the last operation its issuer saw to bound which of them it voids.[^rault-p48][^rault-p49]

[^wobber]: [Policy-based Access Control for Weakly Consistent Replication](publication-policy-based-access-control-for-weakly-consistent-replication.md), Section 3.6.2, "Revocation", p. 8.

[^rault-p48]: [Access control mechanisms for collaborative systems without central authority](publication-access-control-without-central-authority.md), Section 3.5, p. 48.

[^rault-p49]: [Access control mechanisms for collaborative systems without central authority](publication-access-control-without-central-authority.md), Section 3.5.1, "Revised requirements", p. 49, and Section 3.5.2, p. 51.

[^rault-p55]: [Access control mechanisms for collaborative systems without central authority](publication-access-control-without-central-authority.md), Sections 3.5.3 and 3.5.4, p. 55.

[^brocco-p6]: [Decoupling Trust in Byzantine CRDTs](publication-decoupling-trust-in-byzantine-crdts.md), Section 5.1, "Discussion", p. 6.

[^gittuf]: [gittuf design document](publication-gittuf-design.md), "Recovery Scenarios", "An Authorized Key is Compromised".

[^rault-p68]: [Access control mechanisms for collaborative systems without central authority](publication-access-control-without-central-authority.md), Section 4.1, "Test protocol and coverage", p. 68.

[^openpgp]: [OpenPGP Message Format](publication-openpgp-message-format.md), Section 5.2.3.23, "Reason for Revocation".
