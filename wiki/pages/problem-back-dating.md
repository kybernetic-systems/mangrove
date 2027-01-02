---
description: A revoked author makes a new change claim to predate their revocation, and no clock can tell
aliases:
  - Backdating
  - Revocation evasion
  - Omitting known predecessors
---

# Back-dating

In a [hash-linked history](concept-hash-linked-history.md) each change names the changes it follows, and its author chooses them. Someone whose authority has been revoked can make a new change that names only changes from before the revocation, so it looks concurrent with the revocation. Hash links can't make it look earlier, because a change can only name changes that already exist.[^guardts-p9] No peer can tell such a change from one that was delayed in the network: correct peers can't tell it from an event that "just happened to be in transit for a very long time", so "entities can claim any causal predecessors with impunity".[^ecac-p10] Timestamps don't help, because they "may be forged to retroactively inject malicious updates".[^brocco-p1]

## Why it matters for Mangrove

Mangrove's copies have no trusted clock, and a patch names the patches it depends on: only those it can't be applied without, such as the patch that set a value it replaces.[^patch-theory] Whatever rule decides which patches a revoked person may still have made, back-dating lets them claim their new patches fall under it.

Our reading: the sources assume each change names everything its author had seen. A Mangrove patch that edits a row nobody else touched names nothing recent, so under dependencies alone nearly every patch looks concurrent with a given revocation, and back-dating is the normal case rather than an attack. A revocation can only reach concurrent patches usefully if patches also record what their author had seen, separately from what they depend on, or if the revocation names instead which of the revoked person's patches keep counting, so that nothing else of theirs counts whatever it claims.

Mangrove's answer: a revocation names what keeps counting, so a back-dated patch counts only if the revocation names it, as [Name what a revocation keeps](decision-name-what-a-revocation-keeps.md) decides.

## What a solution must do

- Keep a revoked person from making new changes count, whatever they claim to follow.
- Keep honest changes that really were delayed from being lost, or say how much of that the policy gives up.
- Work without a trusted clock.

## What's been tried

- **Reach concurrent events:** if a revocation reaches changes concurrent with it, back-dating gains nothing. GUARDTs says rejecting concurrent writes "eliminates the backdating loophole",[^guardts-p13] and ECAC's priority order puts authorization events first "in order to prevent revocation evasion".[^ecac-p11] Jacob, Stuber and Hartenstein state it as an invariant: "any backdated version of a discursively unauthorized event is also discursively unauthorized".[^jacob-p5]
- **Close the past:** ERA's "Epochs define a closed past [5] to prevent backdating", at the cost of trusting an arbiter.[^era-p5] Keyhive names consensus as the answer and rejects it as "fairly counter to the local-first ethos".[^keyhive] Bayou's primary commits writes in one order and checks rights again when it commits, so a back-dated write committed after a revocation is refused.[^bayou-ac] Our reading: so is a delayed honest one. Holochain plans "meta-data hardening", rejecting changes that would conflict, such as a fork, once gossip has settled, "something between 5 to 15 minutes".[^hc-harden]
- **Detect some of it:** ERA treats a second change by the same author that's concurrent with the author's own earlier one as detectable back-dating, and the rest as undetectable.[^era-p2][^era-p3] Holochain's authorities for an author's key compare each action with the author's earlier ones and detect a fork, "more than one action linked to the same previous action".[^hc-fork] Its documentation adds that "Action timestamps come from the author’s local clock and can be forged. This makes it challenging to implement validation for cases where a privilege may be revoked", and suggests "a signed proof from the administrator that the privilege is still active".[^hc-forge]
- **Bound keys by time:** TUF relies on expiry dates with a clock.[^tuf] Matrix caps a server key's validity at seven days, though its reason is that a long-lived key can't otherwise be revoked;[^matrix] our reading is that the cap also limits back-dating.
- **Ask for fresh evidence:** Rivest lets the party that accepts a signature demand recent certificates: if it "demands a certificate that is at most a day old, then a recently-fired Alice won't be able to provide one."[^rivest-fresh]
- **Let the grantor do the writing:** in Holochain a delegated call runs on the grantor's device, which checks the grant as it stands and signs the result as its own, so "everything that happens — reads and writes, signals, and even calls to other cells — happens from Alice’s perspective".[^hd-remote] Our reading: a revoked grant can't be back-dated this way, at the cost of the grantor being online for every delegated write.
- **Revoke the key and re-sign the past:** Mahajan and others concede that "a corrupt replica can manufacture updates that appear to be from the past in logical time". Their remedy revokes the key, has an archive re-sign the versions from before the compromise with a new one, and treats everything signed by the revoked key as suspect.[^mahajan-forge]
- **Charge more to join from far behind:** Albouy and others find back-dated updates, which would pay an older, lower proof-of-work difficulty, "indistinguishable from those issued by partitioned honest nodes", so "preventing backdated low-cost injections requires restricting honest nodes as well". The one direction they give is a cost for integrating a branch whose view is much smaller than the one it joins.[^albouy-back]

## Prior work searched

On 2027-01-02 we searched the web for "backdating attack causal history hash DAG revocation evasion without trusted clock", and followed citations from ECAC and ERA, as [the pull request for #70](https://github.com/kybernetic-systems/mangrove/pull/94) logs. We found no way to detect undetectable back-dating, which ERA argues is impossible from the history alone.[^era-p5-scenarios]

## Connections

- **Is part of** [Concurrent revocation](problem-concurrent-revocation.md): Our reading: back-dating is how a revoked author turns a later change into a concurrent one.

## Not yet read

- **Matrix's soft failure,** in the Server-Server API, which a review on 2027-01-02 named as accepting events that reference history from before a ban, because they can't be told from delayed ones, while keeping them from clients. It might show how heads fare against back-dating in practice. Set aside because the reading reached its limit.

- "Fluid Notarization: Verifiable Evolution of Concurrently Edited Structured Documents" (arXiv 2609.18886), whose abstract proposes recording identifiers of Melda's deltas on a blockchain as evidence of when contributions were published.[^fluid] Found by following citations of Brocco's work, and set aside when the reading stopped.
- Witness cosigning, in which a group of witnesses each cosign a log's new records so that none can be rewritten or back-dated unseen, as Syta and others' CoSi proposes (arXiv 1503.08768), and trusted timestamping and transparency logs (RFC 3161, RFC 6962). Found by a review on 2027-01-02 that asked whether each copy could choose its own witnesses, and set aside because the reading reached its limit.

[^ecac-p10]: [To the Best of Knowledge and Belief](publication-eventually-consistent-access-control.md), Section 5.2, "Partition, Equivocation, and Backdating", p. 10.

[^brocco-p1]: [Decoupling Trust in Byzantine CRDTs](publication-decoupling-trust-in-byzantine-crdts.md), Section 1, "Introduction", p. 1.

[^guardts-p13]: [GUARDTs](publication-guardts.md), Section 4.3.2, "Enforcing Write Access", p. 13.

[^jacob-p5]: [Towards System-Oriented Formal Verification of Local-First Access Control](publication-formal-verification-of-local-first-access-control.md), Section 3, "Authorization Safety", "Query Safety" and "Revocation Safety", p. 5.

[^era-p2]: [ERA](publication-era-duelling-admins.md), Section 2.2, "Backdating", p. 2.

[^era-p3]: [ERA](publication-era-duelling-admins.md), Section 2.2, "Backdating", p. 3.

[^era-p5]: [ERA](publication-era-duelling-admins.md), Section 4.1, "Epoch events", p. 5.

[^era-p5-scenarios]: [ERA](publication-era-duelling-admins.md), Section 3.2, the paragraph on the two scenarios, p. 5.

[^keyhive]: [Keyhive lab notebook](publication-keyhive-lab-notebook.md), entry 01, its opening paragraphs.

[^matrix]: [Matrix room version 12](publication-matrix-room-version-12.md), "Unchanged from v11", "Signing key validity period".

[^tuf]: [The Update Framework specification](publication-the-update-framework.md), §5.1, "Record fixed update start time", and §7.1, "Support for bogus clocks".

[^fluid]: [Fluid Notarization](https://arxiv.org/abs/2609.18886), abstract, read on 2027-01-02.

[^ecac-p11]: [To the Best of Knowledge and Belief](publication-eventually-consistent-access-control.md), Section 5.3, "ECAC Implementation Simplicity", p. 11.

[^guardts-p9]: [GUARDTs](publication-guardts.md), Section 4.2.1, after Definition 4.7, p. 9.

[^patch-theory]: [Patch theory](explanation-patch-theory.md), "Patches, dependencies and commuting" and "Applying it to tables".

[^bayou-ac]: [Managing Update Conflicts in Bayou](publication-managing-update-conflicts-in-bayou.md), Section 8, "Access Control", p. 180.

[^hc-harden]: [Holochain white paper](publication-holochain-white-paper.md), "Scaling", item 2, and "Shared-state Finality", pp. 13–14.

[^hc-fork]: [Holochain white paper](publication-holochain-white-paper.md), "The Distributed Ledger" and "Fault Tolerance", item 2, pp. 11–12.

[^hc-forge]: [Holochain developer documentation](publication-holochain-developer-docs.md), "Validation", "Guidelines for writing validation rules".

[^rivest-fresh]: [Can We Eliminate Certificate Revocation Lists?](publication-can-we-eliminate-certificate-revocation-lists.md), Section 4, "New certificates are the best evidence".

[^mahajan-forge]: [Effective and Efficient Compromise Recovery for Weakly Consistent Replication](publication-compromise-recovery-for-weakly-consistent-replication.md), Section 7, "Discussion", "Strengthening the threat model", p. 143.

[^hd-remote]: [Holochain developer documentation](publication-holochain-developer-docs.md), "Calls and Capabilities", "Remote call".

[^albouy-back]: [Bounding Byzantine Impact in Open CRDT Systems](publication-bounding-byzantine-impact-in-open-crdt-systems.md), Section 5, "Security Discussion", p. 7.
