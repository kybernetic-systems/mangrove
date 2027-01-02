---
description: What copies can still agree on when each accepts changes by a trust policy of its own
aliases:
  - Subjective validity
  - Trust domains
  - Intentional divergence
  - Per-peer policies
---

# Convergence under different trust policies

Replicated data types promise that copies which have received the same changes reach the same state. That promise assumes every copy accepts the same changes. When each copy accepts changes by a trust policy of its own, copies that received the same changes can end in different states, because they accept different ones. Most systems read for #70 avoid this by giving every peer one rule: Wobber and others reject local roots of trust as "what might be thought of as intentional divergence, and it runs contrary to our goal of eventual consistency".[^wobber] Mangrove chose per-copy policies, so it needs to know what its copies can still agree on.

## Why it matters for Mangrove

Each copy chooses whom it trusts, and its policy decides which patches it accepts.[^explanation] Alice and Bob can hold the same patches and see different data, and that's intended. But Mangrove still has to say what holds between such copies: whether two copies with the same policy agree, what a patch means on a copy that rejected the patches it builds on, and how two copies can tell whether they differ by policy or by what they've received.

Mangrove's answer: each copy computes what it accepts from the patches it stores and its effective policy, so copies with the same policy and patches agree, as [Compute the accepted set from stored patches](decision-compute-the-accepted-set-from-stored-patches.md) decides; what copies with different policies share is still open.

## What a solution must do

- State what converges: the set of patches held, the state under one policy, or both.
- Keep copies that apply the same policy to the same patches in the same state.
- Let a copy compute the state another policy would give, if it holds the same patches, so people can compare views.

## What's been tried

- **Converge by trust domain:** Brocco's melda-sec stores and passes on every update and filters them when it rebuilds the state, so "Replicas with identical configurations will converge to the same state, while replicas with different configurations may derive different subsets of accepted updates."[^composable-p8] The proofs are sketches.[^composable-p7]
- **One shared rule:** Kleppmann's BFT CRDTs need every correct node to apply the same validity check,[^bft] and so do GUARDTs, Matrix and Rault's policy CRDT.[^guardts][^matrix][^rault] Brocco's dual-CRDT design replicates one governance document that every replica rebuilds from a bootstrap configuration,[^dual] by our reading the same on every replica. Kleppmann and Howard state the assumption outright: "We assume that all correct replicas use the same invariants", and prove that invariants can be kept without coordination, whatever number of peers are Byzantine, only for invariant-confluent transactions.[^bec-same][^bec-thm] Albouy and others' proof-of-work difficulty "is locally computed, converges system-wide", because it is "a deterministic function of the PO-log contents", which by our reading needs every replica to use the same cost function and the same rule for adjusting it.[^albouy-pow][^albouy-fair]
- **Show what every solution agrees on:** Gatterbauer and Suciu compute each user's values from everyone's prioritized trust mappings. Trust cycles can allow several stable solutions, and each user is shown the values that hold in all of them; an extension finds the pairs of users who "agree in all stable solutions". The answer needs every user's mappings, and doesn't depend on the order updates arrive in.[^gs-cert][^gs-order]
- **Leave it to each verifier:** OpenPGP "places final authority for validity upon the receiver of a signature",[^openpgp] SPKI's verifier holds its own ACL,[^spki] and PolicyMaker's "Each party in the network can decide in each circumstance whether to accept the credentials presented by a second party".[^pm] None of these replicates state, so none has to say what copies agree on.
- **One rule for each network:** in Holochain every agent in an application's network validates by the same rules, and a chain that starts from other rules belongs to "a different network playing by a different set of rules". Rules change by moving to a new network.[^hc-dna][^hc-migrate]
- **Filter one shared history:** Monotone's users each judge the same database with their own trust hooks, so it gives each user "a different filtered view of valid revisions".[^mtn-hooks]
- **Let the databases diverge:** ORCHESTRA's peers share a permanent record of published updates, and each filters them by its own trust policies, in "a peer-centric model of consistency, in which many data items are common across instances, but each is allowed to diverge based on local updates or different trust priorities".[^orchestra] It states no result on what peers with different policies have in common. Its update exchange defines each peer's instance from the published logs and the trust conditions of the peer and of those it maps from, so a peer's result depends on trust upstream as well as its own.[^ux]
- **Reconcile by each peer's priorities:** Taylor and Ives define ORCHESTRA's reconciliation, in which "each participant may have a different (though conceptually overlapping) data instance". They state no result on what peers with different rules share, and measure how far instances differ only when "All participants in the simulation trust each other at the same priority for all updates".[^taylor-abs][^taylor-s6]
- **Proceed where every candidate agrees:** Monotone's policy proposal, faced with several candidate policies, queries each, "and if they all agree, we go with that".[^mtn-multi]
- **Agree only among those who chose well:** in asymmetric Byzantine quorum systems each process chooses whom it trusts, and the protocols guarantee agreement only among wise processes, those whose choice proved right, and progress only within the largest guild of them.[^asym-wise] There, processes that disagree count as failed, and the trust is about who stays correct, not which changes to accept.[^asym-setting]
- **Choose what to keep:** Scuttlebutt clients "may want to use the follow graph to decide which feeds to display to the user and which to replicate".[^ssb] The choice is which single-writer feeds to hold, not whose changes to a shared object count.

## Prior work searched

On 2027-01-02 we searched the web for "replicas with different trust policies each peer own access control policy convergence CRDT subjective validity" (extended), which turned up Brocco's two papers, and followed citations from Wobber and others and Kleppmann's BFT CRDTs, as [the pull request for #70](https://github.com/kybernetic-systems/mangrove/pull/94) logs. Brocco and Wobber and others state convergence results only for replicas that share a trust configuration or the same policy claims;[^composable-p8][^wobber-p9] we found none for replicas whose policies differ. After a review on the same day asked for other fields' names, we searched for "subjective trust each peer own trust policy eventual consistency replicated database divergence trust policies" and "update exchange peer data management trust conditions provenance reject updates per peer" (standard), which turned up ORCHESTRA, asymmetric quorum systems, and Stellar's and Ripple's federated quorums.

## Connections

_None yet._

## Not yet read

- **Sheff and others' Heterogeneous Paxos** (OPODIS 2020), which a review on 2027-01-02 named as letting each learner choose its own trust assumptions and stating which pairs of learners must agree. Set aside because the reading reached its limit.

- **Federated Byzantine quorum systems,** as in Mazières's Stellar consensus protocol and García-Pérez and Gotsman's analysis (arXiv 1811.03642), and Losa and others' personal Byzantine quorum systems, which by the asymmetric-trust paper's account may split into "several separate consensus clusters".[^asym-pbqs] They might say what peers that choose their own quorums can still agree on. Found by the review's searches on 2027-01-02, and set aside because the reading reached its limit.
- **Kot and Koch, "Cooperative update exchange in the Youtopia system"** (PVLDB 2009), which Gatterbauer and Suciu compare with their own certain and possible values.[^gs-related] Set aside because the reading reached its limit.

## Still open

- Whether convergence by trust domain survives [changes built on distrusted changes](problem-changes-built-on-distrusted-changes.md), when a policy accepts a distrusted change because a trusted change builds on it. Settled by a proof or an experiment on a model of Mangrove's patches.

[^wobber]: [Policy-based Access Control for Weakly Consistent Replication](publication-policy-based-access-control-for-weakly-consistent-replication.md), Section 5, "Design motivation and limitations", p. 10.

[^explanation]: [How Mangrove decides whom to trust](explanation-distributed-trust.md), "Each copy chooses".

[^composable-p8]: [A Composable CRDT Layer for Byzantine-Resilient Deterministic Reconstruction](publication-composable-crdt-layer-for-byzantine-resilience.md), Section 4.9, "Discussion", p. 8.

[^composable-p7]: [A Composable CRDT Layer for Byzantine-Resilient Deterministic Reconstruction](publication-composable-crdt-layer-for-byzantine-resilience.md), Section 4.3, "Deterministic validation", Lemma 4.1 and its sketch, p. 7.

[^bft]: [Making CRDTs Byzantine Fault Tolerant](publication-making-crdts-byzantine-fault-tolerant.md), Section 3.4, "Checking validity of updates", p. 5.

[^matrix]: [Matrix room version 12](publication-matrix-room-version-12.md), "Authorisation rules", the paragraphs before the numbered rules.

[^guardts]: [GUARDTs](publication-guardts.md), Section 3.1, "Replicated event graph", p. 5.

[^rault]: [Access control mechanisms for collaborative systems without central authority](publication-access-control-without-central-authority.md), Section 3.1, "Security hypotheses", and Section 3.2, p. 31.

[^dual]: [A Dual-CRDT Architecture for Decentralized Trust Governance and Evolution](publication-dual-crdt-trust-governance.md), Section 6, p. 9.

[^openpgp]: [OpenPGP Message Format](publication-openpgp-message-format.md), Section 5.2.1, "Signature Types".

[^spki]: [SPKI Certificate Theory](publication-spki-certificate-theory.md), Section 1.1, "Glossary", the entries for ACL, CERTIFICATE and THRESHOLD SUBJECT.

[^pm]: [Decentralized Trust Management](publication-decentralized-trust-management.md), Section 1, "Introduction", the principles of local control and of separating mechanism from policy, p. 165.

[^ssb]: [Scuttlebutt Protocol Guide](publication-scuttlebutt-protocol-guide.md), "Following", "Follow graph".

[^wobber-p9]: [Policy-based Access Control for Weakly Consistent Replication](publication-policy-based-access-control-for-weakly-consistent-replication.md), p. 9, Section 4, "Maintaining eventual consistency".

[^orchestra]: [The ORCHESTRA Collaborative Data Sharing System](publication-orchestra-collaborative-data-sharing.md), Section 7, "Related work", p. 31.

[^asym-wise]: [Asymmetric Distributed Trust](publication-asymmetric-distributed-trust.md), Section 1, "Introduction", p. 2, and Section 4.2, "Naïve and wise processes" and "Guilds", p. 10.

[^asym-setting]: [Asymmetric Distributed Trust](publication-asymmetric-distributed-trust.md), Section 4.2, "Asymmetric trust", p. 8.

[^asym-pbqs]: [Asymmetric Distributed Trust](publication-asymmetric-distributed-trust.md), Section 2, "Related work", "Models of asymmetric trust", p. 4.

[^ux]: [Update Exchange with Mappings and Provenance](publication-update-exchange-with-mappings-and-provenance.md), Section 2.1, p. 5, Section 3.3, p. 10, and Section 7, "Related Work", pp. 19–20.

[^mtn-multi]: [Monotone's versioned policy RFC](publication-monotone-versioned-policy-rfc.md), msg00140, "Multiple candidates".

[^mtn-hooks]: [Monotone manual](publication-monotone-manual.md), Section 6.1.6, "Trust Evaluation Hooks".

[^hc-dna]: [Holochain white paper](publication-holochain-white-paper.md), "Source Chain: Formal State Model", p. 19.

[^hc-migrate]: [Holochain white paper](publication-holochain-white-paper.md), "Detailed Axioms and Architectural Consequences", p. 5, and Appendix A, "The Action Data Type", pp. 35–36.

[^taylor-abs]: [Reconciling while Tolerating Disagreement in Collaborative Data Sharing](publication-reconciling-while-tolerating-disagreement.md), Abstract.

[^taylor-s6]: [Reconciling while Tolerating Disagreement in Collaborative Data Sharing](publication-reconciling-while-tolerating-disagreement.md), Section 6, "Implementation & Experiments", the paragraphs before Section 6.1.

[^bec-same]: [Byzantine Eventual Consistency](publication-byzantine-eventual-consistency.md), Appendix B, Lemma B.1 and its proof, p. 16.

[^bec-thm]: [Byzantine Eventual Consistency](publication-byzantine-eventual-consistency.md), Section 3.2, Theorem 3.1, p. 3.

[^gs-cert]: [Data Conflict Resolution Using Trust Mappings](publication-data-conflict-resolution-using-trust-mappings.md), Section 2, Example 2.6, p. 4, Section 2.1, Definition 2.7, p. 4, and Section 2.5, "Pairs of possible values", p. 6.

[^gs-order]: [Data Conflict Resolution Using Trust Mappings](publication-data-conflict-resolution-using-trust-mappings.md), Section 2.5, "Discussion and Extensions", pp. 5–6.

[^gs-related]: [Data Conflict Resolution Using Trust Mappings](publication-data-conflict-resolution-using-trust-mappings.md), Section 6, "Related Work".

[^albouy-pow]: [Bounding Byzantine Impact in Open CRDT Systems](publication-bounding-byzantine-impact-in-open-crdt-systems.md), Section 3.1, "Proof-of-Work", p. 3.

[^albouy-fair]: [Bounding Byzantine Impact in Open CRDT Systems](publication-bounding-byzantine-impact-in-open-crdt-systems.md), Section 3.1.3, "Adaptive Difficulty and Fairness", p. 5.
