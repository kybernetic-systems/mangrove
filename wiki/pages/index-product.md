---
description: What Mangrove is, who it's for, how it keeps history, and the words we use for its parts
---

# The product

Pages about Mangrove itself: what it is and who it's for, how it records changes and handles conflicts, and the decisions behind them.

## Indexes

- [Inverting patches](index-inverting-patches.md) — How patches could be inverted, and the research on undo and keeping old values behind it
- [Trust without a central copy](index-trust.md) — Whose changes peers accept with no central copy: the reference, concepts, problems and sources

## Pages

### What Mangrove is

- [What Mangrove is](explanation-mangrove.md) — What Mangrove is, why it exists, who builds with it and who it's for
- [Mangrove's vocabulary](reference-product-vocabulary.md) — What we mean by system, component, interface, plugin, patch, copy, conflict and identity
- [Call the parts of a system components](decision-call-parts-components.md) — The tables, views, forms, workflows and interfaces that make up a system are its components
- [Use SQL as Mangrove's main language](decision-sql.md) — SQL is Mangrove's main language, and a language of our own would be a business decision
- [Make owners responsible for their information's security](decision-owners-secure-their-information.md) — Owners, not Mangrove, are responsible for the security of the information they own
- [The Internet of Landlords](publication-internet-of-landlords.md) — Jathan Sadowski's paper on digital platforms as rentiers, and what we take from it

### History and conflicts

- [How Mangrove keeps history](explanation-history-and-conflicts.md) — How Mangrove records changes as patches, lets each copy choose them, and handles conflicts
- [Leave conflict resolution to people](decision-people-resolve-conflicts.md) — When changes are ambiguous or leave an invalid state, people resolve it, by hand or by policy
- [Resolve conflicts before integrating them](decision-resolve-conflicts-before-integrating.md) — A person resolves each conflict before their copy integrates it, and the resolution is a patch
- [Identify rows by a UUIDv7 key](decision-identify-rows-by-uuidv7.md) — Every row has a UUIDv7 primary key, and its natural key, if it has one, is a unique constraint
- [Store each patch's inverse in it](decision-store-inverses-in-patches.md) — Every patch stores what it replaced, as SQLite's changesets do, so it can be inverted on its own
- [Offer snapshots and pruning, and leave when to use them to policy](decision-leave-snapshots-to-policy.md) — Mangrove can snapshot a copy and prune patches before a snapshot, and each user decides when
- [Patch theory](explanation-patch-theory.md) — How Darcs and Pijul define patches, dependencies and conflicts, and how that could apply to tables
- [A Categorical Theory of Patches](publication-categorical-theory-of-patches.md) — Mimram and Di Giusto's paper on merging patches into files that can hold conflicts
- [Coordination Avoidance in Database Systems](publication-coordination-avoidance.md) — Bailis and others' paper on which database invariants survive merging divergent copies

### Trust and access

- [How Mangrove decides whom to trust](explanation-distributed-trust.md) — How each copy chooses whose patches to accept, with no copy in charge
- [Let each copy choose whom it trusts](decision-let-each-copy-choose-whom-it-trusts.md) — Each copy's own policy decides whose patches it accepts, and no copy is canonical by design
- [Keep each copy's trust policy as a signed patch](decision-keep-trust-policies-as-signed-patches.md) — Each copy's policy is a signed patch that can follow others', with its own exceptions applied last
- [Order authority by a tree of grants](decision-order-authority-by-a-tree-of-grants.md) — Authority flows down a tree of grants, and a grant can be revoked only from at or above its parent
- [Name what a revocation keeps](decision-name-what-a-revocation-keeps.md) — A revocation lists what keeps counting under the grant it withdraws, by default by its reason
- [Compute the accepted set from stored patches](decision-compute-the-accepted-set-from-stored-patches.md) — Each copy recomputes the patches it accepts from what it stores and its policy, and logs each change
- [Count a patch through its author's grants](decision-count-patches-through-grants.md) — A patch counts through its author's grants; depending on it doesn't vouch for it, endorsing does
- [Bind approvals to the rows they reviewed](decision-bind-approvals-to-the-rows-they-reviewed.md) — An approval names the same-row patches its reviewer had accepted, and lapses when those rows change
- [Trust in peer-to-peer systems](reference-trust-in-peer-to-peer-systems.md) — How the systems in 51 sources decide whose changes to accept, and what it means for Mangrove

### The database

- [Database options](reference-database-options.md) — How SQLite, Dolt, a database of our own and three other candidates meet Mangrove's needs
- [Build Mangrove's database on SQLite](decision-build-on-sqlite.md) — Each copy's data lives in SQLite, and Mangrove records patches in a layer of its own
