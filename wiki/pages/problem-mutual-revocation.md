---
description: Two people with equal authority revoke each other at once, and every copy must settle it alike
aliases:
  - Duelling admins
  - Dueling admins
  - Revocation cycle
  - Mutual removal
---

# Mutual revocation

Two people with the same authority revoke each other concurrently. If each revocation wins over what's concurrent with it, each cancels the other, and there's no revocation left that nobody challenges. Dougal calls this "a revocation cycle which must be automatically resolved by the CRDT merge function",[^era-p1] and Rault's thesis finds that "a cycle prevents finding an operation" that no other challenges.[^rault-p46] It's the case of [concurrent revocation](problem-concurrent-revocation.md) where the change racing the revocation is itself a revocation.

## Why it matters for Mangrove

Where a team shares one policy with several people allowed to change it, two of them can remove each other while offline. The copies must end with the same team, or the team splits without anyone choosing to. Our reading: without a trusted order, a revocation made after seeing the other can't be told from one made concurrently, since the one revoked can claim not to have seen it. It also arises without a team too, wherever a copy applies rules from two people who can each revoke the other: a copy that follows two people's policies, a cycle of linked rules, or one person's devices, when a thief with one device revokes the others.

Mangrove's answer among grants in one tree: a grant can be revoked only from at or above its parent, as [Order authority by a tree of grants](decision-order-authority-by-a-tree-of-grants.md) decides. The case remains across followed policies and among one person's devices.

## What a solution must do

- Give one outcome on every copy that applies the same rule, such as every copy that follows one team's policy, within its scope.
- Give an outcome the revoked people can't steer by back-dating.
- Keep equal authority equal, if the policy says it is. Our reading: forbidding equals from removing each other keeps them equal in what neither can do, and gives up their power to remove each other.

## What's been tried

- **Apply both:** p2panda applies both removals, and invalidates any other concurrent actions by the two.[^p2panda]
- **Rank people:** Rault's thesis proposes to "define a total order on administrators".[^rault-p47] ERA rejects ranking, since "there is always one user who is guaranteed to win any conflicts, even if the roles indicate shared authority".[^era-p4]
- **Forbid it:** in ECAC subjects act only on lower levels, "which avoids revocation cycles".[^ecac-p12] Matrix forbids changing an entry "greater than or equal to the sender's current power level".[^mx-r10] GUARDTs lets a delegation be revoked only by those whose delegations its chain passes through,[^guardts-rev] and in Keyhive "Dan's access runs through Alice, so Alice can cut it".[^keyhive-07] Jacob and others verified a variant that allows revoking only rights given at creation, "avoiding mutual authorization revocations among equally-privileged entities".[^jacob-p6] Matrix's room creators "have infinitely high power level", so co-founders can be made impossible to remove.[^mx-creators] Our reading: revocation through the chain of grants removes the case among grants beside each other in one tree, but not among one person's devices or across followed policies. ERA's objection to forbidding it is that "the user who first gained that role can backdate".[^era-p4] Our reading: that needs standing that depends on when a role was gained, and in a tree of grants named by hashes standing depends only on where a grant sits; ERA's objections to seniority, retaliation by the one demoted and self-demotion, are answered only if a revocation signed under a withdrawn grant counts just when the withdrawing revocation names it.[^era-p4]
- **Rank events:** Matrix breaks ties by timestamp and event ID, which ERA finds gameable by "making superficial modifications to the event data".[^era-event]
- **An arbiter:** ERA's finality arbiter fixes the order with signed epochs, and the participants trust "the finality arbiter that the group creator has selected".[^era-trust]
- **Witnesses:** Holochain asks "With no global time clock to trust, whose change wins?" when Carol and David each remove the other from a group of administrators, and answers with a majority of witnesses: "Whichever action the witnesses sign first would prevent the other action from being signed".[^hc-witness] With elected witnesses, "any partition which contains a minority will not be able to process registrations".[^hc-minority]
- **One administrator:** Imine and others give their editor a single administrator "in order to avoid the occurrence and the resolution of conflict changes".[^imine-one]
- **Show the fork:** Nathaniel Smith's proposal for Monotone's policy branch requires that neither of two equal admins can "unilaterally kick out the other one, without recourse". When each revokes the other, both policies become candidates and Monotone stops until users choose a trust seed, after which "either Mallory or Alice is fully gone".[^mtn-rfc] He shows that iterating the policy to a fixed point instead lets the one who commits last win.[^mtn-rfc]
- **Neither counts:** under the well-founded semantics that Czenko and others give trust policies with exceptions, two roles that each exclude the other leave the contested member "not a member of either".[^rtneg] Our reading: two equals who revoke each other both lose the contested authority, on every copy that holds the same statements. The undefined status spreads to whatever depends on it, such as every grant either side made, and Cramer and Casini likewise stipulate "that undecided is treated as false".[^rtneg-spread][^cc-undecided]
- **Left open:** Jacob, Stuber and Hartenstein say that delegation requires "handling or prevention of mutual, concurrent revocations".[^jacob-p7] Keyhive's notebook asked in 2024 what should happen when a document's only two admins revoke each other,[^keyhive] and its 2026 entry on revocation lets only those upstream revoke.[^keyhive-07]

## Prior work searched

On 2027-01-02 we searched the web for "mutual concurrent revocation two admins remove each other decentralized group management solution" and read the sources it and the citations turned up, as [the pull request for #70](https://github.com/kybernetic-systems/mangrove/pull/94) logs. ERA argues that no rule computed from the history alone can be fair here.[^era-p5]

## Not yet read

- **Keyhive Group Membership Design**, the design document in Keyhive's repository that ERA cites when it says it will explain how Keyhive resolves duelling admins.[^era-p1] The lab notebook leaves the question open, but the design document may answer it.

## Connections

- **Is a special case of** [Concurrent revocation](problem-concurrent-revocation.md): Our reading: the use that races the revocation is itself a revocation.

[^era-p1]: [ERA](publication-era-duelling-admins.md), Section 1, "Introduction", p. 1.

[^era-p4]: [ERA](publication-era-duelling-admins.md), Section 3.2, "Design Considerations", p. 4.

[^era-event]: [ERA](publication-era-duelling-admins.md), Section 3.2, "Event-based arbitration", p. 4.

[^era-p5]: [ERA](publication-era-duelling-admins.md), Section 3.2, the paragraph on the two scenarios, p. 5.

[^era-trust]: [ERA](publication-era-duelling-admins.md), Section 5.1, "Arbiter Trust", p. 6.

[^rault-p46]: [Access control mechanisms for collaborative systems without central authority](publication-access-control-without-central-authority.md), Section 3.4.5, p. 46.

[^rault-p47]: [Access control mechanisms for collaborative systems without central authority](publication-access-control-without-central-authority.md), Section 3.4.5, p. 47.

[^p2panda]: [p2panda-auth](publication-p2panda-auth.md), "Design", "Concurrency Resolution for Conflicting Operations".

[^ecac-p12]: [To the Best of Knowledge and Belief](publication-eventually-consistent-access-control.md), Section 5.3, "ECAC Implementation Simplicity", p. 12.

[^jacob-p7]: [Towards System-Oriented Formal Verification of Local-First Access Control](publication-formal-verification-of-local-first-access-control.md), Section 5, "Next Steps: Increasing Expressiveness", p. 7.

[^keyhive]: [Keyhive lab notebook](publication-keyhive-lab-notebook.md), entry 01, its opening paragraphs.

[^mtn-rfc]: [Monotone's versioned policy RFC](publication-monotone-versioned-policy-rfc.md), msg00140, "The problem" and "Another try".

[^rtneg]: [Nonmonotonic Trust Management for P2P Applications](publication-nonmonotonic-trust-management.md), Section 4.1, Example 4.4, p. 8.

[^mx-r10]: [Matrix room version 12](publication-matrix-room-version-12.md), "Authorisation rules", rule 10, on power levels.

[^guardts-rev]: [GUARDTs: Decentralized Access Control for Replicated Data Types](publication-guardts.md), Section 4.2.3, "Cascading Revocations", p. 11.

[^keyhive-07]: [Keyhive lab notebook](publication-keyhive-lab-notebook.md), entry 07, "Revocation".

[^jacob-p6]: [Towards System-Oriented Formal Verification of Local-First Access Control](publication-formal-verification-of-local-first-access-control.md), Section 4.2, "Authorization Algorithm Verification Case Study", p. 6, and Section 5, "Result Discussion", p. 7.

[^mx-creators]: [Matrix room version 12](publication-matrix-room-version-12.md), "Client considerations", "Event format".

[^cc-undecided]: [Postulates for Revocation Schemes](publication-postulates-for-revocation-schemes.md), Section 4, "The basic framework Dom", pp. 13–14.

[^rtneg-spread]: [Nonmonotonic Trust Management for P2P Applications](publication-nonmonotonic-trust-management.md), Section 4, "Semantics", and Example 4.1, p. 7.

[^hc-witness]: [Holochain white paper](publication-holochain-white-paper.md), "Fault Tolerance", item 3, and "Multi-agent reality binding (Countersigning)", p. 12.

[^hc-minority]: [Holochain white paper](publication-holochain-white-paper.md), "Scaling Coherence across Consenting Agents", p. 7.

[^imine-one]: [A Flexible Access Control Model for Distributed Collaborative Editors](publication-flexible-access-control-for-collaborative-editors.md), Section 1, "Introduction", "Contributions", p. 90.
