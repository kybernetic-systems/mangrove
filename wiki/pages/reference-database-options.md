---
description: How SQLite, Dolt, a database of our own and three other candidates meet Mangrove's needs
aliases:
  - Database options
  - SQLite
  - Dolt
  - Session extension
---

# Database options

What Mangrove's database could be built on, and how each option meets Mangrove's needs. The three main options are SQLite with a patch layer of our own, Dolt, and a database of our own. SQLite stores data in an open, documented format, depends on no company, and is expected to run inside the app on every platform: it built for Android with its session extension, and iOS is untried. It records changes to data but not schema changes, and its notion of a conflict differs from Mangrove's. Dolt has version control built in, but it's a Go program with no documented way to run inside a non-Go app or on a phone. The comparison was made for [#62](https://github.com/kybernetic-systems/mangrove/issues/62).

## Summary

| Need                                  | SQLite with our own patch layer                             | Dolt                                                                    | A database of our own         |
| ------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------- |
| SQL                                   | Yes, with a limited `ALTER TABLE`                           | Yes, compatible with MySQL                                              | To be built                   |
| A patch for each changing transaction | Yes, for data; schema changes aren't recorded               | A commit per transaction by a setting, but a commit is a snapshot       | To be built                   |
| Inverting a patch                     | Yes, for changesets                                         | A commit can be reverted                                                | To be built                   |
| Choosing which patches a copy has     | Our layer decides                                           | Shallow clones, cherry-picks and reverts                                | To be built                   |
| Conflicts left to people              | Yes, through a handler                                      | Yes, through conflict tables                                            | To be built                   |
| History readable with read access     | Our layer decides: SQLite has no users or grants            | The log is in system tables; whether grants limit them isn't documented | To be built                   |
| Runs inside the app on every platform | Expected: built for Android, untried on iOS                 | Not documented                                                          | Depends on what it's built on |
| An open, documented format            | Yes, for the data; the patch log's format is ours to design | Not documented for other readers                                        | To be designed                |
| Independent of any company            | Yes                                                         | Sends usage metrics to DoltHub unless turned off                        | Yes                           |
| Compatible with the GPL, version 3    | Public domain                                               | Apache 2.0: with GPLv3, not GPLv2                                       | Ours                          |
| What we'd build                       | The patch log, schema patches, dependencies, access, sync   | A way to run it everywhere, or a server                                 | Everything                    |

## SQLite with a patch layer of our own

SQLite would hold each copy's current state. Mangrove would record each transaction that changes it as a patch, starting from SQLite's session extension, and keep its own log of patches.

### What SQLite offers

- **Platforms:** SQLite is on every Android device, every iPhone and iOS device, every Mac and every Windows 10 or 11 installation.[^deployed] Those are the operating systems' own copies, built without the session extension, so Mangrove would bundle its own. The experiment's program, with a bundled SQLite and the session extension, ran on Linux and built for Android on ARM64; it wasn't run on a phone, and iOS can't be built on Linux.[^experiment]
- **Format:** the file format is documented, and has been used by every release since SQLite 3.0.0 in 2004.[^format] The developers intend to support SQLite through 2050, and promise to keep the file format backwards compatible.[^lts] The US Library of Congress recommends it as a storage format for datasets.[^loc]
- **Licence:** SQLite is in the public domain and "does not require a license".[^copyright]
- **Independence:** it has no server: the program reads and writes the database file directly.[^serverless]
- **Access:** SQLite has no `GRANT` or `REVOKE`. The only permissions are those of the file.[^omitted]
- **Schema changes:** `ALTER TABLE` can rename a table or a column, and add or drop a column. Other changes rebuild the table, in a transaction.[^altertable] In the experiment, an `ALTER TABLE` rolled back with its transaction.[^experiment]

### What the session extension records

The session extension is part of SQLite's source, but it's off by default, and has to be compiled in.[^session-build] The Rust crate `rusqlite` turns it on with its `session` feature.[^rusqlite]

- **Changesets and patchsets:** a changeset records every inserted row, every value of a deleted row, and the old and new values of each changed field. A patchset leaves out the old values, so it's smaller, but it can't be inverted, and conflicts over old values aren't detected when it's applied.[^session-formats][^patchset]
- **Inverting:** inverting a changeset turns inserts into deletes, deletes into inserts, and swaps each update's old and new values.[^invert]
- **Limits:** it only records tables with a declared primary key, ignores rows whose primary key contains a `NULL`, and doesn't record virtual tables.[^session-limits] A change that's made and then undone within one session isn't recorded at all.[^session-construction]
- **Tables that don't match:** a changeset is applied only to a table with the same name and primary key columns, and at least as many columns. Changes to any other table are skipped, with a warning in SQLite's log but no error.[^session-limits][^apply] So a copy that has added a column still accepts older changes, but a copy without a new column drops the changes that use it.

### How it reports conflicts

When a changeset is applied, SQLite calls a conflict handler for each problem it finds, and the handler chooses to omit the change, replace the row or abort. It doesn't resolve conflicts on its own.[^apply][^conflict-actions]

| Conflict      | When it happens                                                                     |
| ------------- | ----------------------------------------------------------------------------------- |
| `DATA`        | The row to update or delete exists, but a field doesn't hold the expected old value |
| `NOTFOUND`    | The row to update or delete doesn't exist                                           |
| `CONFLICT`    | An insert would duplicate a primary key                                             |
| `CONSTRAINT`  | Any other constraint fails, such as `UNIQUE`, `CHECK` or `NOT NULL`                 |
| `FOREIGN_KEY` | Foreign keys are on, and the result breaks them                                     |

Source: SQLite's conflict constants.[^conflicts] A foreign key conflict is reported once, before the changes are committed. Omitting it commits the changes, including those that break the foreign key.[^apply] Its rebaser, for rebasing a changeset after conflicts, is experimental.[^rebaser]

### What the experiment showed

Two copies of a small task list were changed in different ways, then each applied the other's changeset, with a handler that omitted every conflict.[^experiment] All the results are for changesets. [How Mangrove keeps history](explanation-history-and-conflicts.md) defines when changes are free of conflict.

| Change on A, change on B                          | SQLite reported, each way    | Copies equal afterwards             | In Mangrove's terms            |
| ------------------------------------------------- | ---------------------------- | ----------------------------------- | ------------------------------ |
| Different values in the same cell                 | `DATA`, `DATA`               | No                                  | Ambiguous                      |
| Different cells in the same row                   | Nothing                      | Yes                                 | Free of conflict               |
| The same change on both                           | `DATA`, `DATA`               | Yes                                 | Free of conflict, but reported |
| Inserts with different keys                       | Nothing                      | Yes                                 | Free of conflict               |
| Inserts with the same key                         | `CONFLICT`, `CONFLICT`       | No                                  | Ambiguous                      |
| Inserts that break a `UNIQUE` constraint together | `CONSTRAINT`, `CONSTRAINT`   | No                                  | Invalid together               |
| An update and a delete of one row                 | `DATA`, `NOTFOUND`           | No                                  | Ambiguous                      |
| Two deletes of one row                            | `NOTFOUND`, `NOTFOUND`       | Yes                                 | Free of conflict, but reported |
| A child row inserted, its parent deleted          | `FOREIGN_KEY`, `FOREIGN_KEY` | Yes, both with a broken foreign key | Invalid together               |

Five more results:

- **A read-only transaction** recorded no changes.
- **Inverting** a changeset of an update, a delete and an insert, then applying the inverse, returned the copy to where it started. Inverting a patchset failed with `SQLITE_CORRUPT`.
- **A schema change** recorded nothing. A's `ALTER TABLE` added a column, and its next insert was recorded. Applied to B, which didn't have the column, the insert was skipped, with no conflict and no error.
- **Rolling back** a transaction with an `ALTER TABLE` in it left the table as it was.
- **UUIDv7 keys,** tried on 2027-01-01 in a `WITHOUT ROWID` table with a 16-byte `BLOB` key and a `UNIQUE` title: the session extension recorded and inverted changes to it. Two inserts with different keys and the same title gave `CONSTRAINT`, inserts with different titles merged cleanly, and only an insert with a key already present gave `CONFLICT`.

So SQLite reports both kinds of conflict, ambiguity and invalid states, and leaves them to a handler. But it reports some pairs that end in the same state, and it misses a schema change and the changes that depend on it. A handler that omits a foreign key conflict commits an invalid state.

### What we'd build

- **The patch log:** which patches each copy has, who made them, and their metadata, in a format we design and document.
- **Schema patches:** recording schema changes ourselves, and applying them before the patches that depend on them.
- **Dependencies:** which patches depend on which, so that a copy can choose patches safely. [Patch theory](explanation-patch-theory.md) explains how they could work for tables.
- **Conflicts in Mangrove's terms:** telling a real conflict from a pair that ends in the same state, and having a person resolve each conflict, with a patch, before the copy integrates it.[^resolve-first]
- **Access:** who can read and change what, and who can read the history.
- **Sync** between copies.

## Dolt

Dolt is a SQL database with version control, written in Go.[^dolt-arch]

- **How it runs:** as a command-line tool, as a server compatible with MySQL, or inside a Go program through its driver.[^dolt-readme][^dolt-driver] No C library or other way to embed it in a non-Go program is documented. Its architecture page says it could have worked like SQLite, as a library, but the team preferred the server model of Postgres and MySQL.[^dolt-arch]
- **Platforms:** it installs on Linux, macOS and Windows.[^dolt-install] Android and iOS aren't mentioned.
- **Storage:** a commit graph of prolly trees, content-addressed B-trees, stored as chunks.[^dolt-storage][^dolt-blocks] A commit stores the root hash of the whole database, so it's a snapshot rather than a patch.[^dolt-commits] The block store's format is described at a high level, but not as a format for other programs to read.[^dolt-blocks]
- **Commits:** a Dolt commit is separate from a SQL transaction, and is made explicitly. A server setting, off by default, makes every transaction a Dolt commit.[^dolt-readme][^dolt-config]
- **Merges:** conflicts in data go to conflict tables, and must be resolved before committing. Constraint violations from a merge go to their own tables. Schema conflicts stop the merge, and are resolved by taking a whole table from one side.[^dolt-merges]
- **Choosing commits:** a clone can be shallow, but there's no documented way to clone some tables only. Commits can be cherry-picked and reverted.[^dolt-faq][^dolt-procs]
- **History and access:** the log and diffs are system tables.[^dolt-tables] Grants work on databases and tables, not columns, and version control functions aren't checked against them yet.[^dolt-access] Whether table grants limit who can read the log and diffs isn't documented.
- **Independence:** Dolt sends anonymous usage metrics to DoltHub unless they're turned off.[^dolt-faq] Remotes can be directories, Git servers, cloud storage or SSH, so DoltHub isn't required.[^dolt-remotes]
- **Licence:** Apache 2.0.[^dolt-license] Apache 2.0 code can be included in GPLv3 projects, but the FSF has never considered it compatible with GPLv2.[^apache-gpl] Mangrove's code is under the AGPL, version 3, which lets it be combined with code under the GPL, version 3.[^agpl-13]
- **Maturity:** actively maintained, with several releases in the month before it was read, the latest being 2.9.1.[^dolt-releases]

## A database of our own

A database of our own would fit patch theory exactly, but everything would have to be built, including SQL. Two parts that exist:

- **Pijul's library, `libpijul`:** licensed GPL-2.0-or-later.[^libpijul-licence] The documentation of its version 0.12.2 describes patches as inserted and deleted lines between versions of a file, and file moves. The documentation of its 1.0 betas doesn't describe the model, and failed to build for the latest, 1.0.0-beta.11.[^libpijul] Its storage, Sanakirja, provides transactional, copy-on-write B-trees on disk.[^sanakirja]
- **A SQL parser,** for reading SQL into something our patches can represent.

## Other candidates

- **cr-sqlite** adds CRDTs to SQLite, for multi-master replication, and its documentation says it supports peer-to-peer syncing. It resolves merge conflicts automatically, with "no options for manual merging", so it conflicts with [leaving conflict resolution to people](decision-people-resolve-conflicts.md). It's MIT-licensed. Its latest release, 0.16.3, is from January 2024, though its repository changed in August 2026.[^cr-sqlite]
- **libSQL** is derived from SQLite, and inherits its single writer. It has embedded replicas, copies inside an app that sync from a primary, and its user guide says replicas delegate writes to a primary node. It has no version history, and no way to merge offline writes was found. It's MIT-licensed, and its repository changed in December 2026.[^libsql]
- **TerminusDB** has branches, merges and diffs, but stores JSON documents in a graph, queried with WOQL and GraphQL rather than SQL. It runs as a server. It's Apache-2.0-licensed, and released 12.0.9 in October 2026.[^terminus]

## Repeating the experiment

1. Make a Rust project, and add `rusqlite` 0.44.0 with the `bundled` and `session` features. The experiment used SQLite 3.55.0.
2. Create two in-memory databases with the same schema: a `people` table, and a `tasks` table with an integer primary key, a unique, required `title`, an `assignee` that references `people`, and a `priority`. Turn on foreign keys, and add the same rows to both.
3. For each pair, record a change on each copy in a session, inside one transaction, and take its changeset.
4. Apply each copy's changeset to the other, with a conflict handler that notes each conflict and returns `SQLITE_CHANGESET_OMIT`. Then compare the two copies, and run `PRAGMA foreign_key_check` on each.
5. For a read-only transaction, record a `SELECT` in a session, and count the changes in its changeset.
6. For inverting, record an update, a delete and an insert in one transaction, then apply the changeset's inverse to the same copy and compare it with how it started. Then record a delete as a patchset, and invert it.
7. For a schema change, record an `ALTER TABLE … ADD COLUMN` on A in one session, then an insert that uses the new column in another, and apply both to B.
8. For rolling back, run an `ALTER TABLE … ADD COLUMN` in a transaction, roll it back, and count the table's columns.
9. For UUIDv7 keys, create a `WITHOUT ROWID` table with a `BLOB` primary key and a `UNIQUE` title, generate keys with `now_v7` from the `uuid` crate, version 1.30.1, and repeat steps 3 and 4 for inserts with the same title, with different titles and with the same key, then invert an update.
10. To build for Android, add the target `aarch64-linux-android` with `rustup`, and point Cargo's linker and the C compiler for that target at the Android NDK's `clang`.

## Still open

- How schema patches, dependencies and Mangrove's conflicts would be recorded on top of SQLite: [Patch theory](explanation-patch-theory.md#still-open) lists what's still open.
- Whether the session extension runs on Android phones and builds for iOS inside a Tauri app. It built for Android, but wasn't run there.
- Whether Dolt runs schema changes inside transactions.
- Turso's newer database, which its team describes as having offline sync, wasn't looked at: it's in beta.[^libsql]

[^deployed]: [Most widely deployed and used database engine](https://www.sqlite.org/mostdeployed.html), read 2026-12-26.

[^format]: [Database file format](https://www.sqlite.org/fileformat2.html), introduction, read 2026-12-25.

[^lts]: [Long-term support](https://www.sqlite.org/lts.html), read 2026-12-25.

[^loc]: [LoC recommended storage format](https://www.sqlite.org/locrsf.html), "Overview", read 2026-12-25.

[^copyright]: [SQLite copyright](https://www.sqlite.org/copyright.html), "Warranty of Title", read 2026-12-25.

[^session-build]: [The session extension](https://www.sqlite.org/sessionintro.html), "Obtaining the session extension", read 2026-12-25.

[^session-formats]: [The session extension](https://www.sqlite.org/sessionintro.html), "Changesets and patchsets", read 2026-12-25.

[^session-limits]: [The session extension](https://www.sqlite.org/sessionintro.html), "Limitations", read 2026-12-25.

[^session-construction]: [The session extension](https://www.sqlite.org/sessionintro.html), "Changeset construction", read 2026-12-25.

[^patchset]: [`sqlite3session_patchset`](https://www.sqlite.org/session/sqlite3session_patchset.html), read 2026-12-25.

[^invert]: [`sqlite3changeset_invert`](https://www.sqlite.org/session/sqlite3changeset_invert.html), read 2026-12-25.

[^apply]: [`sqlite3changeset_apply`](https://www.sqlite.org/session/sqlite3changeset_apply.html), read 2026-12-25.

[^conflict-actions]: [Constants returned by the conflict handler](https://www.sqlite.org/session/c_changeset_abort.html), read 2026-12-25.

[^conflicts]: [Constants passed to the conflict handler](https://www.sqlite.org/session/c_changeset_conflict.html), read 2026-12-25.

[^rebaser]: [`sqlite3rebaser_create`](https://www.sqlite.org/session/sqlite3rebaser_create.html), read 2026-12-25.

[^experiment]: An experiment run on 2026-12-26, on Linux, with `rusqlite` 0.44.0 and SQLite 3.55.0, as described under "Repeating the experiment". The Android build used NDK 30.

[^resolve-first]: [Resolve conflicts before integrating them](decision-resolve-conflicts-before-integrating.md)

[^serverless]: [SQLite is serverless](https://www.sqlite.org/serverless.html), read 2026-12-26.

[^omitted]: [SQL features that SQLite does not implement](https://www.sqlite.org/omitted.html), "GRANT and REVOKE", read 2026-12-26.

[^altertable]: [ALTER TABLE](https://www.sqlite.org/lang_altertable.html), "Overview" and "Making other kinds of table schema changes", read 2026-12-26.

[^rusqlite]: `rusqlite` 0.44.0's `Cargo.toml`, its `session` feature, read through Cargo on 2026-12-26.

[^dolt-arch]: [Dolt architecture](https://www.dolthub.com/docs/architecture/architecture), "Noms" and "Concurrent access", read 2026-12-25.

[^dolt-readme]: [Dolt's README](https://github.com/dolthub/dolt), read 2026-12-25.

[^dolt-driver]: [Dolt database driver](https://github.com/dolthub/driver), read 2026-12-25.

[^dolt-install]: [Installation](https://www.dolthub.com/docs/introduction/installation), read 2026-12-25.

[^dolt-storage]: [Storage engine](https://www.dolthub.com/docs/architecture/storage-engine), read 2026-12-25.

[^dolt-blocks]: [Block store](https://www.dolthub.com/docs/architecture/storage-engine/block-store), read 2026-12-25.

[^dolt-commits]: [Commits](https://www.dolthub.com/docs/concepts/dolt/git/commits), read 2026-12-25.

[^dolt-config]: [Server configuration](https://www.dolthub.com/docs/sql-reference/server/configuration), `dolt_transaction_commit`, read 2026-12-25.

[^dolt-merges]: [Merges](https://www.dolthub.com/docs/sql-reference/version-control/merges), read 2026-12-25.

[^dolt-faq]: [FAQ](https://www.dolthub.com/docs/other/faq), read 2026-12-25.

[^dolt-procs]: [Dolt SQL procedures](https://www.dolthub.com/docs/sql-reference/version-control/dolt-sql-procedures), read 2026-12-25.

[^dolt-tables]: [Dolt system tables](https://www.dolthub.com/docs/sql-reference/version-control/dolt-system-tables), read 2026-12-25.

[^dolt-access]: [Access management](https://www.dolthub.com/docs/sql-reference/server/access-management), read 2026-12-25.

[^dolt-remotes]: [Remotes](https://www.dolthub.com/docs/sql-reference/version-control/remotes), read 2026-12-25.

[^dolt-license]: [Dolt's licence](https://github.com/dolthub/dolt/blob/main/LICENSE), read 2026-12-25.

[^apache-gpl]: [Apache License v2.0 and GPL compatibility](https://www.apache.org/licenses/GPL-compatibility.html), read 2026-12-26.

[^dolt-releases]: [Dolt's releases](https://github.com/dolthub/dolt/releases), read 2026-12-25.

[^libpijul-licence]: crates.io's entry for `libpijul`, read through `cargo info libpijul` on 2026-12-25.

[^libpijul]: [`libpijul` on docs.rs](https://docs.rs/libpijul), read 2026-12-25.

[^sanakirja]: [`sanakirja` on docs.rs](https://docs.rs/sanakirja), read 2026-12-25.

[^cr-sqlite]: [cr-sqlite](https://github.com/vlcn-io/cr-sqlite) and [its documentation](https://vlcn.io/docs), read 2026-12-25; its licence, latest release and last change from GitHub's API on 2026-12-26.

[^libsql]: [libSQL](https://github.com/tursodatabase/libsql) and its [user guide](https://github.com/tursodatabase/libsql/blob/main/docs/USER_GUIDE.md), read 2026-12-25; its licence and last change from GitHub's API on 2026-12-26.

[^terminus]: [TerminusDB explanation](https://terminusdb.com/docs/terminusdb-explanation/) and [TerminusDB on GitHub](https://github.com/terminusdb/terminusdb), read 2026-12-25; its licence and latest release from GitHub's API on 2026-12-26.

[^agpl-13]: [GNU Affero General Public License, version 3](../../LICENSE), section 13.
