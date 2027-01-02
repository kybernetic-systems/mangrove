---
description: Deciding whether a change made concurrently with the revocation of its author's authority counts
aliases:
  - Revocation racing a use
  - Concurrent revocation
  - Non-monotonic authorization
---

# Concurrent revocation

When someone's authority is revoked, some of their changes may be concurrent with the revocation: neither follows the other in the history. Peers that see the change first accept it, peers that see the revocation first don't, and every peer has to reach the same answer in the end. Dougal calls demotion "problematic in these systems because it is a non-monotonic operation",[^era-p1] and Jacob and Hartenstein name revocations "the cause of non-monotonicity of topological authorization decisions".[^ecac-p7] The sources read mostly agree that the revocation should win, and disagree on how far it reaches.

## Why it matters for Mangrove

Copies exchange patches with no server to order them, so a patch and a revocation of its author's trust can reach different copies in different orders. If the patch counted wherever it arrived first, the revoked person could keep changing data by sending patches that claim to be concurrent, which is [back-dating](problem-back-dating.md).

Mangrove's answer: a patch concurrent with a revocation stops counting unless the revocation names it, as [Name what a revocation keeps](decision-name-what-a-revocation-keeps.md) decides.

## What a solution must do

- Give every copy that applies the same policy the same answer, whatever order the two arrive in.
- Say what a copy does with a change it had already accepted when a concurrent revocation arrives.
- Keep changes made before the revocation valid, unless the policy says otherwise.

## What's been tried

- **The revocation wins:** GUARDTs rejects "writes that are concurrent with a revocation of their authorizing capability",[^guardts-p13] ECAC's authorization events "revoke an authorization in causally succeeding as well as causally concurrent events",[^ecac-p7] and Jacob, Stuber and Hartenstein's revocation "deauthorizes successor and concurrent events".[^jacob-p5] In Rault's thesis a concurrent policy operation "will prevail, unauthorizing the document operation".[^rault-p48] p2panda invalidates "any concurrent actions" of a removed manager.[^p2panda]
- **By power:** Matrix sorts power events by the sender's power before timestamps.[^matrix]
- **The policy the author saw:** ACGreGate applies a data change only after the policy changes its author saw,[^acg-p6] and rejects undoing changes later because their effects "can be perceived by a user of the data store before the rollback".[^acg-p17]
- **An arbiter:** ERA orders events by the epochs a trusted arbiter announces, before any other rule.[^era-p5] In Bayou a primary commits writes in one order and checks the writer's rights again when it commits, so a write committed after a revocation is refused.[^bayou-ac]
- **The policy version the author saw, then undo:** in Imine and others' editor each edit carries the number of the policy version it was checked under, and each site checks an edit against the policy changes made since. Edits stay tentative until the administrator validates them, so "every administrative operation is concurrent to all tentative operations".[^imine-version]
- **Witnesses:** Holochain lets an application require that a majority of witnesses sign an action, and "Whichever action the witnesses sign first would prevent the other action from being signed".[^hc-witness]

## Where the answers stop holding

- A revocation that reaches concurrent events makes concurrency matter, and concurrency isn't transitive: a revocation of a revocation can restore a use the first one took away.[^jacob-p5]
- A peer that already applied the change has to roll it back.[^ecac-p8]

## Prior work searched

On 2027-01-02 we searched the web for "decentralized access control policy revocation concurrent operations CRDT" (extended) and "mutual concurrent revocation two admins remove each other decentralized group management solution", and followed citations forwards from ECAC, ACGreGate and Kleppmann's BFT CRDTs, as [the pull request for #70](https://github.com/kybernetic-systems/mangrove/pull/94) logs. The sources agree on revocation winning for a shared rule. None treats copies whose policies differ. Renaux and others' Secure RDTs, once read, turned out to leave the question aside: their policy is static, and "How to deal with retractions of access is an open issue".[^srdt]

## Connections

- **Is part of** [Revoking trust](problem-revoking-trust.md): Our reading: changes concurrent with a revocation are one of the three kinds of change revoking trust has to decide about.

[^era-p1]: [ERA](publication-era-duelling-admins.md), Section 1, "Introduction", p. 1.

[^era-p5]: [ERA](publication-era-duelling-admins.md), Section 4.1, "Epoch events", p. 5.

[^ecac-p7]: [To the Best of Knowledge and Belief](publication-eventually-consistent-access-control.md), Section 4.2, "Eventually Consistent Authorization", p. 7.

[^ecac-p8]: [To the Best of Knowledge and Belief](publication-eventually-consistent-access-control.md), Section 4.2, App State Confluence, p. 8.

[^guardts-p13]: [GUARDTs](publication-guardts.md), Section 4.3.2, "Enforcing Write Access", p. 13.

[^jacob-p5]: [Towards System-Oriented Formal Verification of Local-First Access Control](publication-formal-verification-of-local-first-access-control.md), Section 3, the discussion of the security invariants, p. 5.

[^rault-p48]: [Access control mechanisms for collaborative systems without central authority](publication-access-control-without-central-authority.md), Section 3.5, p. 48.

[^p2panda]: [p2panda-auth](publication-p2panda-auth.md), "Design", "Concurrency Resolution for Conflicting Operations".

[^matrix]: [Matrix room version 12](publication-matrix-room-version-12.md), "State resolution", "Definitions".

[^acg-p6]: [ACGreGate](publication-acgregate.md), Section 3.1, p. 6.

[^acg-p17]: [ACGreGate](publication-acgregate.md), Section 6, "Related Work", p. 17.

[^bayou-ac]: [Managing Update Conflicts in Bayou](publication-managing-update-conflicts-in-bayou.md), Section 8, "Access Control", p. 180.

[^imine-version]: [A Flexible Access Control Model for Distributed Collaborative Editors](publication-flexible-access-control-for-collaborative-editors.md), Section 4.2, second and third scenarios, pp. 96–97.

[^hc-witness]: [Holochain white paper](publication-holochain-white-paper.md), "Fault Tolerance", item 3, and "Multi-agent reality binding (Countersigning)", p. 12.

[^srdt]: [Secure RDTs](publication-secure-rdts.md), Section 3.4, p. 227:9, and Section 7.5.4, p. 227:23.
