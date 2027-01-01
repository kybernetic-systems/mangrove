---
description: How patches could be inverted, and the research on undo and keeping old values behind it
---

# Inverting patches

This index lists the comparison of ways to invert patches, and the publications it draws on, grouped by what they tell it.

## Pages

### The comparison and what was chosen

- [Inverting patches](reference-inverting-patches.md) — How patches could be inverted, what each way stores and costs, and what happens to deleted data
- [Store each patch's inverse in it](decision-store-inverses-in-patches.md) — Every patch stores what it replaced, as SQLite's changesets do, so it can be inverted on its own
- [Offer snapshots and pruning, and leave when to use them to policy](decision-leave-snapshots-to-policy.md) — Mangrove can snapshot a copy and prune patches before a snapshot, and each user decides when
- [Identify rows by a UUIDv7 key](decision-identify-rows-by-uuidv7.md) — Every row has a UUIDv7 primary key, and its natural key, if it has one, is a unique constraint

### Inverses in patch theory

- [A formalization of Darcs patch theory using inverse semigroups](publication-darcs-patch-theory-inverse-semigroups.md) — Jacobson's formalization of Darcs patches as partial bijections, with partial inverses
- [Homotopical patch theory](publication-homotopical-patch-theory.md) — Angiuli and others' model of patches as paths, which argues against requiring inverses
- [The semantics of version control](publication-semantics-of-version-control.md) — Swierstra and Löh's model of patches as Hoare triples, where a conflict is a failed precondition

### Undo

- [A framework for undoing actions in collaborative systems](publication-undoing-actions-in-collaborative-systems.md) — Prakash and Knister's selective undo, which moves an operation to the end and appends its inverse
- [A generic undo support for state-based CRDTs](publication-undo-for-state-based-crdts.md) — Yu, Elvinger and Ignat's undo for CRDTs, which hides undone operations instead of inverting them
- [The only undoable CRDTs are counters](publication-only-undoable-crdts-are-counters.md) — Dolan's proof that if every operation of a CRDT can be undone, the CRDT is made of counters
- [Undo and redo support for replicated registers](publication-undo-redo-replicated-registers.md) — Stewen and Kleppmann's undo for replicated registers, where users undo their own actions
- [Undo for operators](publication-undo-for-operators.md) — Brown and Patterson's undo by rewind, repair and replay, and how it handles what people already saw
- [Retro: intrusion recovery using selective re-execution](publication-retro-selective-re-execution.md) — Kim and others' Retro, which undoes an action by re-running only the actions it influenced
- [Warp: intrusion recovery for database-backed web applications](publication-warp-intrusion-recovery.md) — Chandra and others' undo for web apps, which re-runs every later query that read undone data
- [Reducing the problems of group undo](publication-reducing-the-problems-of-group-undo.md) — Ressel and Gunzenhäuser's group undo, which transforms a user's inverse past others' later work
- [Undo any operation at any time](publication-undo-any-operation-at-any-time.md) — Sun's group undo, which adjusts an inverse past every later operation so that undo never fails
- [Undo as concurrent inverse in group editors](publication-undo-as-concurrent-inverse.md) — Sun's undo of any operation at any time, by transforming its inverse past every later operation
- [Logoot-Undo](publication-logoot-undo.md) — Weiss, Urso and Molli's undo for a CRDT list, which counts undos so concurrent undos converge
- [Recovery from malicious transactions](publication-recovery-from-malicious-transactions.md) — Ammann, Jajodia and Liu's repair, which undoes bad transactions and every one that read from them
- [Sagas](publication-sagas.md) — Garcia-Molina and Salem's long transactions, undone by compensating transactions

### Keeping old values

- [Provenance management in curated databases](publication-provenance-in-curated-databases.md) — Buneman, Chapman and Cheney's measurements of how large stored provenance grows
- [Principles of dataset versioning](publication-dataset-versioning-tradeoff.md) — Bhattacherjee and others on the trade-off between storing versions and recreating them
- [OrpheusDB: bolt-on versioning for relational databases](publication-orpheusdb.md) — Huang and others' versioning for relational databases, with immutable records shared by versions
- [Decibel: the relational dataset branching system](publication-decibel.md) — Maddox and others' relational database with branches, which detects conflicts field by field
- [Immutability changes everything](publication-immutability-changes-everything.md) — Helland's case for append-only data, where corrections are new entries, as in an accountant's ledger
- [A glossary of temporal database concepts](publication-glossary-of-temporal-database-concepts.md) — Jensen and others' glossary, which separates when a fact was true from when it was recorded
- [Temporal features in SQL:2011](publication-temporal-features-in-sql-2011.md) — Kulkarni and Michels on SQL:2011's temporal tables, whose system-kept history users can't change
- [Developing time-oriented database applications in SQL](publication-time-oriented-database-applications.md) — Snodgrass's book on valid time, transaction time and bitemporal tables in SQL, and their vacuuming

### Erasing data

- [Blockchain and the GDPR](publication-blockchain-and-the-gdpr.md) — Finck's 2019 study for the European Parliament on erasure, controllers and hashing on blockchains
