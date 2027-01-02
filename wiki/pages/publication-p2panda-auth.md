---
description: p2panda's Rust crate for decentralised groups with access levels and strong-removal resolution
aliases:
  - p2panda-auth
  - Strong removal
url: https://docs.rs/crate/p2panda-auth/0.8.4/source/README.md
---

# p2panda-auth

The README of p2panda-auth, a Rust crate from the p2panda project, describes "decentralised, offline-first group management with fine-grained, per-member permissions".[^intro] Members hold one of four nested access levels, and only managers can change who is in the group.[^intro] Changes to a group are signed operations in a directed acyclic graph. When operations are concurrent, a replaceable "resolver" decides which to invalidate. The default resolver, "strong removal", invalidates a removed manager's concurrent actions and every operation that depends on an invalidated one.[^custom][^resolution] It was published on docs.rs for version 0.8.4, and the copy gives no date or authors.[^title]

We read the docs.rs copy of the README for version 0.8.4 on 2027-01-02.

## Access levels and conditions

- The levels are "`Pull`, `Read`, `Write` and `Manage`". "Each access level is a superset of the lower levels and can be assigned an associated set of conditions".[^intro]
- Conditions narrow a level: "`Read` conditions could be assigned with a path to restrict access to areas of a dataset". They can also express "application-layer specific access rules, for example when modelling moderation rules or additional write checks".[^intro]
- Only managers change the group: "only members with `Manage` access are allowed to modify the group state by adding, removing, promoting or demoting other members".[^intro] Operations by anyone else aren't applied to the group state.[^strict]
- The README leaves enforcing access to data to sync protocols, which can "rely on group membership and access levels to determine who to sync with and over which subsets of data".[^intro]

## Group state as signed operations

- "Each operation is signed by the author and includes an action, along with fields to define previous operations and other dependencies."[^ops]
- "The previous field allows causal ordering of operations in relation to one another". The dependencies field lets "custom application logic to define relationships between groups and group operations".[^ops]
- The operations form a directed acyclic graph, so operations can be published concurrently and their divergent states merged later.[^dag]
- The README promises convergence: "Peers replicating group operations will all eventually arrive at the same group state, even when operations are authored concurrently or received out of order. Resolution of conflicting state happens automatically."[^eventual]

## Resolving concurrent changes

- To find conflicts, the operations are "walked in a depth-first search" to find "bubbles" of concurrent operations. Resolution rules then "populate a filter of operations to be invalidated". "Once the offending operations have been invalidated, any dependent operations are then invalidated in turn."[^resolution]
- The default resolver is described as "cautious", and other approaches can be built as "custom implementations of the provided `Resolver` trait".[^custom]
- The rules of "strong removal":[^resolution]
  1. "Removal or demotion of a manager causes any concurrent actions by that member to be invalidated".
  2. "Mutual removals, where two managers remove or demote one another concurrently, are not invalidated; both removals are applied to the group state but any other concurrent actions by those members are invalidated".
  3. "Re-adds are allowed; if Alice removes Charlie then re-adds them, they are still a member of the group but all of their concurrent actions are invalidated".
  4. "invalidation of an operation due to the application of the aforementioned rules results in all dependent operations being invalidated".
- Our reading: concurrency is judged from the causal links in the graph, and the README mentions no clocks or timestamps. It gives no rule for ordering concurrent operations or breaking ties between them. Rule 2 avoids needing one: instead of choosing a winner, it applies both removals.
- Our reading: the rules invalidate only actions concurrent with a removal, so a removed manager's operations from before the removal stay valid. An operation that leaves the removal out of its causal history counts as concurrent with it, so an operation made to look older than the removal is invalidated, and so is honest work done concurrently. The README doesn't say whether a mutual removal can leave a group with no managers.

## What the README leaves out

The README doesn't mention groups as members of other groups, endorsements or thresholds, delegation of authority, who is the first manager of a new group, or how to choose a resolver.[^whole] Its only link between groups is the dependencies field.[^ops] It warns that "the APIs are not yet considered stable for production use".[^intro]

## Related work

- localfirst/auth, a TypeScript library that "uses groups to define access-control and encryption boundaries". p2panda was "quite influenced by" its "flexible CRDT abstraction" that lets users plug in their own resolvers.[^related]
- Ink & Switch's Keyhive, which uses groups to add access control and encryption to Automerge. It is "based on chains of capability delegations, which is different from our operation-based CRDT approach".[^related]

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies and scopes:** nested access levels, narrowed by conditions such as a path.
- **Policies as data:** group state is itself signed, replicated data, in contrast with Keyhive's delegation chains.
- **Building on others' changes:** rule 4 invalidates everything that depends on an invalidated operation.
- **Revoking trust:** strong removal's treatment of concurrent actions, of mutual removals and of re-adds, without timestamps.
- **Defaults:** strong removal is the default resolver.
- **Assumptions:** every peer converges on one group state automatically, where Mangrove lets each peer apply its own policy.

[^title]: The docs.rs page's title and heading, "p2panda-auth 0.8.4".

[^intro]: The introduction, under the title "p2panda-auth" and before "Features", with its note on stability.

[^eventual]: "Features", "Eventually Consistent Group State".

[^strict]: "Features", "Strict Group Modification".

[^custom]: "Features", "Customisable Concurrency Resolution".

[^ops]: "Design", "Group Operations".

[^dag]: "Design", "Directed Acyclic Graph (DAG)".

[^resolution]: "Design", "Concurrency Resolution for Conflicting Operations".

[^related]: "Related work".

[^whole]: The whole README, checked section by section.
