---
description: "Brocco's Byzantine-resilient CRDT: keep every update, derive state by each copy's trust policy"
aliases:
  - Melda
  - Deterministic state reconstruction
url: https://arxiv.org/abs/2606.18966
authors:
  - Amos Brocco
year: 2026
---

# A Composable CRDT Layer for Byzantine-Resilient Deterministic Reconstruction

"A Composable CRDT Layer for Byzantine-Resilient Deterministic Reconstruction", by Amos Brocco, argues that a CRDT can keep converging under Byzantine behaviour without singling out malicious updates: adversarial updates "are either structurally rejected or treated as inputs to the reconstruction process", so every replica stores every update that passes structural validation, and derives its state by one deterministic procedure that counts only some of them.[^p1-abstract][^p5-validation] Updates that "do not depend on hidden or replica-specific state" and merge deterministically can't be made to diverge.[^p1-intro] It builds this into Melda, the author's delta-state CRDT for JSON documents, and a security layer, melda-sec, whose signatures and authorization policies are extra conditions on validity. Its convergence result covers only replicas that hold the same updates and the same trust configuration, and others get "different views over the same underlying set of updates".[^p6-security] It's an arXiv preprint with proof sketches.[^p7-lemma41]

We read version 3 from arXiv, converted from its PDF, on 2027-01-02. Page numbers are the printed ones.

## Interpretation instead of agreement

- Convergence "does not require replicas to agree on the validity of updates, but only on how a shared set of updates is interpreted."[^p2-intro]
- All updates, "including malformed or adversarial ones", are propagated and stored, and state is "a deterministic projection over the accumulated set of updates".[^p3-related]

Our reading: replicas with the same configuration still agree on validity, since Lemma 4.1 says replicas "with the same configuration" make the same decisions. They get the agreement from sharing a configuration, not from a protocol.[^p7-lemma41]

## Related work it sets itself against

- Renaux and others' Secure RDTs (OOPSLA 2023) enforce role-based access control over replicated JSON, and rely "on a trusted central leader that defines and enforces a global security policy".[^p3-related]

## How updates are structured

- Each delta block names earlier blocks, its anchors, as its causal dependencies, and is identified by "the cryptographic hash of its serialized content".[^p5-delta]
- "A delta block is applied if and only if all its anchors have been applied and the required data is available. Otherwise, it is temporarily kept in a pending state until the missing dependencies are satisfied."[^p5-validation]
- "Revisions that are not connected to any valid dependency chain rooted in the initial state are ignored".[^p4-reconstruction]

## Trust as part of validity

- Signatures are checked against "a set of trusted public keys maintained in a keystore", and a policy engine decides "which identities are allowed to modify specific objects".[^p6-security]
- "all data—including invalid or unauthorized updates—is still persisted and propagated through the system", and the layer doesn't introduce consensus or "enforce a globally shared authorization policy."[^p6-security]
- Convergence needs "identical sets of trusted public keys and identical policy rules".[^p8-lemma45] "Replicas with identical configurations will converge to the same state, while replicas with different configurations may derive different subsets of accepted updates."[^p8-discussion]
- The results "do not guarantee that all correct replicas will necessarily observe the same set of updates", which is left to the dissemination layer.[^p8-full-bft]

## Updates that depend on untrusted ones

The paper doesn't discuss this case directly, though its proof sketch makes a block applicable only if it satisfies the validity predicate and "all its anchors have already been applied",[^p7-lemma42] and its future work names preserving accepted updates "without breaking causal dependencies".[^p9-future] Our reading: since a block applies only when its anchors have, a block by a trusted author that names an untrusted block as an anchor never applies either, so what's built on untrusted changes is excluded with them, and nothing lets an endorsement make the untrusted block acceptable.[^p5-validation][^p4-reconstruction]

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** each copy's trusted keys and rules on which identities may change which objects, as extra conditions on validity.
- **Building on others' changes:** changes built on untrusted ones left out with them.
- **Assumptions:** convergence only among copies with identical configurations and the same changes.

[^p1-abstract]: Abstract, p. 1.

[^p2-intro]: Section 1, "Introduction", p. 2.

[^p3-related]: Section 2, "Related Work", p. 3.

[^p4-reconstruction]: Section 3.5, "State reconstruction", p. 4.

[^p5-delta]: Section 3.7, "Delta propagation, adapters, and validation", p. 5.

[^p5-validation]: Section 3.7, "Validation" and "Applicability", p. 5.

[^p6-security]: Section 3.8, "Security extension: signing, authorization, and encryption", p. 6.

[^p7-lemma41]: Section 4.3, "Deterministic validation", Lemma 4.1 and its sketch, p. 7.

[^p8-lemma45]: Section 4.7, "Consistency of trust configuration", Lemma 4.5, p. 8.

[^p8-discussion]: Section 4.9, "Discussion", p. 8.

[^p8-full-bft]: Section 4.10, "Toward Full Byzantine Fault Tolerance", p. 8.

[^p7-lemma42]: Section 4.4, Lemma 4.2 and its sketch, p. 7.

[^p9-future]: Section 5, "Conclusion", p. 9.

[^p1-intro]: Section 1, "Introduction", p. 1.
