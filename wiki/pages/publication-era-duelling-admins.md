---
description: Dougal's paper on admins who revoke each other, and an arbiter whose epochs fix their order
aliases:
  - Epoch-Resolved Arbitration
  - Duelling admins
  - Finality arbiter
url: https://arxiv.org/abs/2601.22963
authors:
  - Kegan Dougal
year: 2026
---

# ERA: Epoch-Resolved Arbitration for Duelling Admins in Group Management CRDTs

"ERA: Epoch-Resolved Arbitration for Duelling Admins in Group Management CRDTs", by Kegan Dougal, asks what should happen when two admins of a replicated group revoke each other at once. It argues that no rule computed from the history alone is fair, because a revoked admin can back-date a revocation of their own and turn a sequence into a tie, so "an external arbiter is required to order concurrent events".[^p1][^p5-scenarios] It adds a finality arbiter, a peer that now and then signs and announces the latest events it has seen, and every peer orders events by these epochs before any other rule.[^p5-concept][^p5-epochs][^p6-trust] It appeared at PaPoC '26, in April 2026, and its author works for Element, "which develops software based on the Matrix protocol".[^p1-ref][^p7-ack]

We read version 2 from arXiv, converted from its PDF, on 2027-01-02. Page numbers are the printed ones.

## The duelling admins problem

- "Demotion (or revocation) is problematic in these systems because it is a non-monotonic operation", and two admins who demote each other form "a revocation cycle which must be automatically resolved by the CRDT merge function."[^p1-intro]
- Without arbitration, peers must "accept both demotions, reject both, or pick one (which is a form of arbitration)", and the first two fail because "a Byzantine user can influence the resolution by backdating a demotion".[^p4-design]

- The introduction says the paper will "explain how Keyhive and Matrix solve it", and cites the "Keyhive Group Membership Design" document, its reference [7].[^p1-intro]

## Back-dating, detectable and not

- Detectable back-dating is when "a peer sends an event concurrent with itself".[^p2]
- Undetectable back-dating is when "a peer sends an event concurrent to the latest received event, instead of causally after it", which looks the same as "a correct peer under poor network conditions".[^p3]
- A duel caused by network delay and one caused by retaliation give DAGs that "are structurally identical. No peer can distinguish these cases from the DAG alone."[^p5-scenarios]

## The alternatives it rejects

- **Forbidding equals from demoting each other** fails "because the user who first gained that role can backdate".[^p4-design]
- **Excluding back-daters:** people back-date by accident, since "users can accidentally backdate if they restore a database / mobile backup which can forget their most recently sent events".[^p4-design]
- **Seniority:** Kleppmann's seniority ranking, in which "Group creator has rank 1", each user ranks one below whoever added them, and ties are broken by the hashes of the operations that added them, fails because "there is always one user who is guaranteed to win any conflicts, even if the roles indicate shared authority".[^p4-design]
- **Retaliation and self-demotion:** under seniority, a demoted senior user "can simply backdate a retaliatory demotion to cancel out their own demotion", and "Seniority ordering is incomplete when handling concurrent events sent by the same user, resulting in the inability to enforce self-demotions".[^p4-design] In Figure 5 a user back-dates a demotion of another "despite not being authorised to demote anymore".[^p4-fig5]
- **Tie-breaking by timestamp or event ID,** as in Matrix, lets an admin win by "making superficial modifications to the event data to produce a lower / higher event ID hash".[^p4-event]
- **Consensus among admins** falls to Sybils, since "existing Admins can backdate sockpuppet Admin accounts to gain a majority".[^p4-consensus]

## Epoch events

- "A finality arbiter is a CRDT peer which periodically announces the event IDs of its current sources in its local DAG", so "both duelling admins must trust that the finality arbiter is emitting sources honestly."[^p5-concept]
- "Epochs define a closed past [5] to prevent backdating", and "Events not in any epoch are in a pending epoch which executes after all other epochs, regardless of what the causal predecessors are in the event itself."[^p5-epochs]
- Within an epoch, "events can then be sorted by revocation, timestamp, event hash, etc."[^p5-epochs]
- Epochs "only need to be sent in response to non-monotonic operations such as the demote operation", and "until finality is reached, both ERA and blockchains can exhibit rollbacks".[^p6-discussion]

Our reading: ERA doesn't tell the two duels apart either. It settles them by the order the arbiter saw, and within one epoch falls back on the tie-breakers it found open to gaming.

## What the arbiter is trusted with

- "The finality arbiter is trusted to monotonically generate epochs", and its signed epochs "allow other peers to prove misbehaviour and enforce accountability, similar to certificate authorities in a public key infrastructure".[^p6-trust]
- "Trust in finality arbiters does not extend to other CRDT group participants", but "This requires participants to trust the finality arbiter that the group creator has selected."[^p6-trust]
- Without the arbiter, "finalised events are safe from being rolled back, but no other events will be finalised", and security-sensitive operations "may wait for finality (and thus may block)".[^p7]

## The group creator as arbiter

In Matrix, "Creator role assignments are immutable", so the creator could act as arbiter "without introducing trust issues because the creator is already trusted".[^p7-creator]

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Revoking trust:** mutual revocation between equals, detectable and undetectable back-dating, and epochs that close the past.
- **Building on others' changes:** a revocation can roll back what relied on the revoked authority until an epoch makes it final.
- **Defaults:** the first user is Admin, and the creator picks the arbiter.
- **Assumptions:** one user per peer, one ordering rule for the whole group, no trusted clock, and an arbiter trusted to order honestly.

Our reading: an epoch resembles a team leader's copy announcing which patches it holds, which members who follow the leader could take as the order for conflicting revocations.

[^p1]: Abstract, p. 1.

[^p1-intro]: Section 1, "Introduction", p. 1.

[^p1-ref]: The ACM reference format, p. 1.

[^p2]: Section 2.2, "Backdating", p. 2.

[^p3]: Section 2.2, "Backdating", p. 3.

[^p4-design]: Section 3.2, "Design Considerations", p. 4.

[^p4-event]: Section 3.2, "Event-based arbitration", p. 4.

[^p4-consensus]: Section 3.2, "Consensus-based arbitration", p. 4.

[^p5-scenarios]: Section 3.2, the paragraph on the two scenarios, p. 5.

[^p5-concept]: Section 4, "Concept: Epoch-Resolved Arbitration", p. 5.

[^p5-epochs]: Section 4.1, "Epoch events", with Figures 6 and 7, p. 5.

[^p6-discussion]: Section 5, "Discussion", p. 6.

[^p6-trust]: Section 5.1, "Arbiter Trust", p. 6.

[^p7]: Section 6, "Conclusion and Future Work", p. 7.

[^p7-ack]: Acknowledgments, p. 7.

[^p7-creator]: Section 5.3, "Group Creator as Finality Arbiter", p. 7.

[^p4-fig5]: Section 3.2, Figure 5, p. 4.
