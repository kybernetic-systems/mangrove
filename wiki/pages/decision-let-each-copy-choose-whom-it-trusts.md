---
description: Each copy's own policy decides whose patches it accepts, and no copy is canonical by design
date: 2027-01-02
deciders:
  - Aadit Shah
aliases:
  - Local trust
  - No canonical copy
---

# Let each copy choose whom it trusts

Each copy of a Mangrove system decides by a policy of its own whose patches it accepts, and no copy is canonical by design.

## Context

Mangrove authenticates people with key pairs, and its devices are equal peers. [#70](https://github.com/kybernetic-systems/mangrove/issues/70) asked how peers authorize changes without a central copy. Its "What was agreed" section records the model: no copy is in charge, each person chooses whom they trust, and a copy becomes the one that counts only because people agree it should, as a team's does when its members follow their leader. [How Mangrove decides whom to trust](explanation-distributed-trust.md) explains it. This record sets the choice down as a decision, so that the records that build on it have one to cite, as a review of [#94](https://github.com/kybernetic-systems/mangrove/pull/94) suggested.

The research behind it is in [Trust in peer-to-peer systems](reference-trust-in-peer-to-peer-systems.md).

## Options

1. **A canonical copy approves every patch,** as a server would.
   - Pros: every copy that syncs with it converges, and revoking someone takes effect in one place.
   - Cons: it forces a client-server model onto a peer-to-peer network. With three people, whoever holds the canonical copy becomes a hub the other two can't work without.
2. **One rule for all peers,** replicated with the data, as Matrix, GUARDTs, Keyhive, Holochain and Kleppmann's Byzantine fault tolerant CRDTs do.
   - Pros: peers that receive the same changes converge on one state, and the designs and proofs for it are the most developed.
   - Cons: someone has to set the rule for everyone, usually a group's creator, and a person can't refuse someone the group trusts, or trust someone it doesn't, without leaving the group.
   - Cons: it can't be enforced. Nothing stops a person's copy from applying a rule of its own. These systems call such a copy faulty, as [Making CRDTs Byzantine Fault Tolerant](publication-making-crdts-byzantine-fault-tolerant.md) needs "all correct nodes" to agree on validity, or part of another network, as the [Holochain white paper](publication-holochain-white-paper.md) does, and promise convergence only among the copies that follow the rule. "Without leaving the group" is what the group means, not something the technology makes so.
3. **Each copy's own policy,** as SPKI's verifiers, OpenPGP's receivers, Monotone's users, ORCHESTRA's peers and Brocco's melda-sec replicas each decide for themselves.
   - Pros: it matches how trust works among people, and the agreed example needs it: Alice may refuse Charlie's patches while Bob accepts them. A team that wants one rule can still follow its leader's policy.
   - Cons: copies whose policies differ hold different patches, and what they still share is an open problem, [Convergence under different trust policies](problem-convergence-under-different-trust-policies.md). Few designs work this way over shared state, so more of the design is new.

## Decision

Option 3. Each copy's policy decides which patches it accepts. Where one copy counts for more than the others, as a team leader's or an organization's, that comes from people's agreement and from the team following that copy's policy, not from the technology.

It was chosen because one rule for all can't be enforced on a person's own copy, so sharing a rule is in the end a choice each copy makes. Option 3 makes that choice explicit, and one rule for all becomes its special case: a team whose members follow one policy with no exceptions of their own.

## Consequences

- Copies can hold different patches, as they already can when each person decides which patches their copy includes.
- Teams need a way to share a policy and follow it, which [Keep each copy's trust policy as a signed patch](decision-keep-trust-policies-as-signed-patches.md) gives.
- Each copy has to decide for itself what revoking trust does and what becomes of patches built on refused ones, which [Order authority by a tree of grants](decision-order-authority-by-a-tree-of-grants.md), [Name what a revocation keeps](decision-name-what-a-revocation-keeps.md) and [Count a patch through its author's grants](decision-count-patches-through-grants.md) decide.
- A team whose members follow its leader's policy with no exceptions gets the agreement a one-rule system gives the copies it calls correct, since copies with the same policy and the same patches accept the same patches, as [Compute the accepted set from stored patches](decision-compute-the-accepted-set-from-stored-patches.md) records. A member who adds an exception drops out of that agreement without anyone being told, where a one-rule system would call their copy faulty.
- Showing a person why their copy differs from someone else's is needed, and is part of the interface's design.
