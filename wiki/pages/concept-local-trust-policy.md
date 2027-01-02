---
description: Each verifier roots trust in a policy of its own, so different peers may accept different changes
aliases:
  - Local root of trust
  - Subjective trust
  - Verifier's policy
  - Per-peer policy
  - Local ACL
---

# Local trust policy

With a local trust policy, each verifier decides for itself whom to trust, from a policy it holds and nobody else needs to share. Signed statements from others, such as certificates, endorsements or delegations, count only as far as the verifier's own policy lets them. PolicyMaker states the principle: "Each party in the network can decide in each circumstance whether to accept the credentials presented by a second party".[^pm] Two verifiers who hold the same statements can reach different answers, and that's intended.

## Where it's used

- **Certificate theory:** SPKI's power starts at an ACL the resource's owner holds locally, with no issuer, because "the ACL is the source of that power".[^spki] PolicyMaker's policies "are not signed; instead, because they originate locally, they are unconditionally accepted locally".[^pm-lang] In RT, "Only A has the authority to define the members of the role A.R".[^rt]
- **Keys:** OpenPGP "places final authority for validity upon the receiver of a signature",[^openpgp] and in GnuPG "When creating a new key the ownertrust of the new key is set to ultimate". Our reading: trust in others is computed from the user's own keys.[^gnupg]
- **Version control:** Monotone's trust hooks let each user decide "which signers will be trusted to make which kinds of assertions using certs", so each sees "a different filtered view of valid revisions" of the same database.[^monotone]
- **Shared databases:** each ORCHESTRA peer filters the updates others publish by trust policies of its own, over their "data and provenance".[^orchestra]
- **Feeds:** Scuttlebutt clients "may want to use the follow graph to decide which feeds to display to the user and which to replicate".[^ssb]
- **Replicated data:** Brocco's melda-sec checks signatures against "a set of trusted public keys maintained in a keystore" on each replica, and doesn't introduce consensus or "enforce a globally shared authorization policy".[^composable]

## What it assumes

- **A verifier that holds its policy,** such as the owner of a resource, a user's key ring, or a replica's keystore.
- **Nothing that needs every peer to agree.** Where peers replicate shared state, different policies give different states, which Wobber and others reject as "what might be thought of as intentional divergence".[^wobber]

## Where it stops holding

- **Shared state.** Copies with different policies don't converge on one state, which ORCHESTRA accepts as peers that "diverge based on local updates or different trust priorities";[^orchestra-div] Brocco's result covers only copies "with identical configurations".[^composable-p8] What copies can still agree on is the problem of [convergence under different trust policies](problem-convergence-under-different-trust-policies.md).

## Not yet read

- **Freenet's Web of Trust,** in which each identity publishes a trust list with negative values, and each of a user's identities computes scores from itself as root, which a review on 2027-01-02 named as a deployed design where each copy roots trust in itself and follows others' refusals. Set aside because the reading reached its limit.

## Connections

- **Is an alternative to** [Policy as replicated data](concept-policy-as-replicated-data.md): Wobber and others reject local roots as "intentional divergence" and keep one root whose policy is replicated as data.[^wobber-p10]

[^pm]: [Decentralized Trust Management](publication-decentralized-trust-management.md), Section 1, "Introduction", the principles of local control and of separating mechanism from policy, p. 165.

[^pm-lang]: [Decentralized Trust Management](publication-decentralized-trust-management.md), Section 2.2, "The PolicyMaker Language", p. 169.

[^spki]: [SPKI Certificate Theory](publication-spki-certificate-theory.md), Section 1.1, "Glossary", the entries for ACL, CERTIFICATE and THRESHOLD SUBJECT.

[^rt]: [Design of a Role-based Trust-management Framework](publication-role-based-trust-management.md), Section 2.2, "Localized authority for roles", p. 3.

[^openpgp]: [OpenPGP Message Format](publication-openpgp-message-format.md), Section 5.2.1, "Signature Types".

[^gnupg]: [GnuPG's options on trust](publication-gnupg-trust-options.md), §4.2.6, "Doing things one usually doesn't want to do", `--no-auto-trust-new-key`.

[^ssb]: [Scuttlebutt Protocol Guide](publication-scuttlebutt-protocol-guide.md), "Following", "Follow graph".

[^composable]: [A Composable CRDT Layer for Byzantine-Resilient Deterministic Reconstruction](publication-composable-crdt-layer-for-byzantine-resilience.md), Section 3.8, "Security extension: signing, authorization, and encryption", p. 6.

[^composable-p8]: [A Composable CRDT Layer for Byzantine-Resilient Deterministic Reconstruction](publication-composable-crdt-layer-for-byzantine-resilience.md), Section 4.9, "Discussion", p. 8.

[^wobber]: [Policy-based Access Control for Weakly Consistent Replication](publication-policy-based-access-control-for-weakly-consistent-replication.md), Section 5, "Design motivation and limitations", p. 10.

[^wobber-p10]: [Policy-based Access Control for Weakly Consistent Replication](publication-policy-based-access-control-for-weakly-consistent-replication.md), p. 10, Section 5, "Design motivation and limitations".

[^monotone]: [Monotone manual](publication-monotone-manual.md), Section 6.1.6, "Trust Evaluation Hooks".

[^orchestra]: [The ORCHESTRA Collaborative Data Sharing System](publication-orchestra-collaborative-data-sharing.md), Section 4.3, "Trust policies and provenance", p. 30.

[^orchestra-div]: [The ORCHESTRA Collaborative Data Sharing System](publication-orchestra-collaborative-data-sharing.md), Section 7, "Related work", p. 31.
