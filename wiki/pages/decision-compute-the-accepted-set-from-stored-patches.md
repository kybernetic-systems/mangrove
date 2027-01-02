---
description: Each copy recomputes the patches it accepts from what it stores and its policy, and logs each change
date: 2027-01-02
deciders:
  - Aadit Shah
aliases:
  - Accepted set
  - Deterministic reconstruction
  - Recomputing trust
---

# Compute the accepted set from stored patches

Each copy computes the patches it accepts as a deterministic function of the patches it stores and its effective policy, evaluating policy patches before data patches, and logs how the set changes and why.

## Context

Under [Let each copy choose whom it trusts](decision-let-each-copy-choose-whom-it-trusts.md), a copy's policy decides which patches count, and under [Order authority by a tree of grants](decision-order-authority-by-a-tree-of-grants.md) a revocation can stop patches counting that the copy already accepted. [#70](https://github.com/kybernetic-systems/mangrove/issues/70) asked what revoking trust does to patches already accepted. Item 4 of the recommended design in [Trust in peer-to-peer systems](reference-trust-in-peer-to-peer-systems.md) answers how a copy gets from its patches to what it accepts, and [#94](https://github.com/kybernetic-systems/mangrove/pull/94) holds the review.

What mattered:

- Two copies with the same policy and the same patches should accept the same patches, whatever order they arrived in.
- Revocations arrive late, so what a copy accepted can shrink.
- People resolve conflicts, as [Leave conflict resolution to people](decision-people-resolve-conflicts.md) decided.

## Options

1. **Decide on arrival and never roll back,** as ORCHESTRA's reconciliation and ACGreGate do.
   - Pros: nothing a person saw is taken back.
   - Cons: what a copy holds depends on when patches arrived, as Taylor and Ives's information flow is "relative" to when each peer last reconciled, and a revocation can't undo what it should have refused.
2. **Apply at once and undo when a revocation arrives,** as Rault's thesis, GUARDTs and Imine and others' editor do.
   - Pros: available offline, and the undo is local.
   - Cons: undoing patch by patch needs inverses and care with what depends on them, and the result can still depend on order.
3. **Let an arbiter commit an order,** as Bayou's primary does.
   - Pros: one final order, and rights checked again at commit.
   - Cons: a central copy, which the earlier decision rejects.
4. **Recompute from stored patches,** as [deterministic reconstruction](concept-deterministic-reconstruction.md) collects from Brocco's work, and as Gatterbauer and Suciu simply re-run their algorithm when a value changes.
   - Pros: the same patches and policy give the same result on every copy, with no dependence on arrival order, and a revocation is just another input.
   - Cons: recomputing costs more the longer the history, and what a person saw can disappear.

## Decision

Option 4:

1. **The accepted set is a deterministic function** of the patches a copy stores and its effective policy, the rules its root gives once what it follows is resolved.
2. **Policy patches are evaluated first,** in the order of the chain of grants, then data patches. Endorsements and accepting what a trusted author builds on apply only to data patches, so grants and revocations count only through the tree.
3. **Trust accepts or refuses; it doesn't rank.** Conflicts go to people, and a recomputed set that breaks a constraint, such as a row a revocation brings back, is a conflict to resolve before integrating, as [Resolve conflicts before integrating them](decision-resolve-conflicts-before-integrating.md) decided.
4. **Each copy logs how its accepted set changed,** and why, so that it can show what someone saw earlier and what removed it.

It was chosen because it's the only option that gives the same result on copies with the same inputs without a central copy. Kleppmann and Howard's limit points the same way: no coordination-free rule can keep every copy from ever holding a write whose grant was revoked concurrently, so a copy has to be able to drop it once the revocation arrives.

## Consequences

- How much copies whose effective policies differ still agree is open, [Convergence under different trust policies](problem-convergence-under-different-trust-policies.md).
- Whether an incremental evaluator matches full recomputation, and what recomputing costs on a long history, are to be found out first, as [Trust in peer-to-peer systems](reference-trust-in-peer-to-peer-systems.md) lists.
- What people see when recomputing removes data they've seen or built on is left to the design of the interface, as is how revoking meets erasure, with [#84](https://github.com/kybernetic-systems/mangrove/issues/84).
