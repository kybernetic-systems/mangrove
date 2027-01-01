---
description: Every patch stores what it replaced, as SQLite's changesets do, so it can be inverted on its own
date: 2027-01-01
deciders:
  - Aadit Shah
aliases:
  - Invertible patches
  - Changesets
  - Store inverses in patches
---

# Store each patch's inverse in it

Every patch stores the old values it replaced, as SQLite's changesets do, so every patch can be inverted from the patch alone: every value of a row it deletes, and the old value of each cell it updates.

## Context

[#63](https://github.com/kybernetic-systems/mangrove/issues/63) asked whether every transaction should be invertible, and how. [Inverting patches](reference-inverting-patches.md) compares four ways, with sources, experiments on SQLite and a model of sizes. At first it found no way clearly best, and leaned towards patches that refer to the patches whose values they replace.

In reviewing [#82](https://github.com/kybernetic-systems/mangrove/pull/82) on 2027-01-01, Aadit named the main use of inverses, which the comparison had missed: switching between branches. Switching from branch A to branch B undoes the patches only A has and applies the patches only B has, in one atomic operation. He also proposed snapshots, for going back in time, for new peers and for pruning old patches, which [Offer snapshots and pruning, and leave when to use them to policy](decision-leave-snapshots-to-policy.md) records. Those two changed the comparison.

## Options

1. **Every patch stores its inverse,** as changesets do.
   - Pros: a patch inverts on its own, so switching branches, going back from a snapshot and undoing never need the history. SQLite's session extension already records changesets, inverts them, has an experimental rebaser for them, and detects a changed cell by comparing old values. A changeset applies to the current state, by key and old values, not by replaying history, so a copy that pruned old patches can still take a patch it never received, such as one from another copy.
   - Cons: a delete is as large as the insert that added its rows: 39,905 bytes for 1,000 small rows, in the experiment. Every delete carries the deleted values to every copy that takes it, so erasing data has to reach the deletes too. Conflicts are found by value, so a cell that went from A to B and back to A passes the check.
2. **Patches store only what's new,** as patchsets do, and inverses come from replaying the history.
   - Pros: the smallest patches: 11,012 bytes for the same delete.
   - Cons: SQLite detects no changed cells when it applies a patchset, and can't invert or rebase one, so Mangrove would build all of that. Every undo needs the history, which pruning removes.
3. **Patches refer to what they replace,** as Pijul and Automerge do.
   - Pros: a delete carries no copy of the deleted values. With short references, it stays close to a patchset's size when few patches set the deleted rows' values: 12,044 to 31,012 bytes in the model.
   - Cons: nothing in SQLite does it, so Mangrove would build the references and inverting. Every option needs a record of which patch set each value, for dependencies, but only this one inverts from it. With a 32-byte hash per reference, a delete can grow past a changeset's size. Inverting needs the patches it refers to, which pruning or erasing removes.
4. **Patches aren't invertible,** and undoing is a patch written by hand.
   - Pros: nothing to build.
   - Cons: no switching branches, and no going back from a snapshot.

## Decision

Option 1. Switching branches undoes a copy's latest patches, newest first, back to the first patch only the old branch has, and the inverse of the latest patch applies as long as the patch recorded everything it did, as [Jacobson](publication-darcs-patch-theory-inverse-semigroups.md) shows for Darcs, so undoing never conflicts. Re-applying the shared patches undone on the way, and applying the new branch's, can conflict like any merge. It needs inverses that are local to each patch, which only option 1 gives without building them. Option 3's advantages were smaller deletes and no copies of deleted values. Size doesn't matter at a family's scale, and snapshots with pruning handle the copies of deleted values.

## Consequences

- Each copy records the order in which it applied patches, so it can undo them newest first.
- Patches are recorded as changesets, with Mangrove's own metadata, such as the patch's identity and dependencies, around them. The session extension doesn't record schema changes, so Mangrove records them itself, as [Build Mangrove's database on SQLite](decision-build-on-sqlite.md) expects. To stay invertible, a patch that drops a table or a column stores every value it drops.
- Undoing an old patch, rather than the latest, can conflict with the patches after it. SQLite reports those conflicts, and a person resolves them, as [Resolve conflicts before integrating them](decision-resolve-conflicts-before-integrating.md) says.
- Deleted values are in the patch that deleted them as well as in the patch that inserted them, so erasing data has to remove both: [#84](https://github.com/kybernetic-systems/mangrove/issues/84).
- Rows are identified by their primary key, as the session extension requires: [Identify rows by a UUIDv7 key](decision-identify-rows-by-uuidv7.md).
- [#83](https://github.com/kybernetic-systems/mangrove/issues/83), which would have measured option 3, was closed as not planned.
- Still open: what undo means to people, and what happens to work that read what an undone patch wrote. [Inverting patches](reference-inverting-patches.md) lists them.
