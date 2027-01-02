---
description: Only someone whose grant a delegation's chain passes through may revoke that delegation
aliases:
  - Upstream revocation
  - may_revoke
---

# Revocation through the delegation chain

When each delegation names the one delegation that authorizes it, a revocation can be allowed only to those whose own delegation the revoked one's chain passes through. A revoker can then cut any delegation below its own, but never one beside or above it, so two delegates of the same grant can't remove each other, and no revocation can reach the grant it relies on.

## Where it's used

- **GUARDTs:** a replica "may revoke any delegation whose authorization chain passes through a delegation it authored", the genesis event "cannot be revoked", and revoking a delegation also invalidates every delegation whose chain passes through it.[^guardts]
- **UCAN:** "An Issuer of a particular Delegation in a proof chain MAY revoke that Delegation", "even transitively in the delegation chain".[^ucan-scope]
- **Keyhive:** a revocation "needs authority and provenance", and Alice can cut Carol's certificate to Dan "two hops downstream" because "Dan's access runs through Alice".[^keyhive]

## What it assumes

- **One authorizing parent for each delegation,** fixed when it's made, such as GUARDTs' "authorizing parent", whose recursion over revocations "terminates because the event graph is acyclic".[^guardts]
- **A root nobody can revoke,** such as GUARDTs' genesis event.[^guardts]

## Where it stops holding

- **Equals who should be able to remove each other.** Our reading: delegates of the same grant can't, so a dispute between them goes to whoever holds a grant above both, which is close to the seniority ranking ERA rejects because "there is always one user who is guaranteed to win any conflicts, even if the roles indicate shared authority".[^era]
- **A stolen key high in the chain** can revoke everything below it, and only those above it can answer. Our reading, from GUARDTs' rule: nothing below a delegation can revoke it.[^guardts]
- **Several chains.** Access through another chain survives in UCAN and Keyhive, so revoking one chain doesn't remove a person.[^ucan-rev][^keyhive]

## Connections

- **Addresses** [Mutual revocation](problem-mutual-revocation.md): Our reading: two delegates of the same grant can't revoke each other, so the case can't arise between them, though it still can across separate chains.
- **Addresses** [Revoking trust](problem-revoking-trust.md): GUARDTs decides with it who may revoke a delegation and what a revocation invalidates.[^guardts]
- **Builds on** [Attenuated delegation](concept-attenuated-delegation.md): Our reading: it needs the chain of delegations that attenuated delegation forms, and adds who may cut it.
- **Is an alternative to** [Finality arbiter](concept-finality-arbiter.md): Our reading: both settle two admins who revoke each other, one by forbidding it between delegates of one grant, the other by letting an arbiter order the revocations.

[^guardts]: [GUARDTs: Decentralized Access Control for Replicated Data Types](publication-guardts.md), Section 4.2.3, "Cascading Revocations", p. 11.

[^ucan-scope]: [UCAN](publication-ucan.md), revocation spec, "Semantics", "Scope".

[^ucan-rev]: [UCAN](publication-ucan.md), revocation spec, "Semantics", "Scope".

[^keyhive]: [Keyhive lab notebook](publication-keyhive-lab-notebook.md), entry 07, "Revocation".

[^era]: [ERA: Epoch-Resolved Arbitration for Duelling Admins in Group Management CRDTs](publication-era-duelling-admins.md), Section 3.2, "Design Considerations", p. 4.
