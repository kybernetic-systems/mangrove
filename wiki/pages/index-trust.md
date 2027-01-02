---
description: "Whose changes peers accept with no central copy: the reference, concepts, problems and sources"
---

# Trust without a central copy

This index lists the research on how peers decide whose changes to accept without a central copy: the model Mangrove agreed, the reference that compares systems, the problems it found open, the concepts drawn from the sources, and the sources themselves. The decisions Mangrove made on trust are listed with the explanation in [The product](index-product.md).

## Indexes

- [Sources on replicated data and groups](index-trust-sources-replication.md) — Sources on access control for replicated data, local-first groups and capabilities
- [Sources on certificates, repositories and projects](index-trust-sources-certificates.md) — Sources on certificates, webs of trust, signed repositories and how projects accept patches

## Pages

### The model and the reference

- [How Mangrove decides whom to trust](explanation-distributed-trust.md) — How each copy chooses whose patches to accept, with no copy in charge
- [Trust in peer-to-peer systems](reference-trust-in-peer-to-peer-systems.md) — How the systems in 51 sources decide whose changes to accept, and what it means for Mangrove

### Problems

- [Revoking trust](problem-revoking-trust.md) — What becomes of someone's changes, past, concurrent and built upon, once they're no longer trusted
- [Concurrent revocation](problem-concurrent-revocation.md) — Deciding whether a change made concurrently with the revocation of its author's authority counts
- [Mutual revocation](problem-mutual-revocation.md) — Two people with equal authority revoke each other at once, and every copy must settle it alike
- [Back-dating](problem-back-dating.md) — A revoked author makes a new change claim to predate their revocation, and no clock can tell
- [Changes built on distrusted changes](problem-changes-built-on-distrusted-changes.md) — Whether a trusted person's change counts when it depends on a change by someone you distrust
- [Convergence under different trust policies](problem-convergence-under-different-trust-policies.md) — What copies can still agree on when each accepts changes by a trust policy of its own

### Concepts: histories and policies

- [Hash-linked history](concept-hash-linked-history.md) — A history where each change names the hashes of the changes before it, so its causal past is fixed
- [Local trust policy](concept-local-trust-policy.md) — Each verifier roots trust in a policy of its own, so different peers may accept different changes
- [Policy as replicated data](concept-policy-as-replicated-data.md) — Keeping the rules on who may change what as data in the same history as the changes they govern
- [Deterministic reconstruction](concept-deterministic-reconstruction.md) — Keeping every change received, and computing the state by a deterministic filter over them
- [Storage and execution authorization](concept-storage-and-execution-authorization.md) — Checking a change once, for good, against its past, and again, revisably, against what's concurrent

### Concepts: endorsement and delegation

- [Threshold endorsement](concept-threshold-endorsement.md) — Accepting a change or key only when k of a named set of people sign or approve it
- [Approval bound to the reviewed state](concept-approval-bound-to-reviewed-state.md) — An approval names the exact state it approved, and stops counting once that state changes
- [Vouching by integration](concept-vouching-by-integration.md) — A trusted person's integration of a change vouches for it and what it builds on, whoever wrote it
- [Attenuated delegation](concept-attenuated-delegation.md) — Passing on authority so each step can keep or narrow what it received, never widen it
- [Linked trust](concept-linked-trust.md) — Trusting whoever another principal trusts for a purpose, without naming them in advance

### Concepts: revocation

- [Revocation reaches concurrent changes](concept-revocation-reaches-concurrent-changes.md) — A revocation voids the uses of the revoked authority that follow it and those concurrent with it
- [Revocation that honours history](concept-revocation-honoring-history.md) — A revocation leaves valid what its issuer had already seen, and refuses only what came later
- [Revocation through the delegation chain](concept-revocation-through-the-delegation-chain.md) — Only someone whose grant a delegation's chain passes through may revoke that delegation
- [Optimistic authorization with compensation](concept-optimistic-authorization-with-compensation.md) — Applying a change at once, then undoing it locally if a later-arriving policy change forbids it
- [Content trust](concept-content-trust.md) — Trusting or refusing a particular change apart from its author, with lists of changes
- [Finality arbiter](concept-finality-arbiter.md) — A trusted peer signs which changes it has seen, and everyone orders conflicts by its announcements
