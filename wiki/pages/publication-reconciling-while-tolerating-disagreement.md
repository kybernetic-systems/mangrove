---
description: Taylor and Ives on reconciling updates in ORCHESTRA when each peer trusts by its own priorities
aliases:
  - Reconciling while Tolerating Disagreement in Collaborative Data Sharing
  - ORCHESTRA reconciliation
  - Transaction extension
  - Update deferral
url: https://doi.org/10.1145/1142473.1142476
authors:
  - Nicholas E. Taylor
  - Zachary G. Ives
year: 2006
---

# Reconciling while Tolerating Disagreement in Collaborative Data Sharing

"Reconciling while Tolerating Disagreement in Collaborative Data Sharing", by Nicholas E. Taylor and Zachary G. Ives, defines how a peer in [ORCHESTRA](publication-orchestra-collaborative-data-sharing.md) takes in the transactions other peers publish. Each peer has acceptance rules of its own that give updates a priority, and it accepts only updates with "a sufficient authority ranking", so "each participant may have a different (though conceptually overlapping) data instance".[^abs] A peer accepts updates that are trusted and don't conflict. Among conflicting updates the highest priority wins, and a tie is deferred until a person decides.[^s3][^s31-trust] A peer that trusts an update also trusts the earlier updates it builds on, even from participants it doesn't trust, unless it has explicitly rejected them.[^s42-ante] Accepted updates are never rolled back.[^s31-progress] It was published at SIGMOD 2006, June 27–29, 2006, in Chicago.[^first]

We read the PDF in `wiki/sources/`, through its text, on 2027-01-02. The copy prints no page numbers, so citations give sections.

## The model

Participants share one schema. Each edits its own instance, publishes its updates, and now and then reconciles, taking in what others have published.[^s3] The authors reject the usual goal of "a single consistent data instance (perhaps with multiple views) across all sources".[^s2] Instead, each participant gets "a custom, internally consistent instance with the data that this particular source accepts as authoritative".[^s1] Each site decides whether to accept an update, to reject it "as being untrusted (causing a divergence)", or to defer it.[^s1-challenge] Exchanging updates rather than query results matters "because it allows sites to reject removals or replacements".[^s1-challenge]

Updates insert, delete or modify a tuple. Each is "annotated with the identifier of a single originating participant", and updates are grouped into transactions.[^s32] Reconciliations are totally ordered: the authors "assume a global ordering on when participants reconcile (and optionally publish)", and call each step an epoch.[^s31-progress]

## Trust policies

- **Rules of each participant's own:** "a series of acceptance rules ... define, for each participant, a trust priority level for updates from other participants".[^s3] Formally each rule is a predicate on updates paired with an integer priority.[^s4-def1]
- **What a rule looks at:** "predicates over the content as well as the origin of these updates".[^s31-trust] For the origin, the authors assume that "every update is annotated with the identity of its origin", which they call less expressive than lineage but "adequate for our acceptance rules".[^s31-trust]
- **Ranking, not only filtering:** each site gives "a partial ranking of authority", so the system can "automatically resolve certain conflicts".[^s31-prelim] A higher priority beats a conflicting lower one.[^s31-trust]
- **A transaction is as trusted as its least trusted update:** its priority is 0 "if any δ ∈ X is untrusted", meaning no rule matches it with a priority above 0. Otherwise its priority is the highest one among its updates.[^s4-def1] Our reading: an update that no rule matches is untrusted, so the default is to refuse.
- **A peer's own updates win:** when transactions conflict, "the participant always picks its own version first".[^fig2]

## Accepting, rejecting and deferring

- **Rejection:** all updates that meet the rules "and do not mutually conflict (or conflict with existing state) should be accepted; for conflicting updates, priorities are used to determine which (if any) updates are to be applied".[^s3] A transaction that loses to one of equal or higher priority is rejected. So is any transaction whose antecedents include a rejected one.[^s42-def5]
- **Deferral:** when the highest priority is shared, "none of the conflicting updates will be applied until a user intervenes".[^s31-trust] Later updates that touch a deferred conflict are deferred too, "ensuring that the user does not inadvertently render them inapplicable".[^s31-progress] The algorithm keeps "dirty values" for this. Any transaction that reads or writes one "must be deferred, in order to ensure that a previously-deferred transaction can always be accepted later".[^s5-concepts]
- **Resolving:** the user picks transactions in the deferred set to reject. The others "are removed from the deferred set and treated as recently published transactions, and the reconciliation solution is re-run".[^s42-resolve]
- **No rollback:** once a participant accepts an update, "the update itself will not be rolled back from the data instance", though later updates may change its results.[^s31-prelim] Every participant "makes maximal progress based on what it has seen, and never “changes its mind,”".[^s31-progress]
- **Net effect, not steps:** if participants change a tuple one after another while out of touch, "any intermediate states should be disregarded, and only the final updates should be considered".[^s31-least] Sequences are flattened, so an update extension is what a list of transactions did "with all intermediate steps removed".[^s42-ux] Conflicts count only between updates the two transactions don't share.[^s42-def4]
- **Guarantee:** Proposition 1 says a solution "will always accept transactions and their antecedents" when no non-subsumed transaction of equal or higher priority conflicts with them directly. Its proof is a sketch.[^s42-prop1]

## Building on others' updates

An update that replaces or deletes a tuple depends on the update that produced the tuple. A transaction's antecedents are the transactions that either insert a new tuple "or makes a modification to a tuple, which X directly deletes or modifies".[^s42-def3] The authors name the difficulty: antecedents "may have originated from participants other than the participant who published the most recent update, and the original source of that update might not itself be trusted by the peer who is reconciling".[^s42-ante]

Their rule is that "a participant who trusts an update u must transitively trust any antecedent updates made by other participants, at (at least) the priority level of u, provided the transaction has not been explicitly rejected by the reconciling participant".[^s42-ante] The running example shows it. p3 accepts only p2's updates, but when p2 revises updates that came from p1, "p3 must transitively accept this portion" of p1's data.[^s32] A transaction's extension is the closure of its antecedents that the peer hasn't yet applied, and it's applied as one flattened unit.[^s42-def3][^s42-def5]

What has been refused carries over to what depends on it. "we similarly reject or defer (resp.) any future transactions that depend upon these", and any transaction whose antecedents depend on or conflict with a deferred update is deferred.[^s42-def5][^s42-ante]

Definition 5 also requires that the transactions it applies "have a priority prii > 0".[^s42-def5] Our reading: this fits the rule only if an antecedent takes the priority of the update that pulls it in, as the prose says. The algorithm works from "The IDs of the undecided fully trusted transactions".[^s51] In the distributed store, "antecedent transactions will be sent automatically".[^s52] So by our reading an untrusted transaction stays undecided rather than rejected, and a trusted update can still pull it in later.

Dependencies are per tuple, and they come only through what a participant had accepted: "The mode of information exchange (and hence the cause of dependencies occurring among updates) will solely be via acceptance of updates from other participants".[^s31-least] Our reading: an antecedent is the version of a tuple that the author had when it changed that tuple. Nothing records the rest of what the author had seen.

In Section 4.2's example, the authors flatten a sequence that inserts (mouse, prot2, cell-resp) and then changes prot2 to prot3, and they write that it "can be minimized to {+F (mouse, prot2, cell-resp)}".[^s42-ex] Our reading: prot3 is probably meant, since their point is that p3 should then accept p2's prot2 tuple.

## What peers share and where they differ

The authors aim for instances that overlap: each "should contain data “overlapping” with that at other sites, as well as certain data items that diverge".[^s1] They state no formal result on what peers with different rules share. They measure overlap by a "state ratio", "the average number of values in all participants’ states for a key (including lack of a value)". It ranges from one, when all peers agree, up to the number of peers.[^s6] In their experiments, though, "All participants in the simulation trust each other at the same priority for all updates".[^s6]

An instance also depends on when its peer reconciled. Information flow is "(1) relative, as the updates participant p sees from participant q are those published since p last reconciled; and (2) asymmetric".[^s31-progress] Reconciling less often raises the state ratio slightly, "because more conflicts are likely to arise between longer transaction chains".[^s62] The ratio grows "decidedly sublinearly" with the number of peers.[^s63]

What peers do share is the update store. It holds the published transactions with their epochs.[^s52] In the implementation it also holds "what transactions each peer has accepted or rejected ... and the trust conditions for each peer".[^s52] So "each client contains only soft state", and a participant's state up to its last reconciliation can be rebuilt from the store.[^s52] The authors note that such state "can remain private data to each participant", and that reconciling at the client "may allow potentially sensitive information, like the trust conditions, to be kept private".[^s52][^s5]

## What it assumes

- **A global order of reconciliations,** given by epoch numbers: an SQL sequence in the central store, and in the distributed store one peer, "the owner of a predesignated key", that "keeps track of the epoch count".[^s31-progress][^s521][^s522]
- **Origins as recorded:** each update carries the identity of one originating participant.[^s31-trust][^s32] Our reading: the paper doesn't mention signatures or authentication.
- **One schema:** the paper doesn't "consider update mappings", and the introduction calls mappings between schemas ongoing work.[^s3][^s1]
- **Reliable delivery** in the distributed store, with "a study of fault-tolerance" left to future work.[^s522]
- **A person for ties,** who can put off deciding.[^s31-trust]

## Later work

Gatterbauer and Suciu, who cite this paper for trust mappings, argue that a snapshot that resolves conflicts as updates arrive "depends on the order in which the updates are processed", and propose instead showing each user the values that hold in every stable solution.[^gs]

## Where we use it

For [#70](https://github.com/kybernetic-systems/mangrove/issues/70), trust for changes:

- **Policies:** each participant's own rules over an update's content and origin, with priorities that both filter updates and settle conflicts, and a transaction refused if any of its updates is untrusted. See [Local trust policy](concept-local-trust-policy.md).
- **Building on others' changes:** trusting an update trusts its antecedents, even from distrusted participants, unless the peer has explicitly rejected them. Dependents of rejected or deferred transactions are rejected or deferred. See [Changes built on distrusted changes](problem-changes-built-on-distrusted-changes.md) and [Vouching by integration](concept-vouching-by-integration.md).
- **Revoking trust:** accepted updates are never rolled back, and the paper doesn't cover changing rules. See [Revoking trust](problem-revoking-trust.md).
- **Defaults:** an update that no rule matches is untrusted, and a peer's own updates win its conflicts.
- **Assumptions and convergence:** instances overlap but depend on rules and on when each peer reconciled, under a global order of epochs. See [Convergence under different trust policies](problem-convergence-under-different-trust-policies.md) and [Deterministic reconstruction](concept-deterministic-reconstruction.md).

[^first]: The first page, its copyright notice.

[^abs]: Abstract.

[^s1]: Section 1, "Introduction", the paragraph beginning "The solution to the needs of collaborating scientists".

[^s1-challenge]: Section 1, the paragraph beginning "The challenge in supporting this data sharing model".

[^s2]: Section 2, "Related Work", first paragraph.

[^s3]: Section 3, "Collaborative Data Sharing", the paragraphs before "Conflicts".

[^s31-prelim]: Section 3.1, "Preliminaries", the list of goals.

[^s31-progress]: Section 3.1, "Maximal progress and monotonicity".

[^s31-least]: Section 3.1, "Least interaction".

[^s31-trust]: Section 3.1, "Trust policies", the paragraphs after the list.

[^s32]: Section 3.2, "CDSS Example", and "Notation".

[^fig2]: Section 4, Figure 2, its caption.

[^s4-def1]: Section 4, "Reconciliation", Definition 1 and the definition of priority after it.

[^s42-ante]: Section 4.2, "Replacement and Deletion", first paragraph.

[^s42-ex]: Section 4.2, second and third paragraphs.

[^s42-def3]: Section 4.2, the definition of the antecedent set and Definition 3.

[^s42-ux]: Section 4.2, the definition of an update extension.

[^s42-def4]: Section 4.2, Definition 4 and the sentence before it.

[^s42-def5]: Section 4.2, Definition 5 and the paragraph before it.

[^s42-prop1]: Section 4.2, Proposition 1 and its proof sketch.

[^s42-resolve]: Section 4.2, the paragraph after Proposition 1.

[^s5]: Section 5, "Reconciliation Algorithms", second paragraph.

[^s5-concepts]: Section 5, the list of new concepts, "Dirty values".

[^s51]: Section 5.1, "Client-Centric Reconciliation", Figure 4, line 1.

[^s52]: Section 5.2, "Update Store", and its continuation.

[^s521]: Section 5.2.1, "Relational Database Update Store".

[^s522]: Section 5.2.2, "DHT-Based Store".

[^s6]: Section 6, "Implementation & Experiments", the paragraphs before Section 6.1.

[^s62]: Section 6.2, "Reconciliation Frequency".

[^s63]: Section 6.3, "Number of Participants".

[^gs]: [Data Conflict Resolution Using Trust Mappings](publication-data-conflict-resolution-using-trust-mappings.md), Section 1, "Introduction", pp. 1–2, and Section 2.1, p. 4.
