---
description: A revocation lists what keeps counting under the grant it withdraws, by default by its reason
date: 2027-01-02
deciders:
  - Aadit Shah
aliases:
  - Kept list
  - Revocation reasons
  - What a revocation keeps
---

# Name what a revocation keeps

A revocation names the grants, revocations and patches that keep counting directly under the grant it withdraws, with a default that depends on its reason, and everything else directly under that grant stops counting.

## Context

[Order authority by a tree of grants](decision-order-authority-by-a-tree-of-grants.md) decides who may revoke a grant. This record decides what becomes of what the grant covered. [#70](https://github.com/kybernetic-systems/mangrove/issues/70) asked what revoking trust does to changes already accepted, concurrent with the revocation, and built on. Item 7 of the recommended design in [Trust in peer-to-peer systems](reference-trust-in-peer-to-peer-systems.md) answers, and [Revoking trust](problem-revoking-trust.md) collects what others tried. [#94](https://github.com/kybernetic-systems/mangrove/pull/94) holds the review.

What mattered:

- A thief with a stolen key chooses what a patch claims to have seen, so [back-dating](problem-back-dating.md) can't be ruled out by heads, and a Mangrove patch names only the patches it depends on, not everything its author saw.
- Revoking one person shouldn't unravel other people's honest work more than it must.
- A theft needs a stricter cut-off than distrust.

## Options

1. **Going forward only,** as UCAN's revocations "MAY limit misuse going forward".
   - Pros: no one's past work is undone.
   - Cons: a back-dated patch, or a thief's, looks like past work.
2. **Nothing that relied on it,** as Keyhive voids a certificate "along with everything that relied on it", and as GUARDTs invalidates every delegation whose chain passes through a revoked one.
   - Pros: safe after a theft.
   - Cons: it undoes honest work built on the revoked grant, and every grant made under it.
3. **The issuer's past, found from heads,** as GUARDTs and ECAC keep writes that preceded a revocation, and as Wobber and others refuse updates after the issuer's version vector.
   - Pros: no lists.
   - Cons: it needs heads on every patch, and a thief chooses heads.
4. **A cut-off in a trusted log or in the revoked person's numbering,** as Polygraph's archive and Rault's operation counter do.
   - Pros: constant size, and it reveals no refusals.
   - Cons: a trusted log is a central copy, and Polygraph concedes that a thief can forge a device's numbering.
5. **A list in the revocation of what keeps counting,** as Brocco's allow-lists name the updates a replica keeps, with a default that depends on the reason, as Cramer and Casini and OpenPGP both use the reason to decide what survives.
   - Pros: needs no heads, no clock and no central copy, and handles a theft differently from distrust.
   - Cons: it costs space that grows with the revoked person's history, it shows which patches the issuer refused, and it keeps only what the issuer had received.

## Decision

Option 5:

1. **A revocation names the grants, revocations and patches that keep counting directly under the withdrawn grant.** A kept grant keeps its place, and its own subtree counts through it. Everything else directly under the withdrawn grant stops counting, whether later, concurrent or back-dated, revocations included.
2. **The default follows the reason:**
   - **moved on:** everything its issuer had accepted when it signed, grants included;
   - **distrusted:** the patches its issuer had accepted, but no grants;
   - **stolen key:** only the patches its issuer knows to be good.
3. **Renouncing a key counts as a stolen-key revocation of every grant to it,** with the renouncer's list, so a thief who renounces a stolen key voids at most what a revocation from above can restore.
4. **When several revocations withdraw one grant,** the one that relies on the highest grant decides, and among those that rely on the same grant, something keeps counting only if every one names it. A resignation or renunciation relies on the withdrawn grant itself, so any revocation from above overrides its list.
5. **A list can't be widened later.** A voided patch comes back only by an endorsement, or a new grant to its key, that relies on a grant at or above the one the deciding revocation relies on, the standing the revocation itself needed. A new grant from lower down covers only what no revocation voided.

It was chosen because it is the one cut-off that doesn't trust what a revoked person or a thief claims, and the only option that treats a theft differently from a falling-out without a central copy.

## Consequences

- The default keeps the issuer's past only while the issuer is honest, since an issuer, or a thief with its key, can name less.
- A revocation the issuer hadn't received is dropped, which can bring back someone the revoked person had removed, until someone at or above revokes again. Honest work the issuer hadn't received stops counting until someone at or above endorses it.
- Unlike GUARDTs, the design can keep the revoked person's grants, so whether a grant reached the issuer before it signed decides the outcome, which Cramer and Casini's Timing Indifference treats as a risk.
- A revocation can't keep its refusals private, as [Keep each copy's trust policy as a signed patch](decision-keep-trust-policies-as-signed-patches.md) lets a policy do.
- Left open, in the Still open list of [Trust in peer-to-peer systems](reference-trust-in-peer-to-peer-systems.md): which reason applies when none is given; whether revoking should refuse while grants depend on the withdrawn one, as SQL's `RESTRICT` does; whether equals' lists combine by intersection or by union, as Polygraph combines archives; whether a later revocation from the same issuer may correct its list, as a newer Polygraph predicate replaces an older one; and whether a cut-off in each author's numbering could replace the list.
