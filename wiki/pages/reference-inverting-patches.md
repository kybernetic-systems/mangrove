---
description: How patches could be inverted, what each way stores and costs, and what happens to deleted data
aliases:
  - Invertible patches
  - Invertible transactions
  - Undo
  - Revert
  - Erasure
---

# Inverting patches

A patch can be inverted when Mangrove can work out the patch that undoes it, which needs what the patch replaced. There are four ways to get it. A patch can store its inverse, as SQLite's changesets do, which makes a large delete as big as the insert that added the rows. It can store only what's new, as patchsets do, which is smallest but detects no changed cells and needs a replay of the history to undo. It can refer to the patches whose values it replaces, as Pijul and Automerge do, which stays small only with short references, and isn't built on SQLite. Or it can't be inverted at all. Mangrove stores each patch's inverse in it, as changesets do,[^inverses] and lets each user decide whether to keep snapshots and prune the patches before them.[^snapshots]

Every inverse of a patch that replaces values is partial: it applies only while the data still holds what its patch left, so undoing a patch that later patches changed is a conflict, and an inverse that applies cleanly can still leave wrong data behind, in work that read what it undid. Who can read deleted data doesn't depend on inverses, because a history keeps a row's values in the patch that inserted it, until that patch is pruned.

## What inverses are for

- **Switching branches.** To switch from branch A to branch B, a copy undoes the patches only A has and applies the patches only B has, in one transaction.[^inverses] Our analysis: no patch both branches have can depend on one only A has, because a branch holds every patch its patches depend on. But the copy may have applied shared patches after A's, so it undoes its latest patches, newest first, back to A's first, then re-applies the shared ones and applies B's. The inverse of the latest patch always applies, if the patch recorded everything it did,[^jacobson-p4] so the undoing never meets the conflicts in [Undoing after later changes](#undoing-after-later-changes). Re-applying and applying can conflict like any merge.
- **Undoing a patch long after it was made,** by applying its inverse as a new patch. In version 2.5, `darcs rollback` recorded a new patch reversing the selected changes. In version 2.18.6, it applies their inverse to the working tree for the user to record.[^darcs-rollback] Dolt's revert makes a new commit that reverses the changes in the commits given.[^dolt-revert]
- **Leaving a patch out of a copy,** or removing it from one. Pijul removes a change only together with every change that depends on it.[^pijul-unrecord] Darcs' `obliterate` removes patches from the local repository only.[^darcs-man]
- **Seeing what a patch replaced,** for auditing. A changeset shows the old and new values of each changed field, which a patchset doesn't.[^sqlite-intro]
- **Merging,** in Darcs, which requires every patch to have an inverse: to merge, it inverts one patch and commutes the inverse with the other.[^darcs-theory] Two Darcs patches conflict when one's inverse and the other can't be commuted.[^jacobson-p7] In our analysis, Mangrove doesn't need inverses to merge, because its rows are identified by a key made when they're inserted, so a patch names what it changes without depending on its position.[^uuid][^patch-theory-rows]

## What an inverse needs

- **What the patch replaced.** Darcs' hunk patch stores its line, its old lines and its new lines, and its inverse swaps the old and new lines.[^darcs-prim] Prakash and Knister's operations store what their inverse needs, such as the character a deletion removed,[^prakash-p11] and so does Sun's editor.[^sun02-p315] Swierstra and Löh's patches record the old contents in their precondition.[^svc-p4]
- **A state it applies to.** An inverse is a partial function: it applies only where its patch could have left the data.[^jacobson-p2] So Darcs' patches form an inverse semigroup, not a group,[^jacobson-p13] and an inverse that can't apply is a conflict.[^svc-p6] Applying the inverse of the latest patch always works.[^jacobson-p4] Undo built on operational transformation, for text, isn't partial in this way: Sun adjusts an inverse past every later insert and delete, so an undo is never refused.[^sun02-p319]
- **Not always an inverse at all.** Angiuli and others argue that demanding inverses, rather than retractions that undo, is "both conceptually questionable and practically problematic".[^hpt] Undo can also hide an operation instead of inverting it,[^yu] or re-run the later work without it.[^brown]

## The options

This page labels what's our analysis, and in the options, an entry without a citation is our analysis.

Our analysis: detecting conflicts and inverting are separate needs. Patch theory's analysis of tables has an update depend on the patch that set the value it replaces,[^patch-theory-rows] so if Mangrove follows it, every option needs a record of which patch set each value, for dependencies and conflicts. Option 3 reuses that record to invert, so its extra cost is the references in each patch, not the record itself.

### 1. Every patch stores its inverse

Each patch holds the old values it replaced, as a changeset does: every value of a deleted row, and the old value of each changed field.[^sqlite-intro] A changeset inverts on its own: inserts become deletes, deletes become inserts, and old and new values swap.[^sqlite-invert]

- **What it makes possible:** undoing a patch from the patch alone, and seeing what it replaced. A copy checks the old values when it applies a changeset, which is how SQLite detects `DATA` conflicts.[^sqlite-apply]
- **Size:** a delete stores every value of every row it deletes. Deleting 1,000 rows gave a changeset as large as the insert that added them: 246,905 bytes for rows of about 250 bytes, and 39,905 bytes for small rows like a task's.[^exp]
- **Deleted data:** a delete carries the deleted values to every copy that takes it.[^sqlite-intro]
- **Conflicts:** found by comparing values, as [Undoing after later changes](#undoing-after-later-changes) shows.[^exp]
- **On SQLite:** the session extension records changesets and inverts them.[^sqlite-invert] Rebasing, which carries one copy's conflict resolutions to other copies, is experimental, and works only on changesets.[^sqlite-rebase]

### 2. Patches store only what's new, and inverses come from the history

Each patch holds only new values, as a patchset does: a delete stores only the primary key, and an update stores only the new values of the fields it changed.[^sqlite-intro] A patchset can't be inverted on its own: inverting one fails.[^sqlite-patchset][^exp]

- **What it makes possible:** undoing, once the old values are found by replaying the earlier patches. Replaying them on a copy and applying the patchset while a session recorded it gave a full changeset, whose inverse took the original copy back to where it was before the patchset.[^exp]
- **Size:** deleting 1,000 rows gave a patchset of 11,012 bytes, the keys alone.[^exp]
- **Deleted data:** a delete carries no deleted values, but the patches that inserted the rows still do.
- **Conflicts:** SQLite detects no `DATA` conflicts when it applies a patchset.[^sqlite-intro] Two patches that change the same cell differently are ambiguous, and Mangrove has a person resolve them,[^resolve] so patchsets alone would miss conflicts Mangrove needs to see.
- **On SQLite:** patchsets can't be inverted or rebased.[^sqlite-patchset][^sqlite-rebase] Rebuilding a version from deltas costs more the longer its chain of deltas, and storing a few versions whole cuts that cost sharply.[^versioning]

### 3. Patches refer to what they replace

[#63](https://github.com/kybernetic-systems/mangrove/issues/63) framed this option as deleting by marking data deleted, as Pijul does. It's broader: each patch names the earlier patches or operations whose values it replaces or deletes, rather than copying the values.

- **Prior art:** Pijul's deletion marks the edges to some content as dead, rather than removing it, and records the flags each edge had before and after. Its inverse is a new change with no content of its own, which depends on the original.[^pijul-theory][^pijul-change] In Automerge, each operation lists the operations it overwrites, by their identifiers, and a delete is only that list.[^automerge-spec] Patch theory's analysis of tables first proposed the same for rows, before option 1 was chosen.[^patch-theory]
- **Two ways to undo a delete:**
  - **3a. Keep deleted rows, marked deleted,** as Pijul keeps dead content in its graph. Undoing a delete unmarks the rows. The cost moves into the copy, which keeps every deleted row. cr-sqlite keeps such markers for deleted rows in its clock tables.[^crsqlite]
  - **3b. Rebuild deleted rows from the patches they refer to:** the insert, and any later updates. That's replay limited to the patches named, so it costs less than option 2's, but more than 3a.
- **What it makes possible:** undoing from a patch and the patches it names, and leaving a patch out, as Pijul does.[^pijul-unrecord]
- **Size:** it depends on how references are written. [Sizes](#sizes) models it: it's close to a patchset's when few patches set the deleted rows' values, and with long hashes it can grow past a changeset's.
- **Conflicts:** found by which patch set a value rather than by the value itself. The two can differ: a cell that goes from A to B and back to A passes a check of values, but not a check of which patch set it. Whether two patches that write the same value conflict is still open in patch theory.[^patch-theory]
- **On SQLite:** SQLite doesn't record which patch set each value, so Mangrove's patch layer would keep it, as it keeps patches.[^sqlite-decision] cr-sqlite keeps a clock row for every cell in SQLite, and its inserts are 2.5 times slower than plain SQLite's.[^crsqlite]

### 4. Patches aren't invertible

Undoing is a new patch that someone writes by hand.

- **What it makes possible:** undoing by hand only, and no leaving a patch out. A hand-written undo is an ordinary patch, with ordinary conflicts.
- **Size and deleted data:** as in option 2.
- **On SQLite:** patchsets, or Mangrove's own format. Patchsets alone miss conflicts, as in option 2, so Mangrove would still keep which patch set each value.

### Other approaches

- **Dolt** stores snapshots and works out a revert when it's needed, by a three-way merge.[^dolt-cli] Conflicts arise when a later commit changed the rows that the reverted commit changed.[^dolt-revert] Dolt detects conflicts on data cell by cell.[^dolt-conflicts]
- **Compensating transactions,** from sagas, undo a transaction by its meaning, such as cancelling a reservation, rather than by restoring old values. A compensation can't simply restore a count of seats, because other transactions could have run in between.[^sagas-p3] Some actions can't be compensated.[^sagas-p14]
- **Hiding undone operations,** as Yu and others do for CRDTs: every operation stays, with a counter of how often it was undone, and the operations that depend on an undone one are hidden with it.[^yu] Logoot-Undo counts the undos and redos of each patch, and how many active patches delete each line, and runs a patch's inverse only when its count crosses a threshold.[^logoot-count] It keeps no deleted lines in its copy: each delete carries the line it deleted.[^logoot-keep] Dolan proved that if every operation of a CRDT can be undone by another operation, and concurrent operations commute, the CRDT behaves like a tuple of counters.[^dolan] That doesn't bind Mangrove, whose inverses are partial[^jacobson-p2] and whose conflicting patches don't commute without a resolution.[^patch-theory-resolving] That's our analysis.
- **Re-running later work:** Brown and Patterson undo by rewinding, repairing and replaying what users did since, recorded as what they meant to do.[^brown] Retro re-runs only the actions that the undone one may have influenced.[^retro]

## Comparison

|                                                | 1. Stores its inverse             | 2. Inverse from history | 3. Refers to what it replaces      | 4. Not invertible |
| ---------------------------------------------- | --------------------------------- | ----------------------- | ---------------------------------- | ----------------- |
| Undo needs                                     | The patch                         | Replaying the history   | The patches it names, or kept rows | A person          |
| Detects a cell changed since                   | By value                          | No                      | By which patch set it              | Not applicable    |
| Large delete, small rows, measured or modelled | 39,905 B                          | 11,012 B                | 12,044 to 181,012 B                | 11,012 B          |
| Deleted values in the delete                   | Yes                               | No                      | No                                 | No                |
| Deleted values in the history                  | Yes                               | Yes                     | Yes                                | Yes               |
| Works with SQLite's tools                      | Changesets, experimental rebasing | Patchsets               | Mangrove's own layer               | Patchsets         |
| Needs a record of which patch set each value   | Not to invert                     | Not to invert           | Yes, to invert                     | No                |

## Sizes

Deleting 1,000 small rows, like a task table's, gave a changeset of 39,905 bytes and a patchset of 11,012 bytes.[^exp] Option 3 wasn't built. A model of its delete, the patchset's keys plus references, gives:[^exp]

| How the deleted rows' values were set                                           | References as 32-byte hashes, listed once | References as small identifiers |
| ------------------------------------------------------------------------------- | ----------------------------------------- | ------------------------------- |
| One patch inserted every row, none updated since                                | 12,044 B                                  | 15,012 B                        |
| 100 patches inserted them, and each row was updated by one of 200 later patches | 24,612 B                                  | 19,012 B                        |
| Every cell of every row was set by its own patch, 5 per row                     | 181,012 B                                 | 31,012 B                        |

So references have to be short. Automerge identifies an operation by a counter and an index into a list of actors, and Kleppmann measured that storing a hash for each of 332,702 changes would take about ten times the size of the whole encoded document.[^automerge-pr] With columnar compression, Automerge 2.0 stores a document's full history with about 30% overhead over its plain text.[^automerge-2]

Stored provenance, which records where each value came from, can grow large. Buneman and others measured it at nearly two-fifths of the database's size after six months of simulated curation. Storing only each transaction's net changes, and only links that can't be inferred from a parent, cut it five to sevenfold.[^provenance] Our analysis: a record of which patch set each value could shrink the same way, with one reference per row and exceptions for the cells that differ, and without it, it could cost more than the patches.

Keeping whole old rows instead, as versioned databases do, costs more again. OrpheusDB makes a new record for every change,[^orpheus] and Decibel "copies complete records on each update", so updating every row grew a 100 GB dataset to 180 GB.[^decibel]

## Undoing after later changes

An inverse applies cleanly only when no later patch changed what it restores. With changesets on SQLite 3.55.0, undoing a patch after a later patch had touched the same rows gave:[^exp]

| What the later patch did                                            | SQLite reported                      |
| ------------------------------------------------------------------- | ------------------------------------ |
| Changed the same cell                                               | `DATA`                               |
| Changed another column of the row                                   | Nothing: the inverse applied cleanly |
| Changed a row the undone patch inserted                             | `DATA`                               |
| Deleted the row                                                     | `NOTFOUND`                           |
| Inserted a row with a key the undone patch deleted                  | `CONFLICT`                           |
| Inserted a child row that refers to a row the undone patch inserted | `FOREIGN_KEY`                        |

SQLite compares only the fields an update changed, which is why a change to another column isn't a conflict.[^sqlite-apply] Inverting twice gave back the same changeset, byte for byte, and a changeset combined with its inverse was empty.[^exp]

### Dependants that wrote

Later patches that wrote the same data are found by these conflicts. Other systems handle them in one of four ways:

- **Refuse:** Prakash and Knister can't undo an operation that can't be moved past a later, conflicting one.[^prakash-p13] Oracle's transaction backout reports an error by default when a later transaction depends on the one being backed out.[^oracle]
- **Undo them too:** Oracle can back out the dependants first,[^oracle] and Pijul removes a change only with its dependants.[^pijul-unrecord]
- **Hide them:** Yu and others hide the dependants of an undone operation, and show them again when it's redone.[^yu]
- **Adjust the inverse past them:** in shared text editors, Ressel and Gunzenhäuser, and Sun, place the inverse right after the operation and transform it past every later one, so it does what was meant in the current state.[^ressel-p134][^sun00-p194] Later operations stay, even one built on the undone operation: from "a", deleting "a" and then inserting "b", undoing the delete gives "ab" or "ba", which Sun calls "equally valid".[^sun00-p197] This works because a character can always be shifted to a new position. Our analysis: a value in a cell has nothing to shift, so it doesn't carry over to updates.

Oracle counts a later transaction as dependent when it changes the same row, or conflicts on a primary or unique key,[^oracle] and tracks foreign keys when they're logged.[^oracle-guide]

### Dependants that read

Later work that only read what a patch wrote isn't found by any of these conflicts. Warp re-runs a query that read data the repair may have changed,[^warp] and Retro re-runs every action the undone one may have influenced, skipping those whose inputs didn't change.[^retro] For example, if a family's budget total was computed from an expense that's undone, the total's patch wrote nothing the inverse restores, so the inverse applies cleanly and the total is wrong. That's our example. Ammann, Jajodia and Liu undo every transaction that read, directly or through others, what a bad transaction wrote, and re-run only those, keeping all other work.[^ammann-p1171] Finding them needs to know what each transaction read, which a log of writes doesn't hold. A log of every read finds them exactly, at a cost in storage. Working read sets out from each kind of transaction and its inputs costs less, but undoes some work that didn't depend on the undone one.[^ammann-p1178]

## What undo means to people

- **Whose action:** Ressel and Gunzenhäuser separate undoing the last step anyone took from undoing your own last step, and only the first returns to an earlier state. They expect most people to undo only their own changes, latest first.[^ressel-p131][^ressel-p132] In Stewen and Kleppmann's local undo, each user undoes their own last operation, even when someone else changed the value since.[^stewen] Warp lets a user undo their own actions, but not start a repair that causes conflicts for other users.[^warp]
- **What undo leads to:** Sun defines undoing an operation as reaching the state the data would be in "if operation Oi had never been performed but all other operations had been performed", which may be a state it was never in.[^sun02-p316]
- **How common it is:** on the most-edited Wikipedia articles, 11% to 37% of edits were reverts.[^logoot-reverts]
- **A mistake or a change:** temporal databases separate when a fact was true from when it was recorded.[^glossary] Snodgrass makes a correction a retroactive modification, whose period of applicability lies in the past, and a change a current one, which applies from now on, and a table with transaction time alone records a correction as an ordinary update.[^snodgrass-corr] SQL:2011 has no separate statement for a correction: users change a row's application time "as errors are discovered or new information is made available", and a system-versioned table keeps the version it replaced.[^sql2011-p35][^sql2011-p39] Our analysis: correcting a mistake changes when a fact was true, and recording a change ends it from now on. An inverse alone says only that a value changed back, not which.
- **Corrections, not erasures:** in an accountant's ledger, "corrections can be made but only by making new entries", and a closed quarter is corrected in the next one.[^helland] In our analysis, an inverse patch is such an entry. Snodgrass's tables with transaction time are append-only, and "compensating transactions are used to correct errors", because changing past states "would prevent secure auditing".[^snodgrass-p421] The GDPR lets incomplete data be completed by a supplementary statement, but that may not be enough where data should be removed.[^finck-p73]
- **What people already saw:** Brown and Patterson accept inconsistencies nobody has seen, and compensate for the ones someone has, by explaining them or apologising.[^brown] Warp queues a conflict for a user who's offline and shows it when they return.[^warp]
- **What can't be undone:** "WARP cannot undo disclosures of private data".[^warp] An inverse of a patch that shared data with someone can't take it back from them, and an action outside the database, such as a message a workflow sent, can at best be compensated, and some can't be.[^sagas-p14]

## Deleted data and erasure

An insert records every value of the new row,[^sqlite-intro] so under every option the history keeps a deleted row's values in the patch that inserted it, and in the patches that updated it, until those patches are pruned. Options 1 and 3 differ only in how the delete is stored: a copy of the values, or a reference to them. So who can read deleted data is decided by who can read the history, and anyone with read access sees the history.[^history]

Erasing data for good is a different operation in every system read:

- **Keeping history that can't be changed:** SQL:2011's system-versioned tables go the other way. Users can't change or delete historical rows, so that the history "cannot be tampered with", and a delete only ends a row's period.[^sql2011-p39] Some institutions must keep history for a time by law.[^sql2011-p38]
- **Vacuuming:** Snodgrass purges old states by entity or by age, which "violates the underlying semantics", because past states reconstructed afterwards differ. So he logs each vacuuming, and asks that its criteria be monotonic.[^snodgrass-vacuum]
- **Rewriting history:** Dolt replays every commit through SQL that removes the data, then collects what's no longer referenced.[^dolt-filter] Datomic's excision removes the data matching a predicate, leaves a record that an excision happened, and can't be undone.[^datomic] XTDB's `ERASE` removes documents for all time.[^xtdb2]
- **Content kept apart from the history:** XTDB's first version kept only a hash of each document in its transaction log, and the documents in a store from which they can be evicted.[^xtdb1] Pijul hashes a change's operations, which include a hash of its contents, so the operations can be downloaded without the contents.[^pijul-partials] Matrix computes an event's content hash over the whole event, then strips the content that isn't needed, then signs, so a redacted event still verifies.[^matrix] Finck recommends keeping personal data off a ledger, linked by a hash, but leaves open whether the hash is still personal data once the data is erased.[^finck-p32]
- **Deleting a key:** encrypting each person's data with its own key, and deleting the key to erase it. The European Data Protection Board warns that encrypted personal data is still personal data, and that encryption is overtaken by time.[^edpb] Hashing doesn't anonymise either: anyone who can guess the input can check its hash, and a salted hash is still personal data.[^finck-p30]
- **Copies others already hold:** rewriting can't reach them. GitHub says data can't be removed from other users' clones.[^github] Darcs warns against removing patches that others already have.[^darcs-man]

Our analysis: erasing and inverting pull against each other. Under option 3, an inverse is built from the patches it names, so erasing their content, or a copy never receiving it because it can't read it, leaves that inverse impossible. Under option 1, every delete holds another copy of the values, which erasing has to reach too.

What the law asks:

- **The GDPR doesn't define erasing.** Neither Article 17 nor its recitals say what erasure is, and regulators accept anonymising data or putting it "beyond use", though the Court of Justice once called erasure destruction.[^finck-p75] A controller that made data public has to take reasonable steps to tell the controllers holding copies that erasure was requested, not erase their copies.[^gdpr17][^dsb]
- **History counts.** The Austrian data protection authority accepted anonymising a record as erasing it, once the record's change history could no longer be reconstructed, and held that erasure needn't be irreversible, as long as neither the controller nor anyone else could restore the link to the person without disproportionate effort.[^dsb]
- **Every peer may answer for it.** A person can ask any joint controller to erase their data, whatever the controllers agreed among themselves, even one that can't, and erasure is effective only when every copy is gone.[^finck-p53][^finck-p77]
- **Erasure has to be designed in.** The European Data Protection Board says the right to erasure must be complied with by design, and technical impossibility doesn't excuse it.[^edpb] Its preferred pattern keeps only a proof of a record's existence in the history, and the data elsewhere, so the data can be erased and the history still verified.[^edpb]

These are guidance and a national decision, not legal advice for Mangrove.

## Snapshots

A snapshot is a copy of the database at one point. SQLite takes one from a live database with `VACUUM INTO`, whose output is "a consistent snapshot of the original database", or with its backup API.[^sqlite-vacuum][^sqlite-backup] Mangrove offers snapshots, pruning and exporting both, and each user decides whether and when to use them: never, snapshots only, snapshots with pruning, or snapshots and old patches kept in a data warehouse.[^snapshots]

- **Going back in time:** load the nearest snapshot and undo or apply a few patches, rather than undoing every patch since. To go back from a snapshot, a copy needs the patches before it, and their inverses.[^snapshots] Storing some versions whole is what makes old versions cheap to recreate.[^versioning]
- **New peers:** a snapshot names the patches it contains, so a new peer can take it instead of every patch, and still depend on those patches. It holds only what the peer may read, which [#70](https://github.com/kybernetic-systems/mangrove/issues/70) researches.[^snapshots]
- **Pruning:** deleting the patches before a snapshot saves space and removes old data. Finck notes that pruning a blockchain doesn't anonymise data, because a node keeps what it needs to rebuild the old state.[^finck-p35] Snodgrass warns that removing old states changes what past states look like afterwards, and logs each removal.[^snodgrass-vacuum] Pruning can keep each patch's identity and delete its contents, as XTDB's first version and Pijul keep content apart from the history,[^xtdb1][^pijul-partials] so later patches can still depend on it.[^snapshots] A changeset applies to the current state, by key and old values, not by replaying history, so a copy that pruned can still take a patch it never received, such as one another copy made before the snapshot.[^sqlite-apply] It can't undo that patch past the snapshot.
- **What pruning costs:** before the point a copy pruned to, it can reach only the states it kept snapshots of, and it can't switch to a branch that split off before that point unless it has a snapshot of that branch.[^snapshots]

Our analysis: because a delete stores the values it deleted, pruning erases a value from a copy only once the value is deleted, a snapshot is taken after the delete, and the delete itself is pruned.

## Schema changes

Our analysis: dropping a table or a column removes its values. Under option 1, its inverse stores every value it dropped. Under option 3, the values stay in the patches that added them, or in the copy as in 3a, and a concurrent update to a dropped cell is found only if the drop names every patch that set a value in the column. Under options 2 and 4, the values are found only by replaying the history. The session extension doesn't record schema changes at all, so Mangrove records them itself.[^sqlite-decision]

## Experiments

The experiments ran on 2026-12-28, with rusqlite 0.44.0 and its bundled SQLite 3.55.0, in memory. To repeat them:

1. Create a table `task` with an integer primary key and four other columns, and tables `parent` and `child`, where `child` has a foreign key to `parent`. Turn on `PRAGMA foreign_keys`. Record each transaction with a session attached to every table.
2. **Size:** insert 1,000 rows with a 200-character note each, update one column of every row, then delete them all. Compare each transaction's changeset and patchset sizes, and invert the delete's patchset. The update gave a changeset of 36,012 bytes and a patchset of 23,012, and inverting the patchset failed with `SQLITE_CORRUPT`. Repeat with 1,000 small rows: a short title, no note.
3. **Rebuilding an inverse:** on copy A, record three patchsets: an insert, an update and a delete. Replay the first two on a new copy B, apply the third while a session records it, invert the recorded changeset, and apply that to A.
4. **Undoing after later changes:** for each case in the table above, record a changeset, make the later change, then apply the changeset's inverse, omitting conflicts, and note the conflict types reported.
5. **Algebra:** invert a changeset twice and compare the bytes, and concatenate a changeset with its inverse.

The model of option 3's delete adds references to the patchset's 11,012 bytes. A row gets one reference for each patch that set a value in it: 1, 2 and 5 in the three cases. The references are either a list of the distinct 32-byte patch hashes, with an index into it for each reference, every index as wide as a varint needs for the largest: 1 byte for up to 128 patches and 2 bytes for up to 16,384, or a 4-byte identifier for each reference.

## What was chosen

- **Option 1:** every patch stores its inverse, as changesets do. Switching branches needs inverses that are local to each patch, and SQLite already records and inverts changesets, and has an experimental rebaser for them. Option 3's smaller deletes don't matter at a family's scale, and snapshots with pruning handle the copies of deleted values.[^inverses]
- **Snapshots and pruning,** with when to use them left to each user's policy.[^snapshots]
- **Rows identified by a UUIDv7 primary key,** which the session extension needs a primary key for, with a natural key, where the data has one, as a unique constraint.[^uuid]

[#83](https://github.com/kybernetic-systems/mangrove/issues/83), which would have measured option 3, was closed as not planned.

## Still open

- What undo means to people: undoing your own last change, or reverting any patch; whether a correction differs from a change; and who may undo whose patches.
- What happens to work that read an undone patch: undo it too, re-run it, flag it to a person, or leave it; and whether patches record what they read, by row or by cell.
- How inverses, snapshots and erasure fit together: [#84](https://github.com/kybernetic-systems/mangrove/issues/84).
- The default policy for snapshots and pruning.[^snapshots]
- How the record of which patch set each value, which dependencies need, is kept, and what it costs: provenance records can cost more than the data.[^provenance]
- How a patch that changes access is inverted.
- Whether a prune leaves a record in the history, as Snodgrass logs each vacuuming.[^snodgrass-vacuum]
- What the inverse of a resolution is. Undoing a resolution brings back the conflict it resolved, which a copy can't hold.[^resolve]
- Whether two people who undo the same patch make one inverse or two. Two inverses that restore the same value would conflict with each other. Logoot-Undo makes one, by counting undos for each patch,[^logoot-count] while in Sun's editor each undo counts, so an even number leaves the operation in place.[^sun00-p196]
- What undoing one of two patches that made the same change does. Ressel and Gunzenhäuser, and Sun, keep a character deleted when one of two concurrent deletes of it is undone, because a change and its undo shouldn't affect anyone else's work.[^ressel-p135][^sun02-p339]
- What a patch records for values no patch wrote explicitly, such as defaults, generated columns and rows deleted by a cascading foreign key, so that its inverse restores everything it did.
- Whether redoing an undo is the inverse of the inverse, which changesets already allow.[^exp] Ressel and Gunzenhäuser, and Sun, redo by undoing the undo, and Sun keeps an undo only as a mark on the original.[^ressel-p132][^sun00-p195]

[^darcs-rollback]: The `darcs rollback` source, in [darcs 2.18.6](https://hackage-content.haskell.org/package/darcs-2.18.6/docs/src/Darcs.UI.Commands.Rollback.html) and [darcs 2.5](https://hackage.haskell.org/package/darcs-2.5/docs/src/Darcs-Commands-Rollback.html), read on 2026-12-28.

[^dolt-revert]: Dolt, ["Dolt SQL procedures"](https://www.dolthub.com/docs/sql-reference/version-control/dolt-sql-procedures), `dolt_revert`, and Jason Fulghum, ["Revert conflict resolution"](https://www.dolthub.com/blog/2026-04-10-revert-conflict-resolution/), 2026-04-10, both read on 2026-12-28.

[^dolt-cli]: Dolt, ["CLI reference"](https://www.dolthub.com/docs/cli-reference/cli), `dolt revert`, read on 2026-12-28.

[^dolt-conflicts]: Dolt, ["Conflicts"](https://www.dolthub.com/docs/concepts/dolt/git/conflicts), read on 2026-12-28.

[^dolt-filter]: Dolt, ["CLI reference"](https://www.dolthub.com/docs/cli-reference/cli), `dolt filter-branch` and `dolt gc`, and Andy Arthur, ["Dolt filter-branch"](https://www.dolthub.com/blog/2020-11-30-dolt-filter-branch/), 2020-11-30, both read on 2026-12-28.

[^pijul-unrecord]: Pijul's manual, ["unrecord"](https://pijul.org/manual/reference/unrecord.html), read on 2026-12-28.

[^pijul-theory]: Pijul's manual, ["Theory"](https://pijul.org/manual/theory.html), read on 2026-12-28.

[^pijul-change]: [libpijul 1.0.0-beta.10, `change.rs`](https://docs.rs/libpijul/1.0.0-beta.10/src/libpijul/change.rs.html): `NewEdge`, `Atom::inverse` and `Change::inverse`, read on 2026-12-28.

[^pijul-partials]: Pierre-Étienne Meunier, ["Commutation and scalability"](https://pijul.org/posts/2020-12-19-partials), 2020-12-20, read on 2026-12-28.

[^darcs-man]: The [darcs(1) manual page](https://man.archlinux.org/man/darcs.1.en), version 2.18.6: `unrecord`, `obliterate` and `amend`, read on 2026-12-28.

[^darcs-theory]: ["Understanding Darcs/Patch theory"](https://en.wikibooks.org/wiki/Understanding_Darcs/Patch_theory), Wikibooks, read on 2026-12-28.

[^darcs-prim]: The darcs 2.18.6 source, [`Darcs.Patch.Prim.V1.Core`](https://hackage-content.haskell.org/package/darcs-2.18.6/docs/src/Darcs.Patch.Prim.V1.Core.html), read on 2026-12-28.

[^sqlite-intro]: SQLite, ["The Session Extension"](https://www.sqlite.org/sessionintro.html), "Changesets and Patchsets", read on 2026-12-28.

[^sqlite-invert]: SQLite, [`sqlite3changeset_invert`](https://www.sqlite.org/session/sqlite3changeset_invert.html), read on 2026-12-28.

[^sqlite-patchset]: SQLite, [`sqlite3session_patchset`](https://www.sqlite.org/session/sqlite3session_patchset.html), read on 2026-12-28.

[^sqlite-apply]: SQLite, [`sqlite3changeset_apply`](https://www.sqlite.org/session/sqlite3changeset_apply.html), read on 2026-12-28.

[^sqlite-rebase]: SQLite, ["Rebasing changesets"](https://www.sqlite.org/session/rebaser.html), and [`sqlite3session.c`](https://www.sqlite.org/src/file/ext/session/sqlite3session.c), whose rebaser returns an error for a patchset, both read on 2026-12-28.

[^sqlite-decision]: [Build Mangrove's database on SQLite](decision-build-on-sqlite.md)

[^exp]: Experiments and model of 2026-12-28, with rusqlite 0.44.0 and SQLite 3.55.0, described in [Experiments](#experiments).

[^automerge-spec]: Automerge, ["Binary document format"](https://automerge.org/automerge-binary-format-spec/), operation IDs and predecessors, read on 2026-12-28.

[^automerge-pr]: Martin Kleppmann, [automerge-classic pull request 253](https://github.com/automerge/automerge-classic/pull/253), May 2020, read on 2026-12-28.

[^automerge-2]: Automerge, ["Automerge 2.0"](https://automerge.org/blog/automerge-2/), read on 2026-12-28.

[^crsqlite]: [cr-sqlite](https://github.com/vlcn-io/cr-sqlite), its README and clock tables, version 0.16.3, read on 2026-12-28.

[^versioning]: [Bhattacherjee and others 2015](publication-dataset-versioning-tradeoff.md), pp. 1348–1355.

[^orpheus]: [Huang and others 2017](publication-orpheusdb.md), pp. 1131–1132.

[^decibel]: [Maddox and others 2016](publication-decibel.md), p. 633.

[^provenance]: [Buneman, Chapman and Cheney 2006](publication-provenance-in-curated-databases.md), pp. 541–546.

[^jacobson-p2]: [Jacobson 2009](publication-darcs-patch-theory-inverse-semigroups.md), p. 2.

[^jacobson-p4]: [Jacobson 2009](publication-darcs-patch-theory-inverse-semigroups.md), p. 4.

[^jacobson-p7]: [Jacobson 2009](publication-darcs-patch-theory-inverse-semigroups.md), p. 7.

[^jacobson-p13]: [Jacobson 2009](publication-darcs-patch-theory-inverse-semigroups.md), p. 13.

[^svc-p4]: [Swierstra and Löh 2014](publication-semantics-of-version-control.md), p. 4.

[^svc-p6]: [Swierstra and Löh 2014](publication-semantics-of-version-control.md), p. 6.

[^hpt]: [Angiuli and others 2014](publication-homotopical-patch-theory.md), pp. 13–14.

[^prakash-p11]: [Prakash and Knister 1994](publication-undoing-actions-in-collaborative-systems.md), p. 11.

[^prakash-p13]: [Prakash and Knister 1994](publication-undoing-actions-in-collaborative-systems.md), p. 13.

[^yu]: [Yu and others 2019](publication-undo-for-state-based-crdts.md), pp. 14:10–14:13.

[^dolan]: [Dolan 2020](publication-only-undoable-crdts-are-counters.md), p. 3.

[^sagas-p3]: [Garcia-Molina and Salem 1987](publication-sagas.md), p. 3.

[^sagas-p14]: [Garcia-Molina and Salem 1987](publication-sagas.md), p. 14.

[^brown]: [Brown and Patterson 2003](publication-undo-for-operators.md), pp. 2–8.

[^retro]: [Kim and others 2010](publication-retro-selective-re-execution.md), p. 4.

[^warp]: [Chandra and others 2011](publication-warp-intrusion-recovery.md), pp. 2–8.

[^stewen]: [Stewen and Kleppmann 2024](publication-undo-redo-replicated-registers.md), p. 2.

[^glossary]: [Jensen and others 1992](publication-glossary-of-temporal-database-concepts.md), p. 3.

[^helland]: [Helland 2015](publication-immutability-changes-everything.md), section 2.

[^oracle]: Oracle Database 23, [`DBMS_FLASHBACK`](https://docs.oracle.com/en/database/oracle/oracle-database/23/arpls/DBMS_FLASHBACK.html), `TRANSACTION_BACKOUT`, read on 2026-12-28.

[^oracle-guide]: Oracle Database 23, ["Using Oracle Flashback Technology"](https://docs.oracle.com/en/database/oracle/oracle-database/23/adfns/flashback.html), on supplemental logging for foreign key dependencies, read on 2026-12-28.

[^patch-theory]: [Patch theory](explanation-patch-theory.md), "Applying it to tables" and "Still open".

[^patch-theory-rows]: [Patch theory](explanation-patch-theory.md), "What a patch changes".

[^patch-theory-resolving]: [Patch theory](explanation-patch-theory.md), "Resolving a conflict".

[^resolve]: [Resolve conflicts before integrating them](decision-resolve-conflicts-before-integrating.md)

[^history]: [How Mangrove keeps history](explanation-history-and-conflicts.md)

[^datomic]: Datomic, ["Excision"](https://docs.datomic.com/operation/excision.html), read on 2026-12-28.

[^xtdb2]: XTDB 2, ["SQL transactions"](https://docs.xtdb.com/reference/main/sql/txs.html), `ERASE`, read on 2026-12-28.

[^xtdb1]: XTDB 1, ["Datalog transactions"](https://v1-docs.xtdb.com/language-reference/datalog-transactions/), `evict`, read on 2026-12-28.

[^matrix]: The Matrix specification, ["Client-server API"](https://spec.matrix.org/latest/client-server-api/), "Redactions", and ["Server-server API"](https://spec.matrix.org/latest/server-server-api/), "Signing events", read on 2026-12-28.

[^github]: GitHub Docs, ["Removing sensitive data from a repository"](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository), read on 2026-12-28.

[^gdpr17]: The GDPR, [Article 17](https://gdpr-info.eu/art-17-gdpr/), read on 2026-12-28.

[^dsb]: Austrian data protection authority, [decision DSB-D123.270/0009-DSB/2018](https://www.ris.bka.gv.at/Dokumente/Dsk/DSBT_20181205_DSB_D123_270_0009_DSB_2018_00/DSBT_20181205_DSB_D123_270_0009_DSB_2018_00.pdf), 5 December 2018, read on 2026-12-28 and 2026-12-29.

[^edpb]: European Data Protection Board, [Guidelines 02/2025 on processing of personal data through blockchain technologies](https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf), version 2.0, paragraphs 50, 51, 54 and 102, read on 2026-12-28.

[^sun00-p194]: [Sun 2000](publication-undo-any-operation-at-any-time.md), p. 194.

[^sun00-p195]: [Sun 2000](publication-undo-any-operation-at-any-time.md), p. 195.

[^sun00-p196]: [Sun 2000](publication-undo-any-operation-at-any-time.md), p. 196.

[^sun00-p197]: [Sun 2000](publication-undo-any-operation-at-any-time.md), p. 197.

[^sun02-p315]: [Sun 2002](publication-undo-as-concurrent-inverse.md), p. 315.

[^sun02-p316]: [Sun 2002](publication-undo-as-concurrent-inverse.md), p. 316.

[^sun02-p319]: [Sun 2002](publication-undo-as-concurrent-inverse.md), pp. 319, 354.

[^sun02-p339]: [Sun 2002](publication-undo-as-concurrent-inverse.md), p. 339.

[^ressel-p131]: [Ressel and Gunzenhäuser 1999](publication-reducing-the-problems-of-group-undo.md), p. 131.

[^ressel-p132]: [Ressel and Gunzenhäuser 1999](publication-reducing-the-problems-of-group-undo.md), p. 132.

[^ressel-p134]: [Ressel and Gunzenhäuser 1999](publication-reducing-the-problems-of-group-undo.md), pp. 134–137.

[^ressel-p135]: [Ressel and Gunzenhäuser 1999](publication-reducing-the-problems-of-group-undo.md), p. 135.

[^logoot-count]: [Weiss and others 2010](publication-logoot-undo.md), pp. 1, 5–6.

[^logoot-keep]: [Weiss and others 2010](publication-logoot-undo.md), pp. 4–7.

[^logoot-reverts]: [Weiss and others 2010](publication-logoot-undo.md), p. 10.

[^ammann-p1171]: [Ammann, Jajodia and Liu 2002](publication-recovery-from-malicious-transactions.md), pp. 1169–1171.

[^ammann-p1178]: [Ammann, Jajodia and Liu 2002](publication-recovery-from-malicious-transactions.md), pp. 1172, 1178, 1182.

[^sql2011-p35]: [Kulkarni and Michels 2012](publication-temporal-features-in-sql-2011.md), pp. 35–36.

[^sql2011-p38]: [Kulkarni and Michels 2012](publication-temporal-features-in-sql-2011.md), p. 38.

[^sql2011-p39]: [Kulkarni and Michels 2012](publication-temporal-features-in-sql-2011.md), pp. 38–40.

[^finck-p30]: [Finck 2019](publication-blockchain-and-the-gdpr.md), pp. 30–31.

[^finck-p32]: [Finck 2019](publication-blockchain-and-the-gdpr.md), p. 32.

[^finck-p53]: [Finck 2019](publication-blockchain-and-the-gdpr.md), pp. 53–54.

[^finck-p73]: [Finck 2019](publication-blockchain-and-the-gdpr.md), p. 73.

[^finck-p75]: [Finck 2019](publication-blockchain-and-the-gdpr.md), pp. 75–76.

[^finck-p77]: [Finck 2019](publication-blockchain-and-the-gdpr.md), p. 77.

[^snodgrass-corr]: [Snodgrass 1999](publication-time-oriented-database-applications.md), pp. 16–20, 295–299.

[^snodgrass-p421]: [Snodgrass 1999](publication-time-oriented-database-applications.md), pp. 19, 421.

[^snodgrass-vacuum]: [Snodgrass 1999](publication-time-oriented-database-applications.md), pp. 269–272.

[^inverses]: [Store each patch's inverse in it](decision-store-inverses-in-patches.md)

[^snapshots]: [Offer snapshots and pruning, and leave when to use them to policy](decision-leave-snapshots-to-policy.md)

[^uuid]: [Identify rows by a UUIDv7 key](decision-identify-rows-by-uuidv7.md)

[^sqlite-vacuum]: SQLite, ["VACUUM"](https://www.sqlite.org/lang_vacuum.html), "VACUUM with an INTO clause", read on 2027-01-01.

[^sqlite-backup]: SQLite, ["Using the SQLite Online Backup API"](https://www.sqlite.org/backup.html), read on 2027-01-01.

[^finck-p35]: [Finck 2019](publication-blockchain-and-the-gdpr.md), p. 35.
