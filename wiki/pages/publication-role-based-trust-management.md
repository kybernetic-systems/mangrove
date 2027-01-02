---
description: "RT: role-based trust management with linked roles, intersections and thresholds as Datalog"
aliases:
  - RT
  - Linked roles
  - Attribute-based delegation
  - Manifold roles
url: https://doi.org/10.1109/SECPRI.2002.1004366
authors:
  - Ninghui Li
  - John C. Mitchell
  - William H. Winsborough
year: 2002
---

# Design of a Role-based Trust-management Framework

"Design of a Role-based Trust-management Framework", by Ninghui Li, John C. Mitchell and William H. Winsborough, presents RT, a family of languages for distributed authorization that joins the roles of role-based access control to the credentials of trust management.[^p1] Each principal defines its own roles, and can trust whoever another principal puts in a role, require several roles at once, or require several different people, all with credentials translated into Datalog rules without negation, so that their meaning is "precise, monotonic, and algorithmically tractable".[^p3-intro] It appeared at the 2002 IEEE Symposium on Security and Privacy.

We read the authors' PDF, from Ninghui Li's page at Purdue, on 2027-01-02. Page numbers are the ones printed on it.

## Roles and who defines them

- "Only A has the authority to define the members of the role A.R", and when several credentials define a role, "Their effect is union."[^p3-local]
- "Local access control policies take the same form as credentials."[^p8-policy]
- "RT1 adds to RT0 parameterized roles, which can express attribute fields", so a role can be scoped by its parameters.[^p2-req]

## Trusting whoever another principal trusts

- `A.R ← B.R1` means that if B says an entity has the attribute R1, "then A says that it has the attribute R".[^p7-types]
- A linked role, `A.R ← A.R1.R2`, "enables the issuer to delegate to each member of a role".[^p4-local] When R2 is R, "A is delegating its authority over R2 to anyone who A believes to have the attribute R1".[^p7-types]
- This is delegation "to strangers whose trustworthiness is determined based on their own certified attributes", so "one avoids having to know all the universities".[^p2-req]
- What a linked role grants is "dynamic in that it depends upon other credentials, some present at the time when this credential is issued and any others issued later".[^p4-local]
- Delegating to another principal's role means trusting what it means by the role: A "needs to understand what B means by the role name", which the paper calls "the problem of establishing a common vocabulary".[^p4-vocab]
- Delegation Logic "has integer delegation depth and allows query of delegations; these are not allowed in RT."[^p16-related]

Our reading: Alice could write `Alice.writer ← Alice.friend.writer` to accept whoever her friends name as writers, but nothing lets her make an exception for Charlie. Authority narrows by which role is named and by constraints on its parameters, not along the chain.

## Thresholds and separation of duty

- Intersections can express two out of three named principals, but "using intersections alone cannot express the policy that A says that an entity has attribute R if two different entities having attribute R1 says so".[^p10]
- RT^T's role products express that policy and separation of duty "in a de-centralized framework, where role membership information may be partial or incomplete".[^p5-sod]

## Monotonicity and revocation

- RT allows only monotonic credentials, because "to deal with non-monotonicity, one typically needs complete information, which is very hard to obtain in distributed environments".[^p3-intro]
- The authors "plan to address the revocation issue by requiring that each credential have an issue time and a validity period", "similar to the approach suggested in" Li and Feigenbaum's position paper on certificate revocation (Financial Cryptography 2001), and "Delegation credentials should have short life time and be renewed when needed". Delegation credentials here are RT^D's delegations of role activations. "Definition credentials can have verification mechanism descriptions", such as where to check for revocation.[^p15-impl]

## Relation to SPKI/SDSI

"The SDSI part of SPKI/SDSI is equivalent to RT0 minus type-4 credentials (intersection)."[^p15-related] See [SPKI Certificate Theory](publication-spki-certificate-theory.md) and [Decentralized Trust Management](publication-decentralized-trust-management.md).

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** roles each principal defines, with policies in the same form as credentials.
- **Endorsements:** thresholds of different people, and separation of duty.
- **Delegation:** linked roles, which trust whoever another principal trusts, with no depth limit.
- **Revoking trust:** monotonic credentials, with revocation left to validity periods and to verification mechanisms named in definition credentials.
- **Assumptions:** a known issuer for each credential, and shared names for roles.

[^p1]: Abstract, p. 1.

[^p2-req]: Section 1, "Introduction", p. 2.

[^p3-intro]: Section 1, "Introduction", p. 3.

[^p3-local]: Section 2.2, "Localized authority for roles", p. 3.

[^p4-local]: Section 2.2, "Localized authority for roles", and Example 1, p. 4.

[^p4-vocab]: Section 2.4, "Common vocabularies", p. 4.

[^p5-sod]: Section 2.6, "Threshold and separation-of-duty policies", p. 5.

[^p7-types]: Section 3.1, "Syntax of RT1 credentials", p. 7.

[^p8-policy]: Section 3.3, "Translation to logic rules and tractability", p. 8.

[^p10]: Section 5, p. 10.

[^p15-impl]: Section 7.1, "Implementation", p. 15.

[^p15-related]: Section 7.3, "Related Work", p. 15.

[^p16-related]: Section 7.3, "Related Work", p. 16.
