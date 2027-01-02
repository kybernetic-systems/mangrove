---
description: Jacob, Stuber and Hartenstein's verified capability rules for local-first groups of Byzantine peers
aliases:
  - Precursive and discursive authorization
  - Revocation safety
url: https://arxiv.org/abs/2604.23560
authors:
  - Florian Jacob
  - Johanna Stuber
  - Hannes Hartenstein
year: 2026
---

# Towards System-Oriented Formal Verification of Local-First Access Control

"Towards System-Oriented Formal Verification of Local-First Access Control", by Florian Jacob, Johanna Stuber and Hannes Hartenstein, specifies a replicated group in which peers grant and revoke capabilities as events in a hash-linked history, with three security invariants meant to hold even when peers are Byzantine and back-date their events.[^p1][^p5-invariants] A revocation takes authority from the events after it and those concurrent with it, because otherwise a peer could escape it by back-dating.[^p5-revocation] The authors verified only simplified versions, in Rust with Verus, none with both grants and revocations after creation, or with delegation.[^p6][^p7-next] It's an arXiv preprint of April 2026, whose acknowledgments thank the "anonymous PaPoC 2026 reviewers".[^p7-ack]

We read version 1 from arXiv, converted from its PDF, on 2027-01-02. It prints no page numbers, so ours count its eight PDF pages.

## The model

- A group's state holds "both data, like the document state, and metadata, like the group name or permission assignments", in one history of events that each link to the hashes of their predecessors.[^p2]
- The authors call such a history a hash chronicle, whose concept "represents the current community consensus for replication in large-scale local-first systems", and say it's "also known as hash-linked DAGs", blocklace, Matrix Event Graph or MerkleDAG.[^p2]
- "Authorized subject entities can grant an object entity the capability to invoke a specific operation, encoded as a capability grant event in the chronicle." Each use names the grant it relies on, a style the authors call "analogous to “observed-remove” set CRDTs".[^p3]
- The events that set up a group "are authorized by definition".[^p3]
- An event is authorized when the events before it "must contain a matching, authorized grant", and those before it or concurrent with it "must not contain a matching, authorized revocation".[^p4]
- The goal is rules "that do not require coordination or trust among entities, but yet are as expressive as possible".[^p3]

Our reading: the rule belongs to the group. Peers that follow it converge on one set of authorized events, with no room for each to choose its own policy.

## What a revocation reaches

- A revocation "deauthorizes successor and concurrent events of the revocation that present the granted capability", because "Byzantine entities can backdate to exclude a revocation from the precursors of new events, in an effort to circumvent the revocation".[^p5-revocation]
- **Concurrency isn't transitive:** a revocation of a revocation can restore a use that the first revocation took away, so the revoking event "thereby re-authorizes" an event before it. "This anomaly follows from the expansion of the scope of effect of revocations to concurrent events."[^p5-revocation]
- **Two kinds of authorization:** precursive, from the events before an event, and discursive, which counts concurrent events too. "As the precursor set is immutable, precursive authorization is immutable as well", and "Correct entities broadcast and merge precursively authorized events only." Discursive authorization can change: "events may lose or regain discursive authorization due to new revocation events".[^p5-revocation]
- **Peers disagree for a while:** "Depending on the reception order, correct entities may exhibit non-monotonic anomalies where they disagree on discursive authorization of backdated events at first, until eventually reaching consistency."[^p5-invariants]

## The invariants

- **Authorization safety:** "causal authorization of any event" in a group is invariant, and "Concurrent authorization is invariant with the exception of authorized revocations."[^p5-invariants]
- **Query safety:** "query results must be invariant under any discursively unauthorized event".[^p5-invariants]
- **Revocation safety:** "any backdated version of a discursively unauthorized event is also discursively unauthorized".[^p5-invariants]

## Assumptions

"an arbitrary strict subset" of peers may be Byzantine, events are signed, and "The replicated chronicle is assumed to be append-only for correct and Byzantine entities alike".[^p3] The attacks are "omission, equivocation, and backdating", and "Backdating can be seen as a generalization of equivocation."[^p3]

## What was verified, and what's left

- The verified versions allow grants only at creation, or grants without revocation, or revocation of rights given at creation. In the last, "concurrently issued assign and revoke events are the only possible authorization-related concurrency conflict, avoiding mutual authorization revocations among equally-privileged entities".[^p6][^p7]
- "The next level is to support delegation, i.e., granting of grant and revoke capabilities after group creation. Delegations require handling or prevention of mutual, concurrent revocations, and will substantially increase verification complexity."[^p7-next]

## The related work it surveys

- Kleppmann's work "focuses on resolving mutual authorization revocations among equally-privileged entities".[^p2]
- Rault and others explore "CRDT-based access control under the honest-but-curious assumption instead of Byzantine faults".[^p2]
- A recent update of Matrix's specification "dealt with an algorithm violating a security invariant", which the wiki reads in [Matrix room version 12](publication-matrix-room-version-12.md).[^p1-intro]

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** capabilities by operation, checked by one rule every peer applies.
- **Delegation:** left open, with mutual concurrent revocations named as the obstacle.
- **Building on others' changes:** an event's authority comes from the grant it names.
- **Revoking trust:** revocations that reach concurrent events to defeat back-dating, the restoration anomaly, and a period of disagreement.
- **Defaults:** the events that set up a group are authorized by definition.
- **Assumptions:** Byzantine peers short of all, signed events, an append-only history, no clocks, and one rule for the whole group.

[^p1]: Abstract, p. 1.

[^p2]: Section 2, "Local-First Systems and Related Work", p. 2.

[^p3]: Section 3, "System Assumptions and Threat Model" and "Data Type Semantics", p. 3.

[^p4]: Section 3, Spec. 2, p. 4.

[^p5-revocation]: Section 3, the discussion of the security invariants, p. 5.

[^p5-invariants]: Section 3, "Authorization Safety", "Query Safety" and "Revocation Safety", p. 5.

[^p6]: Section 4.2, "Authorization Algorithm Verification Case Study", p. 6.

[^p7]: Section 5, "Result Discussion", p. 7.

[^p7-next]: Section 5, "Next Steps: Increasing Expressiveness", p. 7.

[^p7-ack]: Acknowledgments, p. 7.

[^p1-intro]: Section 1, "Introduction", p. 1.
