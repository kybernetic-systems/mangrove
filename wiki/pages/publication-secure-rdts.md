---
description: Renaux and others' role-based access over JSON paths for offline replicas, with a trusted leader
aliases:
  - Secure RDTs
  - SRDTs
  - Secure Replicated Data Types
url: https://doi.org/10.1145/3622802
authors:
  - Thierry Renaux
  - Sam Van den Vonder
  - Wolfgang De Meuter
year: 2023
---

# Secure RDTs: Enforcing Access Control Policies for Offline Available JSON Data

"Secure RDTs: Enforcing Access Control Policies for Offline Available JSON Data", by Thierry Renaux, Sam Van den Vonder and Wolfgang De Meuter, adds role-based access control to replicated JSON data of the kind Automerge and Yjs hold. In it, "a trusted application server specifies a security policy based on roles with read and write privileges for certain fields".[^p227] Privileges name fields by path selectors adapted from JSONPath. The leader sends each client only the fields it may read and only its own role's privileges, and it checks every write a client pushes. Clients check their writes locally too, so they can keep working offline.[^p5-approach][^p6-paths][^p7-8-excerpt] The design is an operational semantics in PLT Redex, with proofs and randomised tests.[^p10-redex] It assumes one fully trusted leader, a static policy and no peer-to-peer sync, and it leaves revoking access open.[^p9-assume][^p23-attr][^p24-migr] It was published in _Proceedings of the ACM on Programming Languages_ 7, OOPSLA2, Article 227, October 2023.[^p227]

We read the published version, converted from its PDF, on 2027-01-02. Page numbers are the printed ones, from 227:2 to 227:27. The first page shows only "227".

## The setting

- **One leader, trusted in full.** The authors "assume a single leader per SRDT that specifies a security policy for said SRDT, and which acts as a central authority that is responsible for authentication and authorisation".[^p2-intro] The servers are assumed "to be secure in every way".[^p3-adv] "The leader is trusted by all clients", and there's "No direct (peer-to-peer) communication or synchronisation between clients".[^p9-assume]
- **Clients are the adversaries.** "All clients are untrusted", and they "can disable any security feature included in their local software".[^p9-assume]
- **Three problems:** replicated data leaks; data contagion, because through convergence a malicious write reaches every replica, so "Any change to a replica that does not conform to the security policy must not be merged with replicas of well-behaved clients"; and the lack of offline enforcement, since "Any security mechanism that is suitable for RDTs should preserve the offline availability of RDTs".[^p4-problems]

## Policies over JSON paths

- **Form:** a privilege is `(ALLOW role READ/WRITE OF path-selector)`, and the role may be a wildcard for all roles.[^p5-lang] The language is modelled on access control for XML documents with XPath.[^p5-lang][^p22-xml]
- **Path expressions:** a key, a wildcard over all keys, a union of keys, and a predicate over keys that can look up a value in a per-user "user environment", such as the user's team.[^p6-paths] The environment "can be thought of as an immutable dictionary (i.e., another JSON object) which is sent by the leader".[^p6-paths]
- **Keys, never values:** "Path expressions cannot depend on a field's value".[^p6-paths] The authors give two reasons. An update to a field that a policy reads "could cause a client (including the one who updated the field) to lose access to fields", and "malicious users may try to widen the scope of their privileges by writing to fields that are used in the security policy".[^p23-attr]
- **An object's privilege doesn't reach its children.** "being granted access to a particular object does not mean that the role has access to all values within that object", so a role that may traverse `location` still needs a privilege for `lat` and `lng`.[^p7-policy]
- **Adding entries:** wildcard write access to the keys of an object "also grants them the permission to add new sightings", but "a new sighting object that is added by a user can only include the fields to which users are explicitly granted write access", and others fill in the rest later.[^p7-policy]
- **Deny by default:** "all access to fields is denied unless access is explicitly granted via an ALLOW privilege".[^p7-policy] The language has no DENY. One could be added under "denial takes precedence", where "a DENY privilege removes any access that was previously granted".[^p7-policy] Role hierarchies and DENY are future work.[^p23-ext]
- **Write implies read:** "write permissions for a field imply that the role is allowed to read said field".[^p7-policy]

## What each client receives

- **A policy excerpt,** not the policy. "The complete security policy is specified only on the leader".[^p7-8-excerpt] Each client gets only its own role's privileges. The authors leave out other roles' privileges because they "would enable a malicious client to know which fields exist that they do not have read access to, and what roles can access those fields".[^p7-8-excerpt]
- **A data projection.** Each client gets only the fields it may read, so "each client has a potentially different subset of the complete SRDT".[^p8-data] The leader forwards each accepted write only to "those target replicas that are permitted to read the affected field".[^p17]
- **One role per user,** which the leader assigns when the user logs in.[^p8-data][^p12-login] Authentication isn't modelled.[^p12-login]

## Enforcing writes

- **Locally, so clients don't have to roll back.** A well-behaved client checks each write against its excerpt. Without that check it "could be forced to roll back its changes after the first disallowed write", which "invalidates the core purpose of offline available mutable state".[^p5-approach]
- **At the leader, for real.** "it is impossible to enforce a security policy on the client-side. Hence, true enforcement must happen on the leader", which discards writes from clients "that are not authorised to do so".[^p5-approach]
- **One write at a time.** A change is "a single change (a written value) to a field", and the paper assumes "No compound changes".[^p11-delta][^p9-assume] The leader checks each pushed write by its path alone.[^p13-push]
- **Convergence holds on a condition.** SRDTs keep the underlying RDT's consistency "as long as all locally performed writes are accepted by the leader", and "all replicas eventually see their role's data projection of that consistent state".[^p20]

## What it leaves out

- **Changing the policy:** "The security policy is static (does not change at run-time)".[^p9-assume] "updates to the security policy of an already deployed SRDT are open problems", and "How to deal with retractions of access is an open issue".[^p24-migr][^p23-attr]
- **Decentralisation:** "A full peer-to-peer implementation of SRDTs is interesting, but requires additional research (e.g., possibly to relax the security guarantees)".[^p23-central] Since SRDTs "require a central authority", they don't need Byzantine fault tolerance.[^p23-bft]
- **Arrays and moves:** these raise the question of "retractions of access, e.g., when an object in an array is moved from an accessible part to a non-accessible part".[^p23-arrays] Compound writes and moving subtrees aren't covered.[^p24-compound]
- **Encryption instead of a leader:** the authors set per-field encryption aside because it "does not scale beyond a couple of fields with little or no overlap between roles".[^p22-db]

## How it was checked

Proofs show freedom from data leaks and from data contagion, and that enforcement works offline.[^p19][^p20] About a million randomised tests found 10 problems in the semantics. One of them leaked data: a wildcard path selector also admitted any field holding an atom, and if another client later turned that field into an object, the same selector would have reached into it.[^p21]

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** scopes as JSON paths with wildcards, unions and per-user predicates over keys. Scopes never depend on values, because writers could widen their own scope. An object's privilege doesn't cover its children. Clients get only their own role's privileges.
- **Building on others' changes:** each single-field write is checked on its own, and the paper tracks no dependencies between writes.
- **Revoking trust:** not covered, because the policy is static. The authors call retraction of access an open issue.
- **Defaults:** deny unless allowed, with a role assigned by the leader.
- **Assumptions:** one trusted leader, a static policy, no peer-to-peer sync, and no compound changes.

Our reading: [Concurrent revocation](problem-concurrent-revocation.md) listed it as not yet read. It doesn't treat revocation at all. A Mangrove row is named by its UUID, and a column is a field of the row. So a scope such as "my team's rows" would depend on a value, the row's team column, which SRDTs rule out. SRDTs can express it only because each team is a key in the tree.

[^p227]: The first page: title, authors, abstract and ACM reference format, p. 227.

[^p2-intro]: Section 1, "Introduction", p. 227:2.

[^p3-adv]: Section 2.1, "Adversary Model", p. 227:3.

[^p4-problems]: Section 2.3, "Problems When Using RBAC for Offline Available Replicated JSON Data", p. 227:4.

[^p5-approach]: Section 3, "Approach: Security Policy Projection and Data Projection", "Client-side Enforcement" and "Leader-side Enforcement", p. 227:5.

[^p5-lang]: Section 3.1, "Security Policy Specification Language", p. 227:5.

[^p6-paths]: Section 3.1.1, "Specifying Object Paths With Path Selectors", with Table 1, p. 227:6.

[^p7-policy]: Section 3.1.2, "Specifying Security Policies", with Listing 1, pp. 227:6–7.

[^p7-8-excerpt]: Section 3.2, "Projecting a Security Policy", pp. 227:7–8.

[^p8-data]: Section 3.3, "Data Projection", p. 227:8.

[^p9-assume]: Section 3.4, "Overview of Assumptions", p. 227:9.

[^p11-delta]: Section 4.1.3, "SRDT Deltas", p. 227:11.

[^p12-login]: Section 4.2.2, "Replica Management Phase", with Figure 7 and "Handling LOGIN", p. 227:12.

[^p13-push]: Section 4.2.2, "Handling PUSH-Δ", with Figure 8, p. 227:13.

[^p17]: Section 5.1, "Correctness of Projections", Lemma 5.3, p. 227:17.

[^p20]: Section 5.3, "Main Theorems", Theorems 5.7 and 5.8 and their proofs, p. 227:20.

[^p21]: Section 6.2, "Issues Detected Through Randomised Testing", p. 227:21.

[^p22-db]: Section 7.1, "Access Control in Replicated Databases", p. 227:22.

[^p22-xml]: Section 7.2, "Access Control for XML Documents", p. 227:22.

[^p23-bft]: Section 7.4, "Byzantine Fault Tolerance for RDTs", pp. 227:22–23.

[^p23-central]: Section 7.5.1, "Central Authority", p. 227:23.

[^p23-arrays]: Section 7.5.2, "Arrays", p. 227:23.

[^p23-ext]: Section 7.5.3, "Extended Policy Language", p. 227:23.

[^p23-attr]: Section 7.5.4, "Expanded Set of Policy Attributes", p. 227:23.

[^p24-migr]: Section 7.5.6, "Schema Migration", p. 227:24.

[^p24-compound]: Section 7.5.7, "Compound Changes", p. 227:24.

[^p19]: Section 5.3, "Main Theorems", Theorem 5.6, p. 227:19.

[^p10-redex]: Abstract, p. 227, and Section 4, "Operational Semantics", p. 227:10.
