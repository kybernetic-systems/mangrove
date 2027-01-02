---
description: Trusting whoever another principal trusts for a purpose, without naming them in advance
aliases:
  - Linked roles
  - Attribute-based delegation
  - Transitive trust
  - Trust signatures
  - Introducers
  - Linked local names
---

# Linked trust

A principal can trust whoever another principal trusts for some purpose, without knowing in advance who they are. Alice accepts as a writer whoever Bob accepts as a writer, and Bob's later choices change whom Alice accepts. RT calls this a linked role: with `A.R ← A.R1.R2`, "A is delegating its authority over R2 to anyone who A believes to have the attribute R1".[^rt-p7] It's how a team member can follow a leader's trust rules without copying them.

## Where it's used

- **RT:** linked roles delegate "to strangers whose trustworthiness is determined based on their own certified attributes", and what they grant depends on credentials "issued later".[^rt-p2][^rt-p4] "The SDSI part of SPKI/SDSI is equivalent to RT0 minus type-4 credentials (intersection)."[^rt-p15]
- **OpenPGP and GnuPG:** "a level n trust signature asserts that a key is trusted to issue level n-1 trust signatures",[^openpgp] and GnuPG follows introducers to a "Maximum depth of a certification chain (default is 5)".[^gnupg]
- **Keyhive:** authority passes through groups, so the Edit that a team's admin gives someone "comes from the Doc, through the Team, and on through Alice’s membership".[^keyhive]
- **PolicyMaker:** "A local policy may defer to third parties who are trusted to issue credentials for others, and it may use filters that limit the extent to which these third parties are trusted".[^pm]

## What it assumes

- **Shared meaning for the purpose.** In RT, A "needs to understand what B means by the role name", and the authors propose shared vocabularies.[^rt-vocab]
- **Monotonic statements.** RT allows only positive credentials, because "to deal with non-monotonicity, one typically needs complete information".[^rt-p3]

## Where it stops holding

- **Refusals.** Matrix's moderation policy lists let a subscriber follow another party's refusals, as negative rules each subscriber applies under its own authority, but the specification leaves how lists combine, how a subscriber keeps its own exceptions, and how a rule is withdrawn to implementations.[^matrix-mod]
- **Exceptions.** Our reading: with only positive statements, Alice can't accept whoever Bob trusts except Charlie, which the agreed example needs when Alice distrusts someone Bob trusts.[^explanation] Czenko and others' RT⊖ adds such exceptions, "All members of B1.r1 which are not members of B2.r2", but needs each excluding role's complete definition to be found through its issuer, and gives cycles through exceptions the well-founded semantics, under which their members are undefined.[^rtneg]
- **How far it spreads.** RT sets no depth limit,[^rt-p16] GnuPG stops at five steps,[^gnupg] and Levien and Aiken argue that a length limit finds fewer independent paths at the same acceptance rate, for metrics that accept most good keys.[^levien]

## Not yet read

- **Usenet's NoCeM,** in which each news server chooses which issuers' signed notices to hide articles to honour, and **Matrix's moderation bots,** such as Mjolnir and Draupnir, which combine several lists. A review on 2027-01-02 named both as following others' refusals, with a default of trusting no issuer and with rules for combining lists. Set aside because the reading reached its limit.

- **Bluesky's shared block lists and labelers,** which the review's searches on 2027-01-02 turned up as another way to follow others' refusals, with local overrides. Set aside because the reading reached its limit.
- **Li, Grosof and Feigenbaum's Delegation Logic,** which a review on 2027-01-02 named as a trust-management language that allows negative statements, the case RT leaves out. Set aside for the same reason.

## Connections

- **Has been combined with** [Local trust policy](concept-local-trust-policy.md): in RT, a principal's own policy is a credential like any other, and a linked role in it defers to others' roles.[^rt-p8][^rt-p7]

[^rt-p2]: [Design of a Role-based Trust-management Framework](publication-role-based-trust-management.md), Section 1, "Introduction", p. 2.

[^rt-p3]: [Design of a Role-based Trust-management Framework](publication-role-based-trust-management.md), Section 1, "Introduction", p. 3.

[^rt-p4]: [Design of a Role-based Trust-management Framework](publication-role-based-trust-management.md), Section 2.2, "Localized authority for roles", and Example 1, p. 4.

[^rt-p7]: [Design of a Role-based Trust-management Framework](publication-role-based-trust-management.md), Section 3.1, "Syntax of RT1 credentials", p. 7.

[^rt-p8]: [Design of a Role-based Trust-management Framework](publication-role-based-trust-management.md), Section 3.3, "Translation to logic rules and tractability", p. 8.

[^rt-p15]: [Design of a Role-based Trust-management Framework](publication-role-based-trust-management.md), Section 7.3, "Related Work", p. 15.

[^rt-p16]: [Design of a Role-based Trust-management Framework](publication-role-based-trust-management.md), Section 7.3, "Related Work", p. 16.

[^rt-vocab]: [Design of a Role-based Trust-management Framework](publication-role-based-trust-management.md), Section 2.4, "Common vocabularies", p. 4.

[^openpgp]: [OpenPGP Message Format](publication-openpgp-message-format.md), Section 5.2.3.13, "Trust Signature".

[^gnupg]: [GnuPG's options on trust](publication-gnupg-trust-options.md), §4.2.1, "How to change the configuration", `--max-cert-depth`.

[^keyhive]: [Keyhive lab notebook](publication-keyhive-lab-notebook.md), entry 08, "Transitive Authority".

[^pm]: [Decentralized Trust Management](publication-decentralized-trust-management.md), Section 2.1, "Architectural Framework", p. 168.

[^explanation]: [How Mangrove decides whom to trust](explanation-distributed-trust.md), "Each copy chooses".

[^levien]: [Attack-resistant trust metrics for public key certification](publication-attack-resistant-trust-metrics.md), Section 7, "Comparison to related work".

[^matrix-mod]: [Matrix moderation policy lists](publication-matrix-moderation-policy-lists.md), "Moderation policy lists", "m.ban recommendation" and "Subscribing to policy lists".

[^rtneg]: [Nonmonotonic Trust Management for P2P Applications](publication-nonmonotonic-trust-management.md), Section 3.2, "Extending RT0 with negation", p. 4, Section 4, "Semantics", p. 7, and Section 5, "Credential Chain Discovery", p. 9.
