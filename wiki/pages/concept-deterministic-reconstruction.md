---
description: Keeping every change received, and computing the state by a deterministic filter over them
aliases:
  - Filter on read
  - Projection over accumulated updates
  - Trust domain
  - Every update is a proposal
---

# Deterministic reconstruction

Instead of refusing changes when they arrive, each peer stores and passes on every change, and computes its state by a deterministic function that decides which of them count. Agreement on which changes exist is kept apart from the decision about which to use, so peers that hold the same changes and apply the same function reach the same state. Brocco argues that convergence then "does not require replicas to agree on the validity of updates, but only on how a shared set of updates is interpreted."[^composable-p2]

## Where it's used

- **Melda and melda-sec:** all updates, "including malformed or adversarial ones", are kept, and state is "a deterministic projection over the accumulated set of updates".[^composable-p3]
- **The dual-CRDT design:** "every update is treated as a proposal", exchanged freely, "while trust decisions are applied deterministically during state reconstruction".[^dual]
- **Rault's thesis:** integration can "only add and not remove operations from the state", because an authorized operation can become unauthorized later.[^rault]
- **ORCHESTRA's update exchange:** its semantics is "static, emphasizing what data should end up where, rather than when it arrives", and after its errata a peer's consistent instance is "the instance computed by the chase" from the published logs.[^ux]
- **ECAC:** unauthorized events are "kept in case the become (re-)authorized later".[^ecac]

## What it assumes

- **A function that depends only on the changes and the policy,** with no state particular to one replica.[^composable-p2][^composable-p1]
- **Storage for everything,** refused changes included.[^composable-p3] Our reading: a peer that floods others with changes costs them storage even when none of its changes count.

## Where it stops holding

- **Different policies.** Replicas converge only within a trust domain: "Replicas with identical configurations will converge to the same state, while replicas with different configurations may derive different subsets of accepted updates."[^composable-p8]
- **Cut-offs set by when a replica learned.** Brocco's decoupling paper defines trust changes "over the causally observed set of updates", so a replica keeps what it had already accepted.[^decoupling] Our reading: that set depends on the order in which updates reached the replica, the kind of replica-specific state his composable layer rules out, so two replicas with the same keystore can keep different sets unless the kept updates are shared as data, such as an allow-list.
- **Different sets of changes.** Brocco's results "do not guarantee that all correct replicas will necessarily observe the same set of updates".[^composable-bft] Our reading: that's left to how changes spread.

## Connections

- **Addresses** [Convergence under different trust policies](problem-convergence-under-different-trust-policies.md): Brocco uses it to make replicas with the same trust configuration converge while others keep their own consistent views.[^composable-p8]
- **Has been combined with** [Local trust policy](concept-local-trust-policy.md): melda-sec filters by each replica's own keystore when it reconstructs the state.[^composable-p6]

[^composable-p2]: [A Composable CRDT Layer for Byzantine-Resilient Deterministic Reconstruction](publication-composable-crdt-layer-for-byzantine-resilience.md), Section 1, "Introduction", p. 2.

[^composable-p3]: [A Composable CRDT Layer for Byzantine-Resilient Deterministic Reconstruction](publication-composable-crdt-layer-for-byzantine-resilience.md), Section 2, "Related Work", p. 3.

[^composable-p6]: [A Composable CRDT Layer for Byzantine-Resilient Deterministic Reconstruction](publication-composable-crdt-layer-for-byzantine-resilience.md), Section 3.8, "Security extension: signing, authorization, and encryption", p. 6.

[^composable-p8]: [A Composable CRDT Layer for Byzantine-Resilient Deterministic Reconstruction](publication-composable-crdt-layer-for-byzantine-resilience.md), Section 4.9, "Discussion", p. 8.

[^composable-bft]: [A Composable CRDT Layer for Byzantine-Resilient Deterministic Reconstruction](publication-composable-crdt-layer-for-byzantine-resilience.md), Section 4.10, "Toward Full Byzantine Fault Tolerance", p. 8.

[^dual]: [A Dual-CRDT Architecture for Decentralized Trust Governance and Evolution](publication-dual-crdt-trust-governance.md), Section 4, "Trust Mechanisms", p. 4.

[^rault]: [Access control mechanisms for collaborative systems without central authority](publication-access-control-without-central-authority.md), Section 3.3, "Overview", p. 35.

[^ecac]: [To the Best of Knowledge and Belief](publication-eventually-consistent-access-control.md), Section 4.2, Execution Authorization, p. 8.

[^composable-p1]: [A Composable CRDT Layer for Byzantine-Resilient Deterministic Reconstruction](publication-composable-crdt-layer-for-byzantine-resilience.md), Section 1, "Introduction", p. 1.

[^decoupling]: [Decoupling Trust in Byzantine CRDTs](publication-decoupling-trust-in-byzantine-crdts.md), Section 5.1, "Discussion", p. 6.

[^ux]: [Update Exchange with Mappings and Provenance](publication-update-exchange-with-mappings-and-provenance.md), Section 2.1, p. 5, and Section 3.1, "Erratum", p. 8.
