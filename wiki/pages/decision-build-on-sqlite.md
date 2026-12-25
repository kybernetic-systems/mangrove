---
description: Each copy's data lives in SQLite, and Mangrove records patches in a layer of its own
date: 2026-12-26
deciders:
  - Aadit Shah
aliases:
  - SQLite
  - Database foundation
---

# Build Mangrove's database on SQLite

Mangrove builds its database on SQLite, with a patch layer of its own: SQLite holds each copy's data, and Mangrove records, exchanges and integrates the patches.

## Context

Mangrove is a version-controlled relational database that applies patch theory to data. A new database built for that would be a project in itself, so [#62](https://github.com/kybernetic-systems/mangrove/issues/62) compared building on SQLite, building on Dolt, and building our own. The comparison, its sources and an experiment with SQLite's session extension are in [Database options](reference-database-options.md).

[Mangrove is about ownership](explanation-mangrove.md): people own their data, its schema and the infrastructure it runs on. So beyond SQL, patches and conflicts, the comparison asked whether each option runs inside the app on every platform, keeps data in an open format, and depends on no company. [People resolve conflicts](decision-people-resolve-conflicts.md), so the database has to report conflicts rather than resolve them.

## Options

1. **SQLite, with a patch layer of our own.**
   - Pros: it's a library inside the app, and built with its session extension for Android as well as Linux. Its file format is documented, its developers intend to support it through 2050, and the Library of Congress recommends it. It's in the public domain, and depends on no company. Its session extension records each transaction's changes to data, can invert them, and reports conflicts to a handler instead of resolving them.
   - Cons: it hasn't been run on a phone or built for iOS. It has no users or grants. It doesn't record schema changes, and skips changes to a table whose schema differs, with only a log warning. Its conflicts don't match Mangrove's: it reports some pairs of changes that end in the same state, and omitting a foreign key conflict commits an invalid state. We build the patch log, schema patches, dependencies, access and sync.
2. **Dolt.**
   - Pros: version control, merges, conflict tables and constraint violations are built in, and it's actively maintained.
   - Cons: it's a Go program with no documented way to run inside a non-Go app, and Android and iOS aren't mentioned. Its storage format isn't documented for other programs to read. A commit is a snapshot rather than a patch. It sends usage metrics to DoltHub unless they're turned off. Its Apache 2.0 licence is compatible with GPLv3 but not GPLv2.
3. **A database of our own.**
   - Pros: it could fit patch theory exactly, with a format designed for it.
   - Cons: everything has to be built, including SQL. Pijul's library models lines of text in files, not rows, and is still a beta.

## Decision

Option 1. Of the three, it's the only one that keeps data in an open format, depends on no company and is expected to run inside the app on every platform. The work it leaves is the part that's specific to Mangrove anyway: patches, dependencies, conflicts and access.

This decides where each copy's data lives. How the patch layer records patches is left open: the session extension is where it starts, and [#61](https://github.com/kybernetic-systems/mangrove/issues/61) may change that.

## Consequences

- People can read their data with any program that reads SQLite. The patch log's format is still to be designed, and documented, so the history is open too.
- Mangrove records schema changes as patches itself, and applies them before the patches that depend on them.
- Mangrove decides for itself what counts as a conflict, using what SQLite reports as a starting point, and holds back changes that would leave an invalid state. How is researched in [#61](https://github.com/kybernetic-systems/mangrove/issues/61).
- Whether patches can be inverted, which decides between changesets and patchsets, is researched in [#63](https://github.com/kybernetic-systems/mangrove/issues/63).
- Mangrove provides access control itself, since SQLite has none.
- Running the session extension on an Android phone and building it for iOS inside Tauri are early steps of the first version. If either fails, this decision is revisited.
