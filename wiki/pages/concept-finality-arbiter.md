---
description: A trusted peer signs which changes it has seen, and everyone orders conflicts by its announcements
aliases:
  - Epoch-resolved arbitration
  - Epoch events
  - Closed past
  - Checkpointing
  - Notary
---

# Finality arbiter

A finality arbiter is a peer that everyone in a group trusts to announce, now and then, a signed list of the latest changes it has seen. Every peer orders changes by these announcements before any other rule, so whatever an announcement covers is settled, and a change that claims to be older but wasn't announced counts as newer than every announcement. Dougal introduces it for revocations between equals, because "an external arbiter is required to order concurrent events".[^era-p1]

## Where it's used

- **ERA:** "A finality arbiter is a CRDT peer which periodically announces the event IDs of its current sources in its local DAG", and "Epochs define a closed past [5] to prevent backdating".[^era-concept][^era-epochs] Events in no epoch run "after all other epochs, regardless of what the causal predecessors are in the event itself".[^era-epochs]
- **Bayou:** "one server designated as the primary" commits writes, and "Committed Writes are ordered according to the times at which they commit and before any tentative Writes". The primary also checks writers' rights again, so a revocation applied there takes effect without every server hearing of it.[^bayou-primary][^bayou-tentative][^bayou-ac] It can be the laptop where most updates happen, so that "the user’s updates to his own calendar commit immediately".[^bayou-locus]
- **Imine and others' editor:** the one administrator validates each edit, and until then the edit is tentative and a revocation can still undo it.[^imine-valid]
- **Proposed for Matrix:** ERA suggests the room's creator, whose role can't be changed, could act as arbiter.[^era-creator]

## What it assumes

- **One arbiter trusted by all,** to order honestly and on time: "The finality arbiter is trusted to monotonically generate epochs", and participants "trust the finality arbiter that the group creator has selected".[^era-trust]
- **Signatures that make misbehaviour provable,** "similar to certificate authorities in a public key infrastructure".[^era-trust]

## Where it stops holding

- **Without the arbiter** nothing new becomes final, though what's final stays final, and security-sensitive operations "may wait for finality (and thus may block)".[^era-conclusion] In Bayou, "Writes accepted by other servers simply remain tentative" until they reach the primary.[^bayou-locus]
- **Within one epoch,** events are sorted "by revocation, timestamp, event hash, etc.",[^era-epochs] the tie-breakers Dougal found open to gaming.[^era-event]
- **With per-copy trust.** Our reading: it needs a whole group to trust one arbiter, which Mangrove's copies don't share by default. A team that follows its leader could treat the leader's copy as its arbiter.

## Connections

- **Addresses** [Mutual revocation](problem-mutual-revocation.md): Dougal proposes it to settle admins who revoke each other.[^era-p1]
- **Addresses** [Back-dating](problem-back-dating.md): "Epochs define a closed past [5] to prevent backdating".[^era-epochs]

[^era-p1]: [ERA](publication-era-duelling-admins.md), Abstract, p. 1.

[^era-concept]: [ERA](publication-era-duelling-admins.md), Section 4, "Concept: Epoch-Resolved Arbitration", p. 5.

[^era-epochs]: [ERA](publication-era-duelling-admins.md), Section 4.1, "Epoch events", with Figures 6 and 7, p. 5.

[^era-event]: [ERA](publication-era-duelling-admins.md), Section 3.2, "Event-based arbitration", p. 4.

[^era-trust]: [ERA](publication-era-duelling-admins.md), Section 5.1, "Arbiter Trust", p. 6.

[^era-conclusion]: [ERA](publication-era-duelling-admins.md), Section 6, "Conclusion and Future Work", p. 7.

[^era-creator]: [ERA](publication-era-duelling-admins.md), Section 5.3, "Group Creator as Finality Arbiter", p. 7.

[^bayou-primary]: [Managing Update Conflicts in Bayou](publication-managing-update-conflicts-in-bayou.md), Section 6, "Write Stability and Commitment", its paragraphs on the primary, p. 177.

[^bayou-tentative]: [Managing Update Conflicts in Bayou](publication-managing-update-conflicts-in-bayou.md), Section 5, "Replica Consistency", its paragraph on tentative writes, p. 177.

[^bayou-ac]: [Managing Update Conflicts in Bayou](publication-managing-update-conflicts-in-bayou.md), Section 8, "Access Control", p. 180.

[^bayou-locus]: [Managing Update Conflicts in Bayou](publication-managing-update-conflicts-in-bayou.md), Section 6, "Write Stability and Commitment", its last three paragraphs, p. 178.

[^imine-valid]: [A Flexible Access Control Model for Distributed Collaborative Editors](publication-flexible-access-control-for-collaborative-editors.md), Section 4.2, the third scenario, p. 97.
