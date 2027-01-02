---
description: Authority flows down a tree of grants, and a grant can be revoked only from at or above its parent
date: 2027-01-02
deciders:
  - Aadit Shah
aliases:
  - Tree of grants
  - Upstream revocation
  - Who may revoke
---

# Order authority by a tree of grants

Authority flows down a tree of grants from each copy's root, and a revocation counts only if it relies on the withdrawn grant's parent or a grant above it.

## Context

Under [Let each copy choose whom it trusts](decision-let-each-copy-choose-whom-it-trusts.md) and [Keep each copy's trust policy as a signed patch](decision-keep-trust-policies-as-signed-patches.md), people pass on authority and take it back. [#70](https://github.com/kybernetic-systems/mangrove/issues/70) asked how trust is delegated and what revoking it does. Item 3 of the recommended design in [Trust in peer-to-peer systems](reference-trust-in-peer-to-peer-systems.md) answers who may revoke. What a revocation keeps is a separate choice, [Name what a revocation keeps](decision-name-what-a-revocation-keeps.md). Five rounds of review in [#94](https://github.com/kybernetic-systems/mangrove/pull/94) shaped both.

What mattered: without a trusted clock, a revoked person can answer with a revocation of their own that claims not to have seen the first, so [mutual revocation](problem-mutual-revocation.md) can't be settled by time, and a rule under which both lose lets anyone revoked take their revoker down with them.

## Options

1. **Rank people by level,** as ECAC and Matrix do: nobody can change someone at or above their own level.
   - Pros: no cycles among people of different levels.
   - Cons: equals still can't remove each other, and a level says nothing about who granted whom.
2. **Let equals revoke each other, and both lose,** as the well-founded semantics gives.
   - Pros: symmetric, and always defined.
   - Cons: anyone revoked can take their revoker down with them, by revoking back.
3. **Let an arbiter or witnesses order revocations,** as ERA's finality arbiter, Bayou's primary or Holochain's majority of witnesses do.
   - Pros: equals can share authority.
   - Cons: it brings back a central copy, or a quorum that a minority partition can't reach.
4. **A tree of grants, revoked only from above,** as GUARDTs lets a replica "revoke any delegation whose authorization chain passes through a delegation it authored", and as UCAN and Keyhive do.
   - Pros: grants name their parent by hash, so the tree has no cycles, and no revocation can reach the grant it relies on.
   - Cons: the cost ERA finds in seniority, that one person wins every conflict. Two co-admins who fall out go to whoever holds a grant above both, and a stolen key high in the tree can revoke everything below it.

## Decision

Option 4:

1. **A grant gives a scope to a key or role,** within the scope of the grant it relies on, which it names by hash, and may let the grantee grant further. A grant that reaches beyond its parent's scope is narrowed to the overlap, as SPKI intersects authorizations.
2. **A revocation withdraws one grant,** and counts only if it relies on that grant's parent or a grant above it.
3. **A grantee can resign a grant, and a key's holder can renounce the key,** withdrawing every grant to it. Both only remove, so they need no standing.
4. **Revocations are weak:** they withdraw one grant, and the grantee keeps what other grants give.

It was chosen because it is the one rule that removes mutual revocation among grants without a central copy or a quorum.

## Consequences

- Recovering from a stolen key high in the tree means revoking from above, or from the copy's own root, and granting again to a new key.
- Mutual revocation remains among one person's devices, which moves to how a person revokes a stolen device, with [#66](https://github.com/kybernetic-systems/mangrove/issues/66), and across the policies a copy follows, which [Keep each copy's trust policy as a signed patch](decision-keep-trust-policies-as-signed-patches.md) evaluates side by side.
- Whether this makes the policy layer well defined on every history, with exceptions, followed policies and endorsements, and whether teams can live with authority ordered by grants, are to be found out first, as [Trust in peer-to-peer systems](reference-trust-in-peer-to-peer-systems.md) lists. How roles fit the tree, and how a team moves a grant to a new parent, are left open in its Still open list.
