---
description: Applying a change at once, then undoing it locally if a later-arriving policy change forbids it
aliases:
  - A posteriori enforcement
  - Compensation
  - Optimistic access control
  - Rollback on revocation
---

# Optimistic authorization with compensation

A peer applies a change as soon as its local view of the policy allows it, and if a policy change it learns of later makes the change unauthorized, it undoes the change locally, and in some designs redoes it if the change becomes authorized again. No peer waits for agreement, so peers stay available offline, at the cost of states that others saw being taken back. Rault's thesis calls it "a posteriori enforcement of access control, to achieve policy-based consistency".[^rault-p64]

## Where it's used

- **Rault's thesis:** each change of authorization is corrected by "a local operation that is not broadcast", and a copy can instead recompute the document from its log, so "it is therefore not necessary for document CRDTs to implement an undo mechanism themselves".[^rault-p55][^rault-p57]
- **GUARDTs:** "writes without locally known revocations are applied optimistically and reverted if concurrent revocations become locally known".[^guardts]
- **ECAC:** a peer that executed a use before learning of a concurrent revocation "must roll back its execution result to an earlier event".[^ecac]
- **Wobber and others:** each replica re-checks what it holds when it learns of a revocation, and the effect "is purely local".[^wobber]
- **Imine and others' editor:** the new policy is enforced on concurrent edits, and "only illegal operations are undone", by applying each edit's inverse transformed past later edits. An edit can be undone only while it is tentative, before the administrator validates it, and no step redoes it.[^imine-undo][^imine-retro]
- **Polygraph:** once a compromise is reported, each replica removes the versions the compromised device wrote after it and those they tainted, and an archive restores the latest innocent versions. Replicas "need not receive and process innocence predicates at the same time".[^mahajan-recovery]

## What it assumes

- **Changes that can be undone or replayed,** by an inverse or by recomputing from the log.[^rault-p57]
- **Effects that aren't irreversible outside the system.** UCAN notes that a revocation "cannot undo irreversible mutations (such as sending an email)".[^ucan]

## Where it stops holding

- **Someone already saw the result.** ACGreGate rejects undoing forbidden operations because their effects "can be perceived by a user of the data store before the rollback".[^acg]
- **Old changes cost most.** "The older the policy operation, the more substantial the potential re-evaluation", by Rault's account.[^rault-p66] Imine and others find undoing quadratic in the worst case, but "not expensive if we assume that the transmission time of requests is very short".[^imine-cost]

## Not yet read

- **Povey, "Optimistic security: a new access control paradigm"** (NSPW 1999), which Imine and others cite as the source of applying operations first and checking them afterwards.[^imine-povey] Set aside because the reading reached its limit.

## Connections

- **Addresses** [Revoking trust](problem-revoking-trust.md): Rault's thesis undoes edits that lose authorization and redoes them if they regain it.[^rault-p55]
- **Has been combined with** [Revocation reaches concurrent changes](concept-revocation-reaches-concurrent-changes.md): GUARDTs applies writes optimistically and reverts them when a concurrent revocation arrives.[^guardts]

[^rault-p55]: [Access control mechanisms for collaborative systems without central authority](publication-access-control-without-central-authority.md), Sections 3.5.3 and 3.5.4, p. 55.

[^rault-p57]: [Access control mechanisms for collaborative systems without central authority](publication-access-control-without-central-authority.md), Section 3.5.4, "Losing authorization", p. 57.

[^rault-p64]: [Access control mechanisms for collaborative systems without central authority](publication-access-control-without-central-authority.md), Section 3.7.3, p. 64.

[^rault-p66]: [Access control mechanisms for collaborative systems without central authority](publication-access-control-without-central-authority.md), Section 3.8, "Conclusion", p. 66.

[^guardts]: [GUARDTs](publication-guardts.md), Section 3.1, "Enforcement at replication boundaries", p. 5.

[^ecac]: [To the Best of Knowledge and Belief](publication-eventually-consistent-access-control.md), Section 4.2, App State Confluence, p. 8.

[^wobber]: [Policy-based Access Control for Weakly Consistent Replication](publication-policy-based-access-control-for-weakly-consistent-replication.md), Section 3.6.2, "Revocation", p. 8.

[^ucan]: [UCAN](publication-ucan.md), revocation spec, "Introduction".

[^acg]: [ACGreGate](publication-acgregate.md), Section 6, "Related Work", p. 17.

[^imine-undo]: [A Flexible Access Control Model for Distributed Collaborative Editors](publication-flexible-access-control-for-collaborative-editors.md), Section 5.2, the paragraph before Algorithm 4, p. 101, and Section 5.3, p. 103.

[^imine-retro]: [A Flexible Access Control Model for Distributed Collaborative Editors](publication-flexible-access-control-for-collaborative-editors.md), Section 4.2, first and third scenarios, pp. 95 and 97.

[^imine-cost]: [A Flexible Access Control Model for Distributed Collaborative Editors](publication-flexible-access-control-for-collaborative-editors.md), Section 5.2, "Asymptotic Time Complexities", p. 102.

[^mahajan-recovery]: [Effective and Efficient Compromise Recovery for Weakly Consistent Replication](publication-compromise-recovery-for-weakly-consistent-replication.md), Section 3.3.2, "Replica compromise", p. 137.

[^imine-povey]: [A Flexible Access Control Model for Distributed Collaborative Editors](publication-flexible-access-control-for-collaborative-editors.md), Section 1, "Introduction", p. 90.
