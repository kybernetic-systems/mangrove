---
description: Jacob and Hartenstein's model of access control that decides locally and reconciles later
aliases:
  - To the Best of Knowledge and Belief
  - Eventually consistent access control
  - ECAC
  - Causal and topological authorization
url: https://doi.org/10.1145/3714393.3726520
authors:
  - Florian Jacob
  - Hannes Hartenstein
year: 2025
---

# To the Best of Knowledge and Belief: On Eventually Consistent Access Control

"To the Best of Knowledge and Belief: On Eventually Consistent Access Control", by Florian Jacob and Hannes Hartenstein, formalizes eventually consistent access control (ECAC), in which every peer decides on access by itself and the peers reconcile afterwards, abstracted from Matrix.[^p1] A peer stores an action when the action's fixed causal past authorizes it, and executes it only when the concurrent actions it knows of, which can still grow, authorize it too.[^p1] Revocations are the only thing that can make a peer's state go backwards,[^p8-confluence] and every safety property of the model can be enforced by peers deciding alone, with any number of Byzantine peers.[^p9] It appeared at the ACM Conference on Data and Application Security and Privacy (CODASPY) in 2025, as the DOI's record at Crossref shows.[^crossref]

We read KIT's open-access copy, [DOI 10.5445/IR/1000176494](https://publikationen.bibliothek.kit.edu/1000176494), on 2027-01-02. It names no venue, and some of its figures carry the label "ACSAC 2024". Page numbers are the printed ones.

## Decide, then reconcile

ECAC "replaces up-front coordination with subsequent reconciliation".[^p1] The paper likens it to practice that already works this way, such as cash machines, where "reconciliation allows to audit for overdraft later".[^p1-intro]

## Two orders, two kinds of authorization

- An event is stored only if the state from "executing the immutable set of its predecessors" authorizes it, and executed only if it's also authorized with "the grow-only set of concurrent events currently known to the entity, i.e., its mutable beliefs".[^p3]
- Events are stored in "an append-only partial order" and executed in "a grow-only total order", made by sorting the causal order with a priority order among concurrent events. "A new event can appear at any point in the order, as long as it does not violate causality."[^p5]
- **Causal authorization** never changes once a peer knows an event's predecessors: access control "to the entity’s best of knowledge". Faulty peers' unauthorized events "will never pass causal authorization at correct entities".[^p7]
- **Topological authorization** can always change: access control "to the entity’s best of beliefs", and "authorization revocations are the cause of non-monotonicity of topological authorization decisions".[^p7]
- "On event execution, topologically unauthorized events must be ignored, but kept in case the become (re-)authorized later."[^p8-execution]

## The guarantees

"all ECAC safety properties are invariant confluent", and "To be enforceable by a decentralized execution monitor, a safety property must also be invariant confluent", a point the paper takes from Schneider and from [invariant confluence](publication-coordination-avoidance.md).[^p9] Convergence "is ensured by every correct entity applying the same total function" to the events it sees.[^p8-classification]

## Revocations and concurrent actions

- Authorization events "revoke an authorization in causally succeeding as well as causally concurrent events".[^p7]
- A peer that executed a use before learning of a concurrent revocation "must roll back its execution result to an earlier event".[^p8-confluence]
- **Back-dating:** a revoked peer can name old predecessors, and correct peers can't tell it from an event that "just happened to be in transit for a very long time", so "entities can claim any causal predecessors with impunity". What stops it is the priority order, which puts authorization events first "in order to prevent revocation evasion".[^p10][^p11]
- The hash that breaks the last tie can be gamed: "a Byzantine entity can easily create an event with a smaller recursive hash".[^p11]
- Subjects act only on objects of a lower level, so equals can't remove each other, "which avoids revocation cycles".[^p12]

## Delegation and defaults

Authority passes down, narrowed to no more than the giver's level, and policies are events in the same log as everything else.[^p3][^p7] The genesis event is "the only event authorized by the empty set",[^p8-execution] and initial permissions "are at the group creator’s discretion".[^p3]

Our reading: every correct peer runs the same authorization function and priority order, and convergence rests on that, so the guarantees hold only among peers that share one policy.

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** levels by entity and action type, checked against an event's causal past and its place in the total order.
- **Delegation:** authority narrowed to the giver's level, with policies as events.
- **Building on others' changes:** storing an event needs its whole causal past, and unauthorized events are ignored but kept.
- **Revoking trust:** revocations that reach concurrent events through a priority order, rollback, and back-dating that can't be detected.
- **Defaults:** the genesis event gives the creator the first authority.
- **Assumptions:** connected correct peers, collision-resistant hashes, no timestamps, and one algorithm shared by all.

[^p1]: Abstract, p. 1.

[^p1-intro]: Section 1, "Introduction", p. 1.

[^p3]: Section 2, "Matrix Fundamentals", p. 3.

[^p5]: Section 3, "ECAC Problem Statement", p. 5.

[^p7]: Section 4.2, "Eventually Consistent Authorization", p. 7.

[^p8-execution]: Section 4.2, Execution Authorization, p. 8.

[^p8-confluence]: Section 4.2, App State Confluence, p. 8.

[^p8-classification]: Section 4.3, "Classification of ECAC Model Properties", p. 8.

[^p9]: Section 4.3 and Section 5.1, "ECAC Model Enforceability", p. 9.

[^p10]: Section 5.2, "Partition, Equivocation, and Backdating", p. 10.

[^p11]: Section 5.3, "ECAC Implementation Simplicity", p. 11.

[^p12]: Section 5.3, "ECAC Implementation Simplicity", p. 12.

[^crossref]: [Crossref's record for DOI 10.1145/3714393.3726520](https://api.crossref.org/works/10.1145/3714393.3726520), read on 2027-01-02.
