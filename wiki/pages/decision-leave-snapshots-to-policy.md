---
description: Mangrove can snapshot a copy and prune patches before a snapshot, and each user decides when
date: 2027-01-01
deciders:
  - Aadit Shah
aliases:
  - Snapshots
  - Pruning patches
  - Backups
---

# Offer snapshots and pruning, and leave when to use them to policy

Mangrove can take a snapshot of a copy, prune the patches from before a snapshot, and export both, and each user decides by policy whether and when to do any of it: never, snapshots only, snapshots with pruning, or snapshots and old patches kept in a data warehouse.

## Context

[#63](https://github.com/kybernetic-systems/mangrove/issues/63) compared ways to invert patches, in [Inverting patches](reference-inverting-patches.md). A store that keeps only patches has to replay or undo many of them to reach an old state. In reviewing [#82](https://github.com/kybernetic-systems/mangrove/pull/82) on 2027-01-01, Aadit proposed keeping both patches and snapshots, for three uses:

- **Going back in time:** to reach an old state, load the nearest snapshot and undo or apply a few patches, rather than undoing every patch since. A snapshot of the current state first makes it easy to come back.
- **New peers:** send a new peer a snapshot rather than every patch.
- **Pruning:** delete the patches from before a snapshot, to save space, or to remove data that shouldn't be kept, for safety or under laws such as the GDPR.

[Bhattacherjee and others](publication-dataset-versioning-tradeoff.md) found that a little extra storage for whole versions cuts the cost of recreating old versions sharply. [Snodgrass](publication-time-oriented-database-applications.md) calls removing old states vacuuming, and warns that it changes what past states look like afterwards. [Finck](publication-blockchain-and-the-gdpr.md) notes that pruning a blockchain doesn't anonymise data, because a node keeps what it needs to rebuild the old state. How often to take snapshots, and whether to prune, depend on what a user needs and how much space they have, so Aadit chose to leave them to policy.

## Options

1. **Patches only.**
   - Pros: one way to store history.
   - Cons: reaching an old state means undoing or replaying every patch in between. A new peer receives every patch. Old patches can never be removed, so neither can the data in them.
2. **Snapshots and pruning on a fixed schedule,** built into Mangrove.
   - Pros: nobody has to choose.
   - Cons: one schedule doesn't fit every user. Some want every patch kept, some want to archive old patches elsewhere, and some must remove data by law.
3. **Snapshots and pruning as mechanisms, with when to use them left to each user's policy.**
   - Pros: each user chooses what fits them, as they choose how to integrate other people's patches.
   - Cons: Mangrove needs a default, and has to cope with copies that prune and copies that don't.

## Decision

Option 3. Whether a user wants snapshots at all, and whether they prune or archive, are their needs to weigh, so Mangrove provides the mechanisms and leaves the policy to them.

## Consequences

- A snapshot is a copy of the database at one point, which SQLite can take from a live database with [`VACUUM INTO`](https://www.sqlite.org/lang_vacuum.html) or its [backup API](https://www.sqlite.org/backup.html). It names the patches it contains, so the patches made after it can depend on them.
- Going back from a snapshot to an earlier state undoes the patches before it, so it needs them and their inverses: [Store each patch's inverse in it](decision-store-inverses-in-patches.md). Pruning removes them, so before the point a copy pruned to, it can reach only the states it kept snapshots of, and it can't switch to a branch that split off before that point unless it has a snapshot of that branch.
- Pruning can keep each patch's identity and delete its contents, so patches made later can still name it as a dependency.
- Pruning erases data only in the copy that prunes, and only once the data is deleted, a snapshot is taken after the delete, and the delete itself is pruned. Erasing data from every copy is researched in [#84](https://github.com/kybernetic-systems/mangrove/issues/84).
- A snapshot sent to a new peer holds only what that peer may read, which [#70](https://github.com/kybernetic-systems/mangrove/issues/70) researches, and the peer has to trust that it matches the patches it names.
- Still open: the default policy, as the default integration policy is in [#65](https://github.com/kybernetic-systems/mangrove/issues/65).
