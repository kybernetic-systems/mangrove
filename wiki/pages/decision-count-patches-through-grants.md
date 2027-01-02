---
description: A patch counts through its author's grants; depending on it doesn't vouch for it, endorsing does
date: 2027-01-02
deciders:
  - Aadit Shah
aliases:
  - Building on others' patches
  - Endorsements
  - Vouching
---

# Count a patch through its author's grants

A data patch counts when its author's grants together cover what it changes and, by default, when everything it depends on counts, and a copy can accept more only by a policy that accepts what a trusted author builds on or by an endorsement that names the patch.

## Context

The agreed example in [#70](https://github.com/kybernetic-systems/mangrove/issues/70) has Alice trust Bob and distrust Charlie, and Bob build on Charlie's patch. Alice may reject Bob's patch too, or accept Charlie's because she trusts Bob, and both are valid policies. #70's scope adds that building on a patch doesn't mean vouching for it, and under the table model that [Patch theory](explanation-patch-theory.md) analyses, a patch depends on another whenever it replaces a value the other set, so a trusted person who deletes spam builds on the spam. Item 5 of the recommended design in [Trust in peer-to-peer systems](reference-trust-in-peer-to-peer-systems.md) answers, and [Changes built on distrusted changes](problem-changes-built-on-distrusted-changes.md) collects what others tried. [#94](https://github.com/kybernetic-systems/mangrove/pull/94) holds the review.

## Options

1. **Reject along the dependencies,** as Matrix, p2panda and gittuf do, and Holochain where an application's rule requires a dependency to be valid.
   - Pros: simple, and a refusal can't be got round by building on what it refused.
   - Cons: whoever first writes a cell holds a veto over later work there on every copy that refuses them.
2. **Accept along the dependencies,** as ORCHESTRA's reconciliation makes a peer trust the antecedents of an update it trusts "provided the transaction has not been explicitly rejected", and as a 2007 Monotone proposal trusts descendants that a trusted key signs.
   - Pros: it's the agreed example's second policy, and keeps trusted people's work.
   - Cons: as a default, it accepts patches the author didn't mean to vouch for, such as spam the author deleted.
3. **Judge each patch alone,** as GUARDTs and Kleppmann and Howard's replication do.
   - Pros: no cascade either way.
   - Cons: a patch can't apply without what it depends on.
4. **Taint what derives from a refused patch, narrowed by what the application knows,** as Polygraph does.
   - Pros: it can keep a version that doesn't depend on the old contents.
   - Cons: it needs the application to assert which changes don't depend on what they replace.

For vouching on purpose, the options were counting integration as vouching, as Radicle's canonical commits do, and a signed endorsement that names a patch, as Monotone's certs are statements about a revision kept apart from it, with thresholds of endorsements as TUF, gittuf and Gerrit count them.

## Decision

Option 1 as the default, with option 2 and endorsements as choices a copy makes:

1. **A data patch counts if its author's key's counting grants together cover everything it changes,** and, by default, if everything it depends on counts. Access through another grant survives a revocation of one.
2. **A grant covers every patch of its key in its scope, whenever signed,** so granting a key again trusts its past in that scope, except patches a revocation voided, which only a grant at or above the grant that revocation relies on brings back, as [Name what a revocation keeps](decision-name-what-a-revocation-keeps.md) decides. To trust someone again without their past, grant a new key.
3. **A copy's policy can accept what a trusted author builds on,** within a scope. It takes whole patches, never one a revocation voided.
4. **An author can endorse a patch** with a signed statement that names it and means "accept this within my scope". It counts only for patches whose every change lies in the endorser's scope, the endorsed patch's dependencies still have to count, and it doesn't pass on to what the endorsed patch endorses. It brings back a patch a revocation voided only if the endorser's grant is at or above the grant that revocation relies on.
5. **A policy can require a threshold of endorsements,** counting each person once and leaving out the author's own.

It was chosen because it keeps depending from vouching, as #70's scope asks, lets Alice make either choice in the agreed example, and gives no trusted person a way to undo a revocation by building on what it voided.

## Consequences

- The default gives a distrusted writer who writes first a veto over later work there. Whether a patch that only overrides refused patches, such as a deletion of spam or a repair of a thief's values, should count is left open, in the Still open list of [Trust in peer-to-peer systems](reference-trust-in-peer-to-peer-systems.md), as is whether a dependency names one patch or is met by any counted patch that sets the same value.
- What an endorsement commits its signer to, and whether an endorser who vouches for bad patches loses standing, are left open in the same list.
