---
description: Kuessner and others' path-based capabilities for replicated data, where revocation wins over writes
aliases:
  - GUARDTs
  - Revocation wins
url: https://arxiv.org/abs/2611.08083
authors:
  - Christian Kuessner
  - Ragnar Mogk
  - Julian Haas
  - Annette Bieniusa
  - Mira Mezini
year: 2026
---

# GUARDTs: Decentralized Access Control for Replicated Data Types

"GUARDTs: Decentralized Access Control for Replicated Data Types", by Christian Kuessner, Ragnar Mogk, Julian Haas, Annette Bieniusa and Mira Mezini, adds access control to replicated data types. Permissions are capabilities over paths in the data's type, held in a signed hash graph every replica keeps, and each replica enforces them itself, with no server, even when some replicas are Byzantine.[^p1][^p2-intro] A write concurrent with the revocation of its capability is rejected, but a read of it is still allowed.[^p13-writes][^p12-reads] The paper proves confidentiality, integrity and availability, and measures about 4% more cost than a signed hash graph without access control.[^p23] It's a preprint, arXiv:2611.08083v1, of 5 November 2026, with no venue named.[^p1]

We read version 1 from arXiv, converted from its PDF, on 2027-01-02. Page numbers are the printed ones, and page 1 has none.

## The setting

- "Each replica acts as an autonomous principal identified by a cryptographic public key. The system operates without a central coordinator or trusted server."[^p4-model]
- Faulty replicas may forge or equivocate, but "Adversaries are, however, computationally bounded", and "To ensure liveness, we assume eventual delivery".[^p4-model]
- "We do not address scenarios where an attacker holds legitimate write permissions but acts maliciously (e.g., writing semantic garbage)".[^p4-model]

## Capabilities scoped by path

- A path descriptor lists field names, map keys or the wildcard `*`, and covers every path it's a prefix of. Wildcards "cover dynamically populated collections, such as maps with generated keys, whose elements cannot be enumerated in advance".[^p7]
- "granting access to a descriptor implicitly covers all its structural descendants, and write access entails read access".[^p4-overview]
- "Every event references the capability that authorizes it, and only the delegatee of that capability may use it."[^p4-overview]

## Delegation

- "Replicas can only delegate permissions they already hold, so even colluding Byzantine replicas cannot extend their authority beyond the capabilities they have been granted."[^p4-overview] Theorem 5.3 proves it.[^p15]
- "Delegated capabilities can themselves be delegated further, forming delegation chains".[^p4-overview] Our reading: the paper sets no limit on their length.
- One root: "The initiating replica thus acts as an omnipotent administrator: all authority in the system derives from it, and, as the genesis event cannot be revoked, its authority is permanent."[^p9-genesis]
- Delegations, revocations and updates are events in one hash graph every replica holds, and "As the graph is convergent, all correct replicas eventually observe the same events and reach the same decisions."[^p5-graph]

Our reading: no replica runs a policy of its own, and changes carry no approvals besides their author's signature.

## Revocation

- "The right to revoke a delegation strictly remains with the delegator", though a replica "may revoke any delegation whose authorization chain passes through a delegation it authored", and the revocations of a delegation include those of its "authorizing parent", a recursion that "terminates because the event graph is acyclic"; and revoking a delegation invalidates those derived from it, which "closes the security gap that would otherwise emerge if a revoked principal could continue exercising authority via downstream sub-delegations."[^p11]
- Writes that causally precede a revocation stay: "A revocation does not affect earlier events".[^p6]
- "Condition (iv) implements a revocation-wins semantics: writes that are concurrent with a revocation of their authorizing capability are rejected."[^p13-writes]
- **Back-dating:** order comes only from hash links, and "a Byzantine author can omit known events from the predecessors of its own events and thereby backdate them", but "hash links prevent the order from containing false precedences".[^p9-order] Rejecting concurrent writes "eliminates the backdating loophole".[^p13-writes]
- **Reads differ:** an update committed before or concurrently with a revocation may still be sent,[^p5-enforce] and concurrent revocations don't remove read access because that "would not be possible to enforce".[^p16]
- **Optimistic, then reverted:** "writes without locally known revocations are applied optimistically and reverted if concurrent revocations become locally known".[^p5-enforce]

Our reading: an honest delegatee who keeps writing offline loses those writes when a concurrent revocation arrives. The paper doesn't discuss a revoker who back-dates a revocation to reject writes it had already seen.

## Changes built on rejected ones

Each write is judged by its own capability, not by whether the events before it were authorized, and rejected events stay in the graph, left out only when the state is computed.[^p13-writes] Our reading: the paper's deltas merge independently, so a write built on a rejected one loses nothing it needs. Mangrove's patches can depend on each other.

## Related work it compares with

- **Rault, Ignat and Perrin (2022)** resolve conflicts "using a combination of the authors’ role hierarchy and a deterministic tie-breaker", and are "limited to specific CRDT constructions and is not Byzantine fault-tolerant".[^p22]
- **Weber and others (2016, 2018)** rely on "mutually trusted servers", and resolve concurrent policies by intersection, "granting only permissions present in all of them".[^p22]
- **Wobber, Rodeheffer and Terry (2010)** were "the first to propose eventually consistent access control for mutually distrustful replicas without central synchronization infrastructure".[^p22]
- **Jacob and Hartenstein (2025)** derive "a mutable total order of events over which authorization policies can be specified".[^p22]

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** scopes as paths in the data's type, with wildcards, in one shared policy.
- **Delegation:** chains that only narrow.
- **Building on others' changes:** each write judged by its own capability.
- **Revoking trust:** cascading revocation, writes concurrent with a revocation rejected, and causal order in place of timestamps.
- **Defaults:** only the first replica starts with rights.
- **Assumptions:** bounded Byzantine peers, eventual delivery, a permanent root, and insiders left out.

[^p1]: The first page: title, authors, arXiv stamp and abstract, p. 1.

[^p4-model]: Section 2.2, "System and Threat Model", p. 4.

[^p4-overview]: Section 3.1, "Overview", "Path-based capabilities", p. 4.

[^p5-graph]: Section 3.1, "Replicated event graph", p. 5.

[^p5-enforce]: Section 3.1, "Enforcement at replication boundaries", p. 5.

[^p6]: Section 3.2, "GUARDTs Illustrated", p. 6.

[^p7]: Section 4.1, "Path-Based Capabilities", p. 7.

[^p9-genesis]: Section 4.2.1, p. 9.

[^p9-order]: Section 4.2.1, after Definition 4.7, p. 9.

[^p11]: Section 4.2.3, "Cascading Revocations", p. 11.

[^p12-reads]: Section 4.3.1, "Enforcing Read Access", pp. 12–13.

[^p13-writes]: Section 4.3.2, "Enforcing Write Access", p. 13.

[^p15]: Section 5.2, "Capabilities Cannot Be Expanded", p. 15.

[^p16]: Section 5.4, after Theorem 5.6, p. 16.

[^p22]: Section 7, "Related Work", pp. 22–23.

[^p23]: Section 8, "Conclusion", p. 23.

[^p2-intro]: Section 1, "Introduction", p. 2.
