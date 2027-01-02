---
description: A revocation voids the uses of the revoked authority that follow it and those concurrent with it
aliases:
  - Revocation wins
  - Revocation-wins semantics
  - Discursive revocation
  - Strong removal
---

# Revocation reaches concurrent changes

A revocation takes effect not only on the changes that follow it in the history but also on those concurrent with it, which neither follow it nor come before it. Changes that came before the revocation stay valid. Because a revoked author can make a new change look concurrent by choosing old predecessors, a revocation that reached only its successors could be escaped by back-dating; reaching concurrent changes closes that gap. GUARDTs calls it "a revocation-wins semantics: writes that are concurrent with a revocation of their authorizing capability are rejected".[^guardts-p13]

## Where it's used

- **GUARDTs:** "A revocation does not affect earlier events",[^guardts-p6] rejecting concurrent writes "eliminates the backdating loophole",[^guardts-p13] and writes are "applied optimistically and reverted if concurrent revocations become locally known".[^guardts-p5]
- **ECAC:** authorization events "revoke an authorization in causally succeeding as well as causally concurrent events".[^ecac-p7]
- **Jacob, Stuber and Hartenstein:** a revocation "deauthorizes successor and concurrent events of the revocation that present the granted capability".[^jacob-p5]
- **p2panda:** "Removal or demotion of a manager causes any concurrent actions by that member to be invalidated".[^p2panda]
- **Rault's thesis:** a policy operation concurrent with a document operation "will prevail, unauthorizing the document operation".[^rault-p48]

## What it assumes

- **A history that says what's concurrent,** such as a [hash-linked history](concept-hash-linked-history.md).
- **Every peer applying the same rule,** so that all reach the same verdict once they hold the same changes.[^guardts-p5g]

## Where it stops holding

- **Concurrency isn't transitive.** A revocation of a revocation can restore a use that the first revocation voided; Jacob, Stuber and Hartenstein call it an anomaly that "follows from the expansion of the scope of effect of revocations to concurrent events".[^jacob-p5]
- **Peers roll back.** A peer that applied a change before learning of a concurrent revocation "must roll back its execution result to an earlier event".[^ecac-p8]
- **Mutual revocations** cancel each other, which is the problem of [mutual revocation](problem-mutual-revocation.md).
- **Reads can't be taken back.** GUARDTs still sends updates committed concurrently with a revocation, because blocking them "would not be possible to enforce".[^guardts-p16]

## Connections

- **Addresses** [Concurrent revocation](problem-concurrent-revocation.md): GUARDTs, ECAC and Jacob, Stuber and Hartenstein use it to decide changes concurrent with a revocation.[^guardts-p13][^ecac-p7][^jacob-p5]
- **Addresses** [Back-dating](problem-back-dating.md): rejecting concurrent writes "eliminates the backdating loophole".[^guardts-p13]
- **Builds on** [Hash-linked history](concept-hash-linked-history.md): the revocation's reach is defined by the causal order such a history records, as in Jacob, Stuber and Hartenstein's hash chronicle, where an event is authorized by a grant before it and no revocation before it or concurrent with it.[^jacob-p2][^jacob-p4]

[^guardts-p5]: [GUARDTs](publication-guardts.md), Section 3.1, "Enforcement at replication boundaries", p. 5.

[^guardts-p5g]: [GUARDTs](publication-guardts.md), Section 3.1, "Replicated event graph", p. 5.

[^guardts-p6]: [GUARDTs](publication-guardts.md), Section 3.2, "GUARDTs Illustrated", p. 6.

[^guardts-p13]: [GUARDTs](publication-guardts.md), Section 4.3.2, "Enforcing Write Access", p. 13.

[^guardts-p16]: [GUARDTs](publication-guardts.md), Section 5.4, after Theorem 5.6, p. 16.

[^ecac-p7]: [To the Best of Knowledge and Belief](publication-eventually-consistent-access-control.md), Section 4.2, "Eventually Consistent Authorization", p. 7.

[^ecac-p8]: [To the Best of Knowledge and Belief](publication-eventually-consistent-access-control.md), Section 4.2, App State Confluence, p. 8.

[^jacob-p2]: [Towards System-Oriented Formal Verification of Local-First Access Control](publication-formal-verification-of-local-first-access-control.md), Section 2, "Local-First Systems and Related Work", p. 2.

[^jacob-p5]: [Towards System-Oriented Formal Verification of Local-First Access Control](publication-formal-verification-of-local-first-access-control.md), Section 3, the discussion of the security invariants, p. 5.

[^p2panda]: [p2panda-auth](publication-p2panda-auth.md), "Design", "Concurrency Resolution for Conflicting Operations".

[^rault-p48]: [Access control mechanisms for collaborative systems without central authority](publication-access-control-without-central-authority.md), Section 3.5, p. 48.

[^jacob-p4]: [Towards System-Oriented Formal Verification of Local-First Access Control](publication-formal-verification-of-local-first-access-control.md), Section 3, Spec. 2, p. 4.
