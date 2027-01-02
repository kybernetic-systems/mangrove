---
description: Trusting or refusing a particular change apart from its author, with lists of changes
aliases:
  - Content-level trust
  - Allow-list and deny-list of updates
  - Whitelisting and blacklisting deltas
  - Per-update trust
---

# Content trust

A peer can trust or refuse a particular change, named by its hash, apart from whether it trusts the change's author. A deny-list refuses one bad change without revoking its author, and an allow-list keeps a change that was accepted before its author became untrusted. Brocco argues that "trust decisions cannot be expressed solely at the level of identities or global policies, but must instead operate at the granularity of individual updates".[^brocco-p5d]

## Where it's used

- **Brocco's melda-sec:** each replica checks an update against a deny-list, then an allow-list, then its trusted keys.[^brocco-fig] The allow-list keeps "previously accepted delta blocks, even if their origin subsequently becomes untrusted", and the deny-list excludes updates "without affecting unrelated portions of the causal history".[^brocco-p5]
- **Brocco's dual-CRDT design:** blacklisted deltas "are always excluded, even if they would otherwise satisfy the active trust configuration", so trust in a participant "can be distinguished from trust in the content produced by that participant".[^dual]

- **ORCHESTRA:** a peer's deletions of data it imported go into a table of local rejections, and every mapping into the peer leaves those tuples out. Our reading: it's a deny-list of data rather than of changes.[^orchestra]

## What it assumes

- **Changes named by content,** such as a hash, so a list can name one change exactly.[^composable-delta]
- **Someone to maintain the lists.** Brocco says they "can be derived from application-level validation and control logic".[^brocco-p5]

## Where it stops holding

- **Changes built on refused ones.** Our reading: Brocco's anchor rule still keeps a block from applying when a block it names is refused, so a deny-list takes dependants with it, and allow-listing a dependant doesn't help while a block it names is refused.[^composable]
- **Lists grow with history.** Our reading: every change kept after its author's revocation needs an entry, unless the lists can name ranges of history.

## Not yet read

- **Fossil's shunning,** a repository's own list of artifact hashes to refuse, meant for wiki spam, which a review on 2027-01-02 named as a content-trust precedent in version control. Set aside because the reading reached its limit.

## Connections

- **Addresses** [Revoking trust](problem-revoking-trust.md): Brocco uses the allow-list to keep a compromised peer's earlier accepted updates after revoking its key.[^brocco-p5]
- **Has been combined with** [Local trust policy](concept-local-trust-policy.md): melda-sec checks the lists before each replica's own trusted keys.[^brocco-fig][^brocco-p4]

[^brocco-fig]: [Decoupling Trust in Byzantine CRDTs](publication-decoupling-trust-in-byzantine-crdts.md), Figure 2's caption, p. 4, and Section 5, p. 5.

[^brocco-p5]: [Decoupling Trust in Byzantine CRDTs](publication-decoupling-trust-in-byzantine-crdts.md), Section 5, "Trust evolution and post-compromise handling", p. 5.

[^brocco-p5d]: [Decoupling Trust in Byzantine CRDTs](publication-decoupling-trust-in-byzantine-crdts.md), Section 5.1, "Discussion", p. 5.

[^dual]: [A Dual-CRDT Architecture for Decentralized Trust Governance and Evolution](publication-dual-crdt-trust-governance.md), Section 4.4, "Content-Level Trust", p. 6.

[^composable]: [A Composable CRDT Layer for Byzantine-Resilient Deterministic Reconstruction](publication-composable-crdt-layer-for-byzantine-resilience.md), Section 3.7, "Validation" and "Applicability", p. 5.

[^composable-delta]: [A Composable CRDT Layer for Byzantine-Resilient Deterministic Reconstruction](publication-composable-crdt-layer-for-byzantine-resilience.md), Section 3.7, "Delta propagation, adapters, and validation", p. 5.

[^brocco-p4]: [Decoupling Trust in Byzantine CRDTs](publication-decoupling-trust-in-byzantine-crdts.md), Section 4.1, "Security extension: melda-sec", p. 4.

[^orchestra]: [The ORCHESTRA Collaborative Data Sharing System](publication-orchestra-collaborative-data-sharing.md), Section 4.1, "From Data to Update Exchange", p. 29.
