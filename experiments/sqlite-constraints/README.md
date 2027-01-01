# Which constraints SQLite enforces

This experiment tests which constraints SQLite enforces on every statement, and which it can be made to skip, in rusqlite 0.44.0's bundled build of SQLite. Mangrove doesn't depend on SQLite yet, so the results hold for Mangrove only if it adopts a build with the same compile options. [Patch theory](../../wiki/pages/explanation-patch-theory.md) relies on it: a state that breaks a constraint SQLite always enforces can't be stored, so a conflicting merge has to be worked out before it's written.

## The claim, and what would show it wrong

The claim has two parts, one for each way Mangrove writes:

- **Statements:** a plain `INSERT` or `UPDATE`, with no conflict clause on the statement or the table, never stores a row that breaks a `NOT NULL` or `UNIQUE` constraint, or a `PRIMARY KEY` in a `WITHOUT ROWID` or `STRICT` table. It fails instead, even with the pragmas that turn off foreign keys and `CHECK` constraints.
- **Changesets,** the way merges are applied: a change that would break such a constraint is reported to the conflict handler, as `SQLITE_CHANGESET_CONFLICT` when an insert duplicates a primary key, and as `SQLITE_CHANGESET_CONSTRAINT` for the others. A change that breaks a foreign key is reported once for the whole changeset, as `SQLITE_CHANGESET_FOREIGN_KEY`, with a count of broken keys but not the rows. Whether a reported change is stored depends on what the handler returns.

Any such statement that stores a duplicate key, a duplicate unique value or a `NULL` in a `NOT NULL` column, or any such change stored without a report, would show the claim wrong. The program tries each statement with `INSERT` and `UPDATE`, and applies changesets whose inserts and deletes clash with local rows. It applies no changeset `UPDATE`, and never answers a conflict with `ABORT`.

What it found limits the claim in these ways, each tested:

- **Conflict clauses resolve a violation silently.** `OR IGNORE` skips the row, and `OR REPLACE` deletes the row it clashes with, with no error, and so does an upsert, which updates the existing row. A clause declared on the table, such as `UNIQUE ON CONFLICT REPLACE`, applies to every plain statement too, and to changesets: applying one then deletes the local row, or drops the incoming one, and calls no conflict handler. The stored state meets the constraint, but nothing reports the clash.
- **Triggers and foreign key actions resolve a clash silently too.** A trigger that ignores a clashing insert drops an incoming change with no report. A changeset that deletes a parent cascades to local children under `ON DELETE CASCADE`, with no report, unless the changeset is applied with the flag `SQLITE_CHANGESETAPPLY_FKNOACTION`, which makes every foreign key act as `NO ACTION`, as [SQLite's apply flags](https://www.sqlite.org/session/c_changesetapply_fknoaction.html) say.
- **The handler's answer decides.** Replacing a primary key conflict replaces the local row.
- **Omitting a foreign key conflict commits it.** When the handler returns `SQLITE_CHANGESET_OMIT` for a `FOREIGN_KEY` conflict, the changes are committed with the broken foreign key, even with foreign keys on, as [SQLite's conflict constants](https://www.sqlite.org/session/c_changeset_conflict.html) say.
- **`NULL` keys in rowid tables.** A rowid table that isn't `STRICT` accepts `NULL` in a `PRIMARY KEY` column other than an `INTEGER PRIMARY KEY`, so two rows can both have a `NULL` key. SQLite's page on [`CREATE TABLE`](https://www.sqlite.org/lang_createtable.html) calls this a bug in early versions, kept because fixing it "might break legacy applications". The same page treats `NULL`s as distinct for `UNIQUE`, so a natural key with a nullable column can be stored twice. The session extension doesn't record a change to a row with a `NULL` key, so such a row is never merged. Mangrove's tables are keyed by a UUIDv7 in `WITHOUT ROWID` tables, which reject a `NULL` key.
- **Editing the schema.** With `PRAGMA writable_schema` on, a connection can rewrite a table's declaration over rows that break it, such as adding `NOT NULL` to a column that holds a `NULL`. Only `PRAGMA integrity_check` then finds the row. The `SQLITE_DBCONFIG_DEFENSIVE` setting stops this, but rusqlite's connections start with it off.
- **Other builds, bugs and corruption.** The claim is about what this build writes. A database file made elsewhere, such as by a peer's own build, can hold anything, and a bug or a damaged file can break any constraint. No experiment can try every statement, so a match supports the claim rather than proving it.

## How to run it

With Rust installed, run:

```sh
experiments/sqlite-constraints/run.sh
```

It builds and runs the program in `src/main.rs` against the versions in `Cargo.lock`, with `LIBSQLITE3_FLAGS` cleared so the runner's settings can't change the build, on in-memory databases, and compares the output with `expected.txt`, which holds the results recorded below. It prints "Same results as recorded." when they match, and the difference otherwise.

## What it found

Recorded on 2027-01-01, with rusqlite 0.44.0's bundled SQLite 3.55.0, repeating and extending a test first run with the `sqlite3` shell on 2026-12-28 for [#76](https://github.com/kybernetic-systems/mangrove/pull/76). The shell test isn't kept: its results for the shell's build are in #76.

- **Foreign keys** are on when a connection opens, because the bundled build sets `SQLITE_DEFAULT_FOREIGN_KEYS`, so a broken one is rejected. With `PRAGMA foreign_keys = OFF`, a broken one is stored, and `PRAGMA foreign_key_check` finds it. The `sqlite3` shell starts with them off.
- **`CHECK`** constraints are enforced, but `PRAGMA ignore_check_constraints` turns them off.
- **`PRIMARY KEY`, `UNIQUE` and `NOT NULL`** are enforced on every plain `INSERT` and `UPDATE` tried, even with both pragmas on: a duplicate key, a duplicate unique value and a `NULL`, by insert and by update, and a duplicate key in `WITHOUT ROWID` and `STRICT` tables. `OR IGNORE` skips the row, `OR REPLACE` and `UPDATE OR REPLACE` delete the row they clash with, an upsert updates the existing row, and `NOT NULL ON CONFLICT REPLACE` stores the column's default, or rejects the `NULL` when there's none. None of them stores a row that breaks the constraint.
- **A `TEXT PRIMARY KEY`** accepts two `NULL` keys in a rowid table. A `WITHOUT ROWID` table and a `STRICT` table each reject a `NULL` key.
- **Editing the schema** stored a `NOT NULL` declaration over a `NULL`, which `integrity_check` reported as "NULL value in loose.name". With defensive mode on, the edit failed with "table sqlite_master may not be modified".
- **Changesets:** a changeset insert that clashed with a local `UNIQUE` value was reported as `SQLITE_CHANGESET_CONSTRAINT`, and omitting it kept the local row. With `UNIQUE ON CONFLICT REPLACE` on the table, no conflict was reported and the local row was replaced. With `UNIQUE ON CONFLICT IGNORE`, no conflict was reported and the incoming row was dropped. A changeset that broke a foreign key, with foreign keys on, was reported as `SQLITE_CHANGESET_FOREIGN_KEY`, and omitting it committed the row with its broken foreign key. A changeset insert that duplicated a local primary key was reported as `SQLITE_CHANGESET_CONFLICT`: omitting it kept the local row, and replacing it replaced the local row. With a trigger that ignores clashing inserts, no conflict was reported and the incoming row was dropped. A changeset that deleted a parent removed its local child under `ON DELETE CASCADE`, with no conflict reported. An insert with a `NULL` key made an empty changeset.
