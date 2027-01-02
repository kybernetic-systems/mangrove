---
description: How Darcs and Pijul define patches, dependencies and conflicts, and how that could apply to tables
aliases:
  - Patch theory
  - Commutation
  - Dependencies
---

# Patch theory

Patch theory treats a history as a set of patches rather than a sequence of snapshots. In Pijul, any two patches either commute, so they can be applied in either order, or one depends on the other. Pijul adds that a merge always succeeds, because a conflict becomes part of the state instead of stopping the merge. Applied to tables, this suggests identifying each row by something made when it's inserted, which Mangrove makes a UUIDv7 key, treating an update like replacing a line, and checking keys and other constraints as invariants. Merging two copies' changes then gives a state in which what Mangrove calls a conflict is visible: a value with more than one candidate, a change to a deleted row, or a broken constraint, as long as the tables it merges hold nothing that resolves a clash without reporting it. A copy can keep that state, as Pijul does, or have a person resolve it first, with a patch that depends on every patch in the conflict. The research was done for [#61](https://github.com/kybernetic-systems/mangrove/issues/61). How it applies to tables is our analysis, and is marked as such.

## Patches, dependencies and commuting

### Darcs

Darcs, which inspired Pijul,[^pijul-why] defines a repository as a set of patches: any order of them that Darcs allows gives the same repository.[^darcs-model]

- **Patches:** a named patch holds a list of primitive patches, such as hunks, which change contiguous lines of text, and adding a file.[^darcs-model]
- **Context:** how a patch is written depends on the patches applied before it. Commuting two hunks can shift one's line numbers while the other stays the same.[^darcs-model][^darcs-commuting]
- **Dependencies:** one hunk depends on another when they overlap or are next to each other. Darcs finds dependencies by commuting patches, and finds the smallest set of patches it has to pull to cherry-pick one. It only finds a dependency when two patches touch the same text, and other dependencies can be declared by hand.[^darcs-model][^darcs-motivation]

### Pijul

Pijul calls itself the first distributed version control system based on a sound mathematical theory of changes.[^pijul-why]

- **The state:** a repository is a graph of lines. Each line is identified by the hash of the change that introduced it and a position in that change, and each edge is labelled with a change.[^pijul-theory]
- **Deleting keeps the content:** the graph only grows. A deletion marks an edge as dead rather than removing the line.[^pijul-theory]
- **Dependencies:** a change that adds a line depends on the changes that introduced the lines around it, its context. A change that deletes a line depends on the change that introduced the edge it marks dead. Hooks and scripts can add dependencies that depend on a language's meaning.[^pijul-deps]
- **Commuting:** "for any two changes A and B, either A and B can be applied in any order, or A depends on B, or B depends on A."[^pijul-commutation] A version is identified by the set of its changes, whatever order they were applied in.[^pijul-versions]
- **Files:** each file or directory is two vertices, one for its name and one for an inode, so its name is separate from its identity.[^pijul-theory]

## Merges and conflicts

Mimram and Di Giusto define merging two patches as a pushout: the smallest file that contains both modifications. Two users inserting different lines in the same place have no such file, so among ordinary files the merge doesn't exist.[^mimram-conflict] Their answer is to let a file be a set of lines that are only partially ordered, which can hold both lines and a conflict between them. Then every pair of patches has a merge, and a later patch resolves the conflict.[^mimram-solution] The paper names structured data such as XML trees, cherry-picking and inverses as future work.[^mimram-future]

Pijul keeps conflicts in the state too. Its manual doesn't name the paper,[^pijul-sources] but its author credits the approach to Mimram and Di Giusto.[^meunier]

- Conflicts are "a regular thing" in a repository. Both sides' edits are applied without resolving the conflict, so no information is lost.[^pijul-conflicts-why]
- A conflict is always between changes, a resolution is always a change, and changes can be applied to a repository with conflicts, leaving their resolution for later.[^pijul-conflicts]
- In the graph, a conflict is two live lines with no order between them, a cycle, or a "zombie" vertex. Files have conflicts too, such as two files given the same name, or one file renamed to two names.[^pijul-crdt][^pijul-conflicts]
- Because a conflict is part of the state, conflicting changes commute, and Pijul is a CRDT.[^pijul-darcs][^pijul-crdt]

Darcs also records a conflict in its patches, as a conflictor, so the patches hold everything needed to describe the conflict.[^darcs-conflictors] But the conflicting parts cancel out, so the recorded state shows neither side, and conflict markers appear only in the working directory. A conflict is resolved by a patch that depends on every patch in it.[^darcs-model] Pijul's manual says conflicting changes never commute in Darcs.[^pijul-darcs]

## Applying it to tables

This section and the worked examples are our analysis. They follow Pijul's rules for lines, and use invariant confluence for constraints.

### What a patch changes

- **Rows are identified by a key made when they're inserted,** a UUIDv7, as Pijul identifies a line by the change that added it.[^pijul-theory][^uuid] A key people choose, such as a person's email address, is then data, which a `UNIQUE` constraint keeps unique, rather than what identifies the row.
- **Rows have no order.** Many of Pijul's conflicts are about order: two lines inserted in the same place.[^pijul-crdt] A table is a set of rows, and a row's cells are named by their columns, so that kind of conflict doesn't arise.
- **An update replaces a cell's value,** as Pijul replaces a line by deleting it and adding another. So it depends on the patch that set the value it replaces.[^pijul-deps]
- **A delete removes the row and stores its values,** so the delete can be inverted, where Pijul marks an edge dead and keeps its content.[^pijul-theory][^inverses] It depends on the patches that set the row's values: the insert, and any updates since.
- **Tables and columns are identified by the patch that created them,** with their names separate, as Pijul separates a file's name from its inode.[^pijul-theory] A rename then commutes with the changes to the data. Renaming one column to two names, or giving two columns one name, is a conflict, as it is for files in Pijul.[^pijul-conflicts]
- **A change that uses a column depends on the patch that created it,** as an added line depends on its context.[^pijul-deps] This is why a schema change forces an order.[^history]

### Constraints

Structural rules like these say nothing about keys, foreign keys or checks. Those are invariants, and whether two valid changes can merge into an invalid state is the question of invariant confluence.[^bailis-def]

| Constraint       | Two changes made on two copies        | Can the merge be invalid? |
| ---------------- | ------------------------------------- | ------------------------- |
| Uniqueness       | Both choose the same specific value   | Yes                       |
| Uniqueness       | Each chooses some value of its own    | No                        |
| Foreign key      | A child is inserted                   | No                        |
| Foreign key      | Its parent is deleted                 | Yes                       |
| Foreign key      | Its parent is deleted, with a cascade | No                        |
| `AUTO_INCREMENT` | Both insert                           | Yes                       |

This is why Mangrove's keys are UUIDv7s, which copies make without coordinating.[^uuid]

Source: a selection of Bailis and others' Table 2, for invariants in SQL.[^bailis-table] SQLite's session extension reported `CONSTRAINT` for two inserts that broke a `UNIQUE` constraint together, the first row of the table.[^sqlite]

Bailis and others show that changes like those marked "Yes" can't be kept valid on every copy without the copies coordinating.[^bailis-def] Mangrove's copies don't coordinate, so merging their changes can produce an invalid state, which has to be detected, then either kept or resolved. Mangrove resolves it first: [Resolve conflicts before integrating them](decision-resolve-conflicts-before-integrating.md). A foreign key could also add a dependency, from a child row to the patch that inserted its parent, as Pijul's hooks add dependencies from a language's meaning.[^pijul-deps]

### Handling an invalid merge

- **Detecting it:** SQLite reports a merge that would break `NOT NULL`, `UNIQUE` or a `PRIMARY KEY`, on the two paths a write takes in a running database, statements and changesets, as long as nothing in the database resolves the clash first. A plain `INSERT` or `UPDATE` fails, even with the pragmas that turn off foreign keys and `CHECK` constraints. A changeset reports the change to its conflict handler: as a `CONFLICT` when an insert duplicates a primary key, and as a `CONSTRAINT` for the others. What the handler returns decides whether the change is stored: replacing a `CONFLICT` replaces the local row. A `CONSTRAINT` can only be omitted, or the whole changeset aborted, and the handler isn't told which constraint failed or which local row clashed. Broken foreign keys are reported once for the whole changeset, as a `FOREIGN_KEY` conflict, with no rows, so finding them takes `PRAGMA foreign_key_check`. Omitting that conflict commits the broken keys, and aborting rolls back the whole changeset.[^sqlite-constraints][^sqlite-conflict-answers] Detection has gaps, each a way the database resolves a clash without reporting it:
  - a conflict clause declared on the table, such as `UNIQUE ON CONFLICT REPLACE`, makes a changeset delete the local row, or drop the incoming one;
  - a trigger can drop or replace a row;
  - a foreign key's `ON DELETE CASCADE`, `SET NULL` or `SET DEFAULT` changes local rows when a changeset deletes or updates their parent, unless the changeset is applied with `SQLITE_CHANGESETAPPLY_FKNOACTION`;[^sqlite-fknoaction]
  - a rowid table that isn't `STRICT` accepts `NULL` keys, and a change to a row with a `NULL` key isn't recorded in a changeset at all;
  - a connection that edits the schema with `PRAGMA writable_schema` can declare a constraint over rows that break it, unless the connection is in defensive mode;
  - a database file built elsewhere can hold anything, and so can one written whole, through the backup API or `sqlite3_deserialize`;
  - `CHECK` constraints can be skipped with `PRAGMA ignore_check_constraints`.[^sqlite-constraints]

  So Mangrove detects an invalid merge before it's written only if, at least, the tables it merges have no conflict clauses and no triggers that resolve a clash, foreign keys have no actions, or changesets are applied with them off, which rusqlite's `apply` can't ask for, keys are never `NULL`, as `WITHOUT ROWID` tables keyed by a UUIDv7 ensure,[^uuid] and its handler omits or replaces no conflict a person hasn't resolved. These are the gaps the experiment found, not a list shown to be complete.[^sqlite-constraints] cr-sqlite, which merges rows in SQLite, forbids unique constraints other than the primary key and checked foreign keys in the tables it replicates, because keeping them "has nuanced tradeoffs".[^crsqlite-constraints]

- **Showing it:** Dolt puts each constraint violation from a merge in a table of its own. The rows are fixed, the violations cleared, and the result committed.[^dolt-merges]
- **Repairing it:** a repair is a patch, as a resolution is in Pijul.[^pijul-conflicts] A policy can make one: a cascading delete keeps foreign keys valid without coordinating,[^bailis-fk] but it would also delete a row someone has just added, so it's a choice for the person whose policy it is.[^resolve] See [Resolving a conflict](#resolving-a-conflict).

## Worked examples

Each row is a pair of changes made on two copies of a task list, with rows identified as above. Everything but the last column is our analysis, following the rules above. The last column is what SQLite's session extension reported for the same pair, from [Database options](reference-database-options.md).[^sqlite]

| Change on A, change on B                | Depends on the other?                      | Ambiguous?                              | Valid after both?                               | The merged state                   | SQLite reported           |
| --------------------------------------- | ------------------------------------------ | --------------------------------------- | ----------------------------------------------- | ---------------------------------- | ------------------------- |
| Inserts with different natural keys     | No                                         | No                                      | Yes                                             | Both rows                          | Nothing                   |
| Inserts with the same natural key       | No                                         | No                                      | No: natural key not unique                      | Both rows, breaking the key        | `CONSTRAINT`              |
| Different values in the same cell       | No                                         | Yes                                     | Yes                                             | The cell has two candidates        | `DATA`                    |
| The same value in the same cell         | No                                         | Only if equal values don't count as one | Yes                                             | The cell has the value twice       | `DATA`                    |
| Different cells in one row              | No                                         | No                                      | Yes                                             | Both changes                       | Nothing                   |
| An update and a delete of one row       | No                                         | Yes                                     | Yes                                             | A deleted row with a new value     | `DATA` and `NOTFOUND`     |
| Two deletes of one row                  | No                                         | No                                      | Yes                                             | The row deleted                    | `NOTFOUND`                |
| An insert and a new column              | No                                         | No                                      | Unless the column is required without a default | The row, with the column's default | The column isn't recorded |
| An update and a renamed column          | No                                         | No                                      | Yes                                             | Both changes                       | Not tried                 |
| An insert and a constraint it breaks    | No                                         | No                                      | No                                              | Both, breaking the constraint      | Not tried                 |
| A child inserted and its parent deleted | No, unless a foreign key adds a dependency | No                                      | No: foreign key                                 | Both, breaking the foreign key     | `FOREIGN_KEY`             |

No pair depends on the other, so in Pijul's sense every pair commutes. That changes what "ambiguous" means:

- **Applied one after the other as ordinary SQL,** an ambiguous pair gives different results in the two orders, which is how Mangrove defines it.[^history] Merged as in Pijul, it gives one state in which a value has more than one candidate, such as a cell with two values or a deleted row with a new value.
- **Invalid pairs** aren't ambiguous, but break a constraint.
- **Identifying rows by a key made when they're inserted** turns inserts of the same row, which [Database options](reference-database-options.md) classes as ambiguous, into an invalid pair on their natural key.[^uuid] Bailis and others give the same example: in a payroll, two copies each insert a different user with ID 5, and their merge breaks the key.[^bailis-example]
- **The same value twice** is free of conflict only if equal values count as one.

## Resolving a conflict

In Pijul, a resolution is always a change.[^pijul-conflicts] Darcs counts a conflict as resolved when a patch depends on every patch in it, and not when a patch depends on only one of them.[^darcs-model]

A copy can also resolve a conflict before integrating the patches, rather than keeping it in its state, as Mangrove does.[^resolve-first] Then the conflicting state exists only while a person resolves it, and the copy stores the result. What follows from that, as our analysis:

- **The resolution is a patch,** which depends on every patch in the conflict. Other copies that take the conflicting patches together with the resolution don't have to resolve the conflict again.
- **Patches are taken as a set:** a copy can take either conflicting patch alone, but one that takes both also takes a resolution.
- **Integration can wait:** the conflicting patches, and the patches that depend on them, wait until someone resolves the conflict. Other patches are integrated as usual. A person's policy, or a resolution made by someone they trust, can resolve it for them: [#65](https://github.com/kybernetic-systems/mangrove/issues/65) and [#70](https://github.com/kybernetic-systems/mangrove/issues/70) research both.
- **Resolutions can conflict:** two people who resolve the same conflict separately make two patches that conflict with each other, and that conflict is resolved in turn.
- **Conflicting patches don't commute on their own:** a copy can't hold both without a resolution, which is closer to Darcs than to Pijul. Copies that hold the same patches, resolutions included, are in the same state.
- **Declining is a choice too:** a copy can leave a conflicting patch out instead. A resolution records and shares the choice, while declining leaves the patch out of that copy only.
- **The merge is worked out first:** because SQLite rejects a write that breaks a primary key, `UNIQUE` or `NOT NULL`, in tables with nothing that resolves the clash, as "Detecting it" describes,[^sqlite-constraints] and Mangrove's data lives in SQLite,[^sqlite-decision] the conflicting state is worked out in memory, for the person to see, and only the resolved result is written, in one transaction.

## Showing a conflict

[Leave conflict resolution to people](decision-people-resolve-conflicts.md) needs conflicts shown to people. Existing tools show them like this:

- **Pijul** applies both sides, and a resolution is a new change.[^pijul-conflicts]
- **Darcs** marks a conflict in the working directory only.[^darcs-model]
- **Dolt** puts conflicts in tables, with the base, ours and theirs values side by side, and constraint violations in tables of their own. Both must be cleared before committing, unless a setting allows committing with conflicts.[^dolt-merges]
- **SQLite's session extension** calls a handler for each conflict, which omits the change, replaces the row or aborts.[^sqlite]

## Patches split by scope

[#92](https://github.com/kybernetic-systems/mangrove/issues/92) asks whether a patch can be split into parts by scope, so that a peer receives only what it may read. Its proposal, first made in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), is a signed Merkle root over a patch's parts, with salted hashes for the parts a peer can't see. What the models imply, as our inference:

- **Darcs:** a named patch is already a list of primitive patches,[^darcs-model] so a split would be along the primitive patches. Each primitive patch's line numbers depend on the patches before it, though, so a part could be hard to apply without the others.[^darcs-model][^darcs-commuting]
- **Pijul:** content is identified by a change's hash and a position in it, not by the content.[^pijul-theory] If the hash were the Merkle root, a peer could identify the parts it holds, and refer to the others, without seeing them.
- **The table model:** each operation concerns one row, cell, column or table, and mostly depends on patches in the same scope. Two kinds of dependency cross scopes: one a foreign key adds, from a child row to its parent's insert, and one where an update that moves a row into a peer's view needs the row's insert, which the peer never received. Both are open problems for #92.

## Still open

- Whether two equal values in a cell count as one.
- How a conflict is shown to the person resolving it.
- How patches waiting for a resolution are shown, and how a resolution made by someone else is accepted.
- Whether changesets fit tables and columns identified by the patch that created them, since a changeset matches a table by its name and primary-key columns, and skips a change to a table that doesn't match.[^sqlite-tables]
- How a resolution merges two rows that turned out to be the same, keeping one key and pointing the other row's foreign keys at it.[^uuid]
- How dropping a column or a table merges with concurrent changes to it.
- How Mangrove keeps what resolves a clash silently out of the tables it merges, such as conflict clauses, triggers and foreign key actions, by rejecting or rewriting them when a person changes the schema, and how its conflict handler treats a foreign key conflict, since omitting one commits it.[^sqlite-constraints] Replicated databases have also avoided such conflicts rather than detecting them: ElectricSQL kept a foreign key valid by touching the parent in the transaction that inserts a child, so that, where additions win, a concurrent delete doesn't orphan it,[^rich-crdts] and IPA finds the operations that could break an invariant and changes them while the application is being built.[^ipa] Whether either fits patches isn't settled.
- Whether one broken foreign key should hold back a whole patch, as aborting a changeset does, or be resolved in the patch layer row by row, as [Resolve conflicts before integrating](decision-resolve-conflicts-before-integrating.md) suggests, which SQLite's report, naming no rows, doesn't help with.[^sqlite-conflict-answers]
- How Mangrove treats a changeset a peer crafted by hand rather than recorded, such as by checking it, or applying it only to the tables it expects: SQLite applies changes to `sqlite_stat1`, the query planner's statistics, though the table has no primary key.[^sqlite-stat1] SynQL, a replicated relational database built on SQLite, keeps foreign keys and unique keys with tables and triggers of its own,[^synql] and hasn't yet been weighed beside cr-sqlite.
- Which of SQLite's defences Mangrove uses. For untrusted SQL, SQLite recommends defensive mode, which stops a connection editing the schema over rows that break it. For a database file from elsewhere, such as a snapshot from a peer, it suggests turning off triggers and views when they aren't used, and, for an application that is particularly security sensitive, running `PRAGMA integrity_check` or `quick_check` first, at some cost in speed.[^sqlite-security] Rusqlite's connections start with defensive mode off.[^sqlite-constraints]
- How undoing an old patch works, now that every patch stores its inverse:[^inverses] [Inverting patches](reference-inverting-patches.md) lists what's open. Pijul keeps a deleted line's content, removes a change from history only along with every change that depends on it, and keeps change labels on edges so that a reverted deletion merges correctly.[^pijul-theory][^pijul-unrecord] Darcs relates conflicts to inverses: if A conflicts with B, B depends on A's inverse.[^darcs-conflictors]
- Formal work on Darcs' theory and research on versioned relational databases, such as [Jacobson's formalization](publication-darcs-patch-theory-inverse-semigroups.md), [Swierstra and Löh's semantics](publication-semantics-of-version-control.md), [OrpheusDB](publication-orpheusdb.md) and [Decibel](publication-decibel.md), were read for [Inverting patches](reference-inverting-patches.md), and haven't yet been weighed for merging tables.

[^pijul-why]: [Why Pijul?](https://pijul.org/manual/why_pijul.html), the introduction, read 2026-12-28.

[^darcs-model]: [Darcs' model](https://darcs.net/Using/Model), "Patches", "Set of patches", "Implicit dependencies", "Explicit dependencies", "Conflicts" and "Resolving conflicts", read 2026-12-28.

[^darcs-commuting]: [Commuting](https://darcs.net/Internals/Commuting), "Adjacent hunks", read 2026-12-28.

[^darcs-motivation]: [Motivation](https://darcs.net/Theory/Motivation), read 2026-12-28.

[^darcs-conflictors]: [Conflictors](https://darcs.net/Theory/Conflictors), "What is the design principle?" and "What's the essence of the problem?", read 2026-12-28.

[^pijul-theory]: [Theory](https://pijul.org/manual/theory.html), "Theory", "Multiple files" and "Are edge labels minimal?", read 2026-12-28.

[^pijul-deps]: [Theory](https://pijul.org/manual/theory.html), "Dependencies", read 2026-12-28.

[^pijul-commutation]: [Why Pijul?](https://pijul.org/manual/why_pijul.html), "Change commutation", read 2026-12-28.

[^pijul-versions]: [Theory](https://pijul.org/manual/theory.html), "Version identifiers", read 2026-12-28.

[^mimram-conflict]: [A Categorical Theory of Patches](publication-categorical-theory-of-patches.md), Sections 1 and 3, pp. 2 and 4.

[^mimram-solution]: [A Categorical Theory of Patches](publication-categorical-theory-of-patches.md), Sections 3 to 6, pp. 4, 10 and 12.

[^mimram-future]: [A Categorical Theory of Patches](publication-categorical-theory-of-patches.md), Section 7, p. 13.

[^pijul-sources]: Pijul's [manual](https://pijul.org/manual/theory.html), [FAQ](https://pijul.org/faq.html), [home page](https://pijul.org/), [README](https://nest.pijul.com/pijul/pijul) and the post [Towards 1.0](https://pijul.org/posts/2020-11-07-towards-1.0), read 2026-12-28, describe "a theory of patches" without naming its source.

[^meunier]: Pierre-Étienne Meunier, ["Version control post-Git"](https://archive.fosdem.org/2024/events/attachments/fosdem-2024-3423-version-control-post-git/slides/22844/slides_pbPedTw.pdf), slides from his talk at FOSDEM 2024, slides 16 to 18, read 2026-12-28.

[^pijul-conflicts-why]: [Why Pijul?](https://pijul.org/manual/why_pijul.html), "Modeling conflicts", read 2026-12-28.

[^pijul-conflicts]: [Conflicts](https://pijul.org/manual/conflicts.html), read 2026-12-28.

[^pijul-crdt]: [Theory](https://pijul.org/manual/theory.html), "Conflicts and CRDTs", read 2026-12-28.

[^pijul-darcs]: [Why Pijul?](https://pijul.org/manual/why_pijul.html), "Pijul for Darcs users", read 2026-12-28.

[^history]: [How Mangrove keeps history](explanation-history-and-conflicts.md)

[^bailis-def]: [Coordination Avoidance in Database Systems](publication-coordination-avoidance.md), Section 4, Definition 6 and Theorem 1, p. 189.

[^bailis-example]: [Coordination Avoidance in Database Systems](publication-coordination-avoidance.md), Section 5, p. 190.

[^bailis-fk]: [Coordination Avoidance in Database Systems](publication-coordination-avoidance.md), Section 5, "Foreign Keys", p. 191.

[^resolve]: [Leave conflict resolution to people](decision-people-resolve-conflicts.md)

[^bailis-table]: [Coordination Avoidance in Database Systems](publication-coordination-avoidance.md), Table 2, p. 190, and Section 5, p. 191.

[^sqlite]: [Database options](reference-database-options.md), "What the experiment showed"

[^resolve-first]: [Resolve conflicts before integrating them](decision-resolve-conflicts-before-integrating.md)

[^sqlite-decision]: [Build Mangrove's database on SQLite](decision-build-on-sqlite.md)

[^sqlite-constraints]: The experiment [`sqlite-constraints`](../../experiments/sqlite-constraints/README.md), recorded on 2027-01-01 with rusqlite 0.44.0's bundled SQLite 3.55.0, extending a test run with the `sqlite3` shell on 2026-12-28. Foreign keys were on when the connection opened. A broken foreign key was stored once they were turned off, and a broken `CHECK` with `PRAGMA ignore_check_constraints`, but a duplicate key, a duplicate unique value and a `NULL` were rejected, by insert and by update, including a duplicate key in `WITHOUT ROWID` and `STRICT` tables. `OR IGNORE`, `OR REPLACE`, upserts and `NOT NULL ON CONFLICT REPLACE` stored no row that broke a constraint. A rowid table with a `TEXT PRIMARY KEY` accepted two `NULL` keys, and `WITHOUT ROWID` and `STRICT` tables rejected them. Editing the schema stored a `NOT NULL` declaration over a `NULL`, which only `PRAGMA integrity_check` found, and defensive mode stopped the edit. A changeset insert that clashed with a `UNIQUE` value was reported as a `CONSTRAINT` conflict, but with `UNIQUE ON CONFLICT REPLACE` or `IGNORE` on the table no conflict was reported, and the local row was replaced, or the incoming row dropped. A changeset that broke a foreign key, with foreign keys on, was reported as a `FOREIGN_KEY` conflict, and omitting it committed the broken row. A changeset insert that duplicated a local primary key was reported as a `CONFLICT`, and replacing it replaced the local row. With a trigger that ignores clashing inserts, no conflict was reported and the incoming row was dropped. A changeset that deleted a parent removed its local child under `ON DELETE CASCADE`, with no conflict reported. An insert with a `NULL` key made an empty changeset. SQLite's pages on [conflict clauses](https://www.sqlite.org/lang_conflict.html) and [changeset conflicts](https://www.sqlite.org/session/c_changeset_conflict.html), read on 2027-01-01, describe the same behaviour. Of the 74 pragmas on SQLite's [list of pragmas](https://www.sqlite.org/pragma.html), read the same day, only `foreign_keys` and `ignore_check_constraints` turn off the checking of a constraint, and `writable_schema` allows editing the schema.

[^crsqlite-constraints]: cr-sqlite, [Constraints](https://vlcn.io/docs/cr-sqlite/constraints), read on 2027-01-01.

[^rich-crdts]: Valter Balegas, [Introducing Rich-CRDTs](https://electric.ax/blog/2022/05/03/introducing-rich-crdts), ElectricSQL, 2022, "Compensations", read on 2027-01-01.

[^ipa]: Valter Balegas, Nuno Preguiça, Sérgio Duarte, Carla Ferreira and Rodrigo Rodrigues, [IPA: Invariant-preserving Applications for Weakly-consistent Replicated Databases](https://doi.org/10.14778/3297753.3297760), PVLDB 12(4), 2018, the abstract, read on 2027-01-01.

[^sqlite-conflict-answers]: SQLite, [Constants returned by the conflict handler](https://www.sqlite.org/session/c_changeset_abort.html), `SQLITE_CHANGESET_REPLACE`, read on 2027-01-01; and the comment on `SQLITE_CHANGESET_FOREIGN_KEY` and `SQLITE_CHANGESET_CONSTRAINT` in the `sqlite3.h` of libsqlite3-sys 0.37.0, which rusqlite 0.44.0 bundles. Rusqlite's `Connection::apply` calls `sqlite3changeset_apply` with no flags, in `src/session.rs`.

[^synql]: [SynQL](https://github.com/coast-team/synql), its README, read on 2027-01-01.

[^sqlite-stat1]: SQLite, [Attach a table to a session object](https://www.sqlite.org/session/sqlite3session_attach.html), "Special sqlite_stat1 Handling", read on 2027-01-01.

[^sqlite-fknoaction]: SQLite, [Flags for sqlite3changeset_apply_v2](https://www.sqlite.org/session/c_changesetapply_fknoaction.html), `SQLITE_CHANGESETAPPLY_FKNOACTION`, read on 2027-01-01.

[^sqlite-security]: SQLite, [Defense Against The Dark Arts](https://www.sqlite.org/security.html), sections 1.1 and 1.2, read on 2027-01-01.

[^dolt-merges]: [Merges](https://www.dolthub.com/docs/sql-reference/version-control/merges), read 2026-12-25.

[^pijul-unrecord]: [`pijul unrecord`](https://pijul.org/manual/reference/unrecord.html), read 2026-12-28.

[^uuid]: [Identify rows by a UUIDv7 key](decision-identify-rows-by-uuidv7.md)

[^inverses]: [Store each patch's inverse in it](decision-store-inverses-in-patches.md)

[^sqlite-tables]: [Database options](reference-database-options.md), "What the session extension records"
