---
description: How each copy chooses whose patches to accept, with no copy in charge
aliases:
  - Trust
  - Authorization
  - Access control
  - Web of trust
---

# How Mangrove decides whom to trust

No copy of a system is in charge. Every copy is equal technically, each person chooses whom they trust, and their policy decides which patches their copy accepts. Where one copy does become the one that counts, as a team leader's or an organization's, that's because people agree it should, not because the technology makes it so.[^agreed]

## Why there's no canonical copy

Mangrove authenticates people with key pairs.[^issue] One way to authorize them would be a canonical copy that approves every patch before it spreads to the other peers. That forces a client-server model onto a peer-to-peer network. With two people, Alice and Bob, it works if Alice holds the canonical copy. Add Charlie, and Alice becomes a hub: Bob and Charlie can't work together without her.[^issue] Mangrove's devices are equal, and people work together over a peer-to-peer network that covers client-server as a special case,[^mangrove] so a hub at the centre would undo that.

So trust is distributed, as it is in a group of people in real life.[^issue]

## Each copy chooses

Each peer chooses whom it trusts, and its policy decides which patches it accepts. For example, Alice trusts Bob and distrusts Charlie, Bob trusts Alice and Charlie, and Charlie trusts Alice and Bob:[^agreed]

- If Charlie broadcasts a patch, Bob accepts it, but Alice doesn't.
- If Bob builds on Charlie's patch, Alice may reject Bob's patch too, because she distrusts Charlie. Or she may accept Charlie's patch along with it, because she trusts Bob.

Both are valid policies.[^agreed] So copies can hold different patches, as they already can when each person decides which patches their copy includes.[^history] [Let each copy choose whom it trusts](decision-let-each-copy-choose-whom-it-trusts.md) records the choice.

## How a policy works

- **A policy is a signed patch.** Its rules give scopes over tables, rows and columns, named by their identifiers, to keys or roles. A copy's root is its own policy, which can follow a leader's published policy and add exceptions of its own that apply last.[^d-policy]
- **Authority flows down a tree of grants.** Each grant names the grant it relies on, and a revocation counts only from at or above the withdrawn grant's parent, so two people can't take each other down by revoking back.[^d-tree]
- **A revocation names what keeps counting** under the grant it withdraws, with a default that depends on why it was made: someone who moved on keeps what the issuer had accepted, someone distrusted keeps their patches but not their grants, and a stolen key keeps only what the issuer knows to be good. It needs no clock and no record of what each author had seen, which a thief could forge.[^d-keeps]
- **A copy recomputes what it accepts** from the patches it stores and its policy, whatever order they arrived in, and logs what changed and why. Trust accepts or refuses patches; conflicts still go to people.[^d-compute] A copy that follows two leaders who refuse each other loses both leaders' patches, unless its own rules keep them.[^d-policy]
- **A patch counts through its author's grants,** and by default only if what it depends on counts. Depending on a patch doesn't vouch for it: a copy accepts more only by a policy that accepts what a trusted author builds on, or by an endorsement that names the patch.[^d-count]
- **An approval is bound to the rows it reviewed,** and lapses when a patch touching those rows comes between. An approval records a review in its context, and an endorsement says "accept this within my scope"; only endorsements count towards thresholds.[^d-approve][^d-count]

## Authority comes from people

An organization's norms can make one copy canonical. A team leader with authority, or with access to resources others lack, gives team members a reason to get their patches into the leader's copy, so they follow the leader's trust rules.[^agreed] Taxes give a currency value by creating demand for it, and open source works the same way: anyone can fork a project, but to get a patch accepted, you follow the project's contribution guidelines.[^agreed]

## One rule for all is a special case

Many peer-to-peer systems give every peer one rule, replicated with the data.[^d-choose] None of them can stop a person's copy from applying a rule of its own. They promise convergence only among the copies that follow the rule: Kleppmann's Byzantine fault tolerant CRDTs need "that all correct nodes agree on whether a given update is valid or not",[^kleppmann] and in Holochain a chain that starts from other rules belongs to "a different network playing by a different set of rules".[^holochain] A copy that applies another rule counts as faulty, or as outside the group.

Our reading: the copies those systems call correct correspond to Mangrove copies that follow one leader's policy with no exceptions of their own. Copies with the same policy and the same patches accept the same patches,[^d-compute] so such a team gets what a one-rule system gives its correct copies. The difference is that following is a choice. A member who adds an exception drops out of the team's agreement, where a one-rule system would call their copy faulty, so a copy has to be able to show why it differs from another.[^d-choose]

## Trust is scoped

Trust is scoped to what's being changed. Alice might trust Charlie to change some things and not others.[^agreed] Which scopes there are, such as tables, rows or columns, is researched in [#64](https://github.com/kybernetic-systems/mangrove/issues/64).

## Read access

Someone who isn't allowed to read some information never receives it, so peers can hold different information. Once a peer has some information, nothing stops it from sharing it with others, which is a limit of every information system.[^agreed] Keeping the information secure is its owner's responsibility.[^owners] How a peer receives only what it may read is researched in [#92](https://github.com/kybernetic-systems/mangrove/issues/92), and how data a peer can't read is validated and written in [#93](https://github.com/kybernetic-systems/mangrove/issues/93).

## Still open

- What policy a new copy starts with. [Trust in peer-to-peer systems](reference-trust-in-peer-to-peer-systems.md) suggests a new copy trusts only its own key and joins a team by following its leader's policy through an invitation, but no decision records it yet.
- Whether the guarantees that one-rule designs prove, such as those of Byzantine fault tolerant CRDTs and Byzantine eventual consistency, carry over to a team whose copies follow one policy with no exceptions. A proof, or the model of the policy layer that [Trust in peer-to-peer systems](reference-trust-in-peer-to-peer-systems.md) asks for, would settle it.
- The questions the decisions above leave, such as which reason a revocation defaults to, whether followed policies need freshness, and what a patch that only overrides refused ones counts for: [Trust in peer-to-peer systems](reference-trust-in-peer-to-peer-systems.md) lists them, with how other systems answer.
- Which policy integrates a trusted person's patches, by hand or automatically, and its default: [#65](https://github.com/kybernetic-systems/mangrove/issues/65).
- How identities are created, rotated and revoked: [#66](https://github.com/kybernetic-systems/mangrove/issues/66).

## See also

- [Local trust policy](concept-local-trust-policy.md)
- [Convergence under different trust policies](problem-convergence-under-different-trust-policies.md)
- [Changes built on distrusted changes](problem-changes-built-on-distrusted-changes.md)
- [Revoking trust](problem-revoking-trust.md)

[^agreed]: [#70](https://github.com/kybernetic-systems/mangrove/issues/70), "What was agreed".

[^issue]: [#70](https://github.com/kybernetic-systems/mangrove/issues/70), "Context".

[^mangrove]: [What Mangrove is](explanation-mangrove.md)

[^history]: [How Mangrove keeps history](explanation-history-and-conflicts.md)

[^owners]: [Make owners responsible for their information's security](decision-owners-secure-their-information.md)

[^d-policy]: [Keep each copy's trust policy as a signed patch](decision-keep-trust-policies-as-signed-patches.md)

[^d-tree]: [Order authority by a tree of grants](decision-order-authority-by-a-tree-of-grants.md)

[^d-compute]: [Compute the accepted set from stored patches](decision-compute-the-accepted-set-from-stored-patches.md)

[^d-count]: [Count a patch through its author's grants](decision-count-patches-through-grants.md)

[^d-approve]: [Bind approvals to the rows they reviewed](decision-bind-approvals-to-the-rows-they-reviewed.md)

[^d-keeps]: [Name what a revocation keeps](decision-name-what-a-revocation-keeps.md)

[^d-choose]: [Let each copy choose whom it trusts](decision-let-each-copy-choose-whom-it-trusts.md)

[^kleppmann]: [Making CRDTs Byzantine Fault Tolerant](publication-making-crdts-byzantine-fault-tolerant.md), Section 3.4, "Checking validity of updates", p. 5.

[^holochain]: [Holochain white paper](publication-holochain-white-paper.md), "Source Chain: Formal State Model", p. 19.
