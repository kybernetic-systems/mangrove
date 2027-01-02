---
description: How Mangrove records changes as patches, lets each copy choose them, and handles conflicts
aliases:
  - Patches
  - Version control
  - Conflicts
---

# How Mangrove keeps history

Every transaction that changes Mangrove's database is recorded as a patch. Each person's copy holds the patches they choose to include, anyone who can read data can read its history, and when patches conflict, a person decides how to resolve it. Mangrove is closer to Pijul than to Dolt: it applies patch theory to data.[^agreed] Pijul is a version control system based on a mathematical theory of changes.[^pijul] Much of how Mangrove will apply that theory is still being researched.

## Patches

A transaction that changes the database becomes a commit, recorded as a patch with its metadata. Every kind of statement that changes the database is part of a patch: changes to data, to the schema and to access alike. Transaction control is what records a patch, one for each transaction. A transaction that only reads, such as the query behind a view, makes no patch.[^agreed] The statements are written in SQL.[^sql]

Every transaction is invertible, including a `DELETE`: each patch stores the old values it replaced, as SQLite's changesets do, so a copy can undo its latest patches to switch branches.[^inverses] [Inverting patches](reference-inverting-patches.md) compares the ways to invert patches. Rows are identified by a UUIDv7 key, and a table's natural key, where the data has one, is a unique constraint, so two copies adding the same row conflict on it.[^uuid]

## Copies and history

Anyone with read access can see the history, as anyone who clones a git repository can read its log. They can do whatever they like with their own copy, and each person decides which patches their copy includes,[^agreed] as [How Mangrove decides whom to trust](explanation-distributed-trust.md) explains. So a deleted row's values stay readable in the history, in the patches that inserted and deleted it, until those patches are pruned.[^inverting] Each person can also keep snapshots of their copy, and prune the patches before a snapshot, if and when their policy says.[^snapshots]

When you give someone access, you choose a policy for integrating their patches into your copy, such as by hand or automatically.[^agreed] Which policy should be the default, and whether it depends on the person's role, is researched in [#65](https://github.com/kybernetic-systems/mangrove/issues/65).

## When changes conflict

Two sets of changes are free of conflict only when both of these hold:[^agreed]

- **No ambiguity:** they commute, so applying A then B gives the same state as applying B then A. When the two orders give different results, someone has to choose one.
- **A valid state:** the result passes every validation, such as the schema's constraints. Changes that commute can still produce an invalid state, and a person then resolves it before their copy integrates the changes.[^resolve-first]

Pijul's notion of commuting is different. In Pijul, "for any two changes A and B, either A and B can be applied in any order, or A depends on B, or B depends on A", and "conflicting changes always commute", because Pijul records the conflict in the repository's state.[^pijul] In Mangrove, changes are ambiguous when the two orders give different results. [Patch theory](explanation-patch-theory.md) compares the two: when conflicts are kept in the state, as in Pijul, every pair of changes that don't depend on each other commutes, an ambiguous pair is one whose merged state gives a value more than one candidate, and an invalid pair one whose merged state breaks a constraint.[^patch-theory]

When patches conflict, a person resolves the conflict before their copy integrates them. The resolution is itself a patch, which depends on every patch in the conflict, so other copies take it with them and don't resolve the conflict again. A copy never holds a conflict, so its data always meets its constraints, and views and forms never show a broken state.[^resolve-first]

A schema change is an ordinary patch, but the patches that depend on it can't commute with it, so it forces an order.[^agreed]

## Who resolves a conflict

A person does, either by hand or through a policy they've defined.[^resolve] A conflict can have more than one resolution, and a CRDT that picks one automatically may pick one the person didn't intend.[^agreed]

A CRDT doesn't have to pick one, though. Pijul is a CRDT,[^pijul-theory] yet it applies the edits from both sides of a conflict without resolving it, so no information is lost, and its repositories represent conflicts as a regular state.[^pijul-conflicts] Its manual notes that an automatic rule for choosing a side would keep it a CRDT, but wouldn't model conflicts accurately.[^pijul-theory] A CRDT that represents conflicts this way leaves their resolution to people, as Mangrove's decision requires. Mangrove differs here: a person resolves a conflict before their copy integrates it, so a copy never holds one, at the cost of conflicting patches waiting for a resolution.[^resolve-first]

## Still open

- How patch theory applies to tables, rows, keys and constraints, analysed in [Patch theory](explanation-patch-theory.md), which lists what remains open.
- What undo means to people, and what happens to work that read an undone patch: [Inverting patches](reference-inverting-patches.md).
- How to erase data from every copy: [#84](https://github.com/kybernetic-systems/mangrove/issues/84).
- How fine-grained access is, and how partial access affects the history someone receives: [#64](https://github.com/kybernetic-systems/mangrove/issues/64).
- Integration policies and their defaults: [#65](https://github.com/kybernetic-systems/mangrove/issues/65).
- How identities sign, rotate and revoke: [#66](https://github.com/kybernetic-systems/mangrove/issues/66).

## See also

- [What Mangrove is](explanation-mangrove.md)
- [Mangrove's vocabulary](reference-product-vocabulary.md)

[^agreed]: [#67](https://github.com/kybernetic-systems/mangrove/issues/67), "What was agreed".

[^sql]: [Use SQL as Mangrove's main language](decision-sql.md)

[^pijul]: [Why Pijul?](https://pijul.org/manual/why_pijul.html), the introduction, "Change commutation" and "Pijul for Darcs users", read 2026-12-25.

[^resolve]: [Leave conflict resolution to people](decision-people-resolve-conflicts.md)

[^resolve-first]: [Resolve conflicts before integrating them](decision-resolve-conflicts-before-integrating.md)

[^patch-theory]: [Patch theory](explanation-patch-theory.md), "Worked examples"

[^pijul-conflicts]: [Why Pijul?](https://pijul.org/manual/why_pijul.html), "Modeling conflicts", read 2026-12-25.

[^pijul-theory]: [Theory](https://pijul.org/manual/theory.html), "Conflicts and CRDTs", read 2026-12-25.

[^inverting]: [Inverting patches](reference-inverting-patches.md), "Deleted data and erasure".

[^inverses]: [Store each patch's inverse in it](decision-store-inverses-in-patches.md)

[^uuid]: [Identify rows by a UUIDv7 key](decision-identify-rows-by-uuidv7.md)

[^snapshots]: [Offer snapshots and pruning, and leave when to use them to policy](decision-leave-snapshots-to-policy.md)
