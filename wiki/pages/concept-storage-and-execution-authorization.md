---
description: Checking a change once, for good, against its past, and again, revisably, against what's concurrent
aliases:
  - Causal and topological authorization
  - Precursive and discursive authorization
  - Best of knowledge and best of belief
  - Two-phase authorization
---

# Storage and execution authorization

A change can be authorized twice. First against its own causal past, which never changes, so the verdict is final: this decides whether peers store and pass the change on. Then against the concurrent changes a peer knows of too, such as revocations, which can arrive later, so this verdict can change: it decides whether the change counts in the state the peer computes. Jacob and Hartenstein call the two access control "to the entity’s best of knowledge" and "to the entity’s best of beliefs".[^ecac-p7]

## Where it's used

- **ECAC:** an event is stored only if "executing the immutable set of its predecessors" authorizes it, and executed only if it's also authorized with "the grow-only set of concurrent events currently known to the entity, i.e., its mutable beliefs".[^ecac-p3] "On event execution, topologically unauthorized events must be ignored, but kept in case the become (re-)authorized later."[^ecac-p8]
- **Jacob, Stuber and Hartenstein:** "As the precursor set is immutable, precursive authorization is immutable as well", "Correct entities broadcast and merge precursively authorized events only", and "events may lose or regain discursive authorization due to new revocation events".[^jacob-p5]
- **GUARDTs:** makes only the second check. It stores and relays every event without checking write authority, and leaves unauthorized writes out when it computes the state.[^guardts]
- **Holochain:** authorities validate before storing, and by our reading make only the first check, except for a fork, whose verdict can change as authorities receive more operations. A validation rule "must always yield the same true/false outcome for a given operation regardless of who is validating them and when", so it reads only data named by hash, and authorities validate before storing.[^hc-determinism][^hc-store]
- **Byzantine eventual consistency:** stores and relays every correctly signed message, and checks each update only against its causal past when applying it, with no check against concurrent ones. Whether an update is safe is "a function of only the updates and the invariants, without depending on the current replica state", and unsafe updates "must be ignored by correct replicas".[^bec-check]
- **Bounded Byzantine CRDTs:** a first check with a price. Correct nodes "accept only updates whose proofs satisfy the required difficulty", where each update carries a proof of work sized by what it changes.[^albouy-model] Our reading: the difficulty comes from a median over the updates in a replica's view, so the verdict can differ between peers until their views merge, and the paper doesn't say whether a replica keeps or relays an update that fails.[^albouy-diff]

## What it assumes

- **A [hash-linked history](concept-hash-linked-history.md),** so a change's past is fixed and the same on every peer.[^jacob-p2]
- **One rule on every peer.** ECAC's convergence "is ensured by every correct entity applying the same total function".[^ecac-class]

## Where it stops holding

- **Peers disagree for a while:** "correct entities may exhibit non-monotonic anomalies where they disagree on discursive authorization of backdated events at first, until eventually reaching consistency".[^jacob-p5i]
- **Under different policies.** Our reading: the first check is the same on every peer only if peers share the rule. A copy with its own policy could refuse to store what another stores, and then the copies no longer hold the same changes.

## Connections

- **Builds on** [Hash-linked history](concept-hash-linked-history.md): the first check rests on "the immutable set of its predecessors", which the hash links fix.[^ecac-p3]
- **Addresses** [Concurrent revocation](problem-concurrent-revocation.md): Jacob and Hartenstein use the second, revisable check to let revocations reach concurrent events while keeping the events stored.[^ecac-p7][^ecac-p8]

[^ecac-p3]: [To the Best of Knowledge and Belief](publication-eventually-consistent-access-control.md), Section 2, "Matrix Fundamentals", p. 3.

[^ecac-p7]: [To the Best of Knowledge and Belief](publication-eventually-consistent-access-control.md), Section 4.2, "Eventually Consistent Authorization", p. 7.

[^ecac-p8]: [To the Best of Knowledge and Belief](publication-eventually-consistent-access-control.md), Section 4.2, Execution Authorization, p. 8.

[^ecac-class]: [To the Best of Knowledge and Belief](publication-eventually-consistent-access-control.md), Section 4.3, "Classification of ECAC Model Properties", p. 8.

[^jacob-p2]: [Towards System-Oriented Formal Verification of Local-First Access Control](publication-formal-verification-of-local-first-access-control.md), Section 2, "Local-First Systems and Related Work", p. 2.

[^jacob-p5]: [Towards System-Oriented Formal Verification of Local-First Access Control](publication-formal-verification-of-local-first-access-control.md), Section 3, the discussion of the security invariants, p. 5.

[^jacob-p5i]: [Towards System-Oriented Formal Verification of Local-First Access Control](publication-formal-verification-of-local-first-access-control.md), Section 3, "Authorization Safety", "Query Safety" and "Revocation Safety", p. 5.

[^guardts]: [GUARDTs](publication-guardts.md), Section 4.3.2, "Enforcing Write Access", p. 13.

[^hc-determinism]: [Holochain developer documentation](publication-holochain-developer-docs.md), "Validation" (Build), "Design considerations".

[^hc-store]: [Holochain white paper](publication-holochain-white-paper.md), "System Description", "Agents", p. 8.

[^bec-check]: [Byzantine Eventual Consistency](publication-byzantine-eventual-consistency.md), Section 5.5, "BEC replication using causal broadcast", with Algorithm 3, p. 10.

[^albouy-model]: [Bounding Byzantine Impact in Open CRDT Systems](publication-bounding-byzantine-impact-in-open-crdt-systems.md), Section 3.1.1, "Resource-Bounded Adversary Model", p. 4.

[^albouy-diff]: [Bounding Byzantine Impact in Open CRDT Systems](publication-bounding-byzantine-impact-in-open-crdt-systems.md), Section 3.1.3, "Adaptive Difficulty and Fairness", pp. 4–5.
