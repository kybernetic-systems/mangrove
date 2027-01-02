---
description: Wobber and others on logic-based access control for replicas that don't all trust each other
aliases:
  - Cimbiosys access control
url: https://www.microsoft.com/en-us/research/wp-content/uploads/2010/04/main.pdf
authors:
  - Ted Wobber
  - Thomas L. Rodeheffer
  - Douglas B. Terry
year: 2010
---

# Policy-based Access Control for Weakly Consistent Replication

"Policy-based Access Control for Weakly Consistent Replication", by Ted Wobber, Thomas L. Rodeheffer and Douglas B. Terry of Microsoft Research, designs access control for replicas that are "not equally trusted", where updates spread peer to peer and copies of the policy can disagree for a while.[^p1] Policy is a set of signed claims in the SecPAL logic, stored as ordinary replicated items, and a replica accepts an update only if it can prove from the claims it holds that the update's signer may write the update's label.[^p7-external][^p7-enforce] It shows that checking updates against policies that differ can leave copies diverging for good, and fixes that with an order-independent logic and by having replicas re-check what they hold when a revocation arrives.[^p2][^p9] The copy was to appear in the Proceedings of EuroSys 2010.[^p1]

We read the authors' version from Microsoft Research's site, converted from its PDF, on 2027-01-02.

## The problem: permanent divergence

When replicas distrust each other, "there must be an access check at every hop".[^p2] A policy change and an update valid only under the old policy happen at once: one replica accepts the update and another rejects it, and when the first learns the new policy it keeps the update "since it was accepted under the old policy", so "the divergence will be permanent".[^p2]

## Policy as replicated data

- Claims live in policy items, which "are no different from other collection items", so "no explicit protocol for propagating policy is needed".[^p7-external]
- "Each replica (that writes claims) is given its own policy label that is then bound to its policy item", so simultaneous policy updates can't conflict.[^p7-external][^p9]
- "Read access controls do not apply to policy items, and therefore cannot prevent policy from propagating."[^p9]

## Claims: says and can say

- "Every access control decision is an attempt to deduce, by chaining together claims, that LA says that the desired action is permitted", where LA is the local authority every replica trusts.[^p6-claims]
- Authority is granted with "can" and delegated with "can say".[^p6-claims]
- The logic is monotone: "new statements, other than revocations, cannot cause previously true statements to become false", and "neither revocations nor delegation of revocation rights can be revoked". It has no negative rights, "since the order in which rights are granted or denied then becomes important".[^p6-claims]
- "Two replicas with identical sets of policy claims will make identical access control decisions regardless of the order in which they learned of these claims."[^p9]

## Scopes: labels

"every item bears an immutable label", and "Rights over a name in the hierarchy imply rights over its children".[^p5] An item's identifier includes a hash of its label, so relabelling an item makes a new item.[^p5] Delegation narrows by right and label: one replica gives another control of contacts "but not the (recursive) right to delegate ownership".[^p7-delegate]

## Accepting an update

A replica must prove that the update's author may write its label, where "R is the key that signed the update", using "the collection policy currently available at the authorizing replica".[^p7-enforce] So "a replica can forward an update authored elsewhere even if it lacks authorship privileges itself".[^p3]

## Defaults

A replica starts "initially believing that only LA can be trusted",[^p8-enforce] and a new replica gets its parent's policy items "as its bootstrap policy".[^p8-bootstrap]

## Revocation

- "it is more often appropriate to honor historical claims and disallow only new dependencies on revoked claims".[^p8-revocation]
- A revocation can be issued with respect to a version vector, and applies only to versions newer than it: "future updates to those items from replicas whose rights have been revoked will be refused".[^p8-revocation]
- Its effect "is purely local": each replica re-checks what it holds when it learns of the revocation.[^p8-revocation][^p9]
- The system doesn't track "tainted versions", such as "item versions based on revoked versions, but not authored by a revoked replica". These topics "are covered in detail in prior work", Mahajan and others' work on compromise recovery (EuroSys 2009).[^p8-revocation]
- For state-based replication, "invalidation is the only plausible option if revocation is supported at all, since there is no notion of history to help gain consensus about when an update might have been valid".[^p10]

## Why one root

The paper rejects several roots, since "replicas can engage in policy wars where multiple authorities issue policy statements that are logically inconsistent",[^p9-limits] and rejects SDSI-style local roots as "what might be thought of as intentional divergence, and it runs contrary to our goal of eventual consistency".[^p10]

Our reading: Mangrove's agreed model, in which each peer chooses whom to trust, is the divergence this paper rejects. Its design carries over within a group that agrees on one root.

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** labels as scopes, and acceptance by proof from the claims a replica holds.
- **Delegation:** "can say" chains narrowed by right and label, exchanged as replicated items.
- **Building on others' changes:** validity by the latest author alone, with taint not tracked.
- **Revoking trust:** revocation scoped by version vector, and re-checking held items.
- **Defaults:** trust only the root, and start from the parent's policy.
- **Assumptions:** one root, a monotone logic and a goal of convergence.

[^p1]: p. 1, the header and Section 1, "Introduction".

[^p2]: p. 2, Section 1, "Introduction", and Figure 2.

[^p3]: p. 3, Section 2.1, "Principals and rights".

[^p5]: p. 5, Section 3.1, "Labels as protected resources".

[^p6-claims]: p. 6, Section 3.2, "Policy claims".

[^p7-delegate]: p. 7, Section 3.4, "Delegating specific rights".

[^p7-external]: p. 7, Section 3.4.1, "External representation".

[^p7-enforce]: p. 7, Section 3.5, "Policy enforcement".

[^p8-enforce]: p. 8, Section 3.5, "Policy enforcement".

[^p8-bootstrap]: p. 8, Section 3.6.1, "Replica bootstrap".

[^p8-revocation]: p. 8, Section 3.6.2, "Revocation".

[^p9]: p. 9, Section 4, "Maintaining eventual consistency".

[^p9-limits]: p. 9, Section 5, "Design motivation and limitations".

[^p10]: p. 10, Section 5, "Design motivation and limitations".
