---
description: Ives and others on ORCHESTRA, where each peer filters shared updates by trust in their provenance
aliases:
  - ORCHESTRA
  - Collaborative data sharing system
  - CDSS
  - Update exchange
url: https://doi.org/10.1145/1462571.1462577
authors:
  - Zachary G. Ives
  - Todd J. Green
  - Grigoris Karvounarakis
  - Nicholas E. Taylor
  - Val Tannen
  - Partha Pratim Talukdar
  - Marie Jacob
  - Fernando Pereira
year: 2008
---

# The ORCHESTRA Collaborative Data Sharing System

"The ORCHESTRA Collaborative Data Sharing System", by Zachary G. Ives, Todd J. Green, Grigoris Karvounarakis, Nicholas E. Taylor, Val Tannen, Partha Pratim Talukdar, Marie Jacob and Fernando Pereira, gives an overview of a peer-to-peer system for communities that disagree about "what is correct, and which sources are authoritative".[^p26] Each peer keeps its own database. It publishes its edits to a shared, permanent store, and it takes in others' edits after filtering them and resolving conflicts by trust policies of its own.[^p27] A policy is a condition on an update's data and provenance, and it gives the update a priority.[^p30-trust] Each peer ends up with a consistent database of its own, and different peers' databases may differ.[^p30-rec][^p31] It was published in _SIGMOD Record_ 37(3), September 2008, pp. 26–32.[^p26]

We read the copy on Todd Green's page at UC Davis, <https://www.cs.ucdavis.edu/~green/papers/sigrec08.pdf>, on 2027-01-02.

## The model

Each peer has a local administrator and works "disconnected". Every so often, "upon the initiative of P’s administrator", the peer publishes its edit log and fetches the updates others have published since its last exchange.[^p27-overview] The system is "fully peer-to-peer" with "no central server".[^p27-overview] Published updates stay published: "any data, once published, should remain part of a permanent record".[^p27-overview] The store groups updates into transactions, "records data dependencies among transactions", and timestamps transactions "logically globally ... according to when they are published".[^p28-store]

A peer gets data only along schema mappings, which participants' administrators write. In the running example, BioSQL imports from GUS "but the converse is not true".[^p27-ex] Mappings compose, so after an exchange a peer holds "the most-trusted changes made by participants transitively reachable via schema mappings".[^p27-overview] When there are no deletions or trust conditions, every peer computes the same standard solution from the data each peer inserted.[^p28-exchange]

Taking in updates runs in stages: fetch, transform through the mappings while recording provenance, filter by trust policies, add local edits, reconcile conflicts, and apply.[^p28-pipeline] Local users can override imported data.[^p28-transform] When a peer deletes data it imported, that deletion goes into a table of local rejections, "including all deletions of external data". Every mapping into the peer then leaves those tuples out.[^p29-update]

## Trust policies

A trust policy is held by one peer and attached to its mappings. It specifies "filter conditions about which data should be imported to a given peer, as well as precedence levels for reconciling conflicts", and it takes "into account the provenance or lineage" of data.[^p27] Policies "encode conditions over the data and provenance of an update, and associate a priority with the update. A priority of 0 means the update is untrusted".[^p30-trust] Updates with priority 0 are filtered out during update exchange.[^p30-trust]

The examples show what a policy can look at:

- **The source:** "U may trust data from G (giving it priority 2) more than B (given priority 1)".[^p30-trust]
- **The mapping and the content:** "B might not trust any data from mapping m3 with a name starting with “a” (trust priority 0)".[^p30-trust]
- **The route the data took:** "BioSQL may only trust data from uBio if it was derived from GUS entries".[^p27-ex]

Provenance makes this possible. It records how each tuple came from a mapping and a set of source tuples, back to locally inserted data, and each piece of that data has an ID "unique in the system".[^p29-prov] Provenance is "primarily used to allow each peer to assess how much it trusts a given update".[^p29-prov] Formally it's an expression in the provenance semiring, stored in relations and queried with Datalog.[^p30-prov]

## Reconciling transactions

A transaction's trust comes from its updates: it "is untrusted if any of its member updates is untrusted". Otherwise "it receives the highest trust priority of any contained update".[^p30-rec]

- **Peer-centric consistency:** a peer receives "all trusted updates that do not conflict", and from each set of conflicting transactions it receives "the transaction it most trusts".[^p30-rec] Each peer reconciles "as often as it wants, or as rarely".[^p30-rec]
- **Ties wait for a person:** when two incompatible transactions have the same priority, "a user must arbitrate; but this intervention may be deferred as long as the user wishes". Data that doesn't interact with the deferred transactions keeps being reconciled.[^p30-rec]
- **No rollback:** later reconciliations "will not roll back the previous work. They may apply updates that modify its results, however."[^p30-rec]
- **Dependencies:** transactions are considered from the highest priority down. When one is applied, the transactions it depends on are applied too. But "if any transaction in a chain cannot be applied while satisfying database constraints, then neither it nor any transaction dependent upon it will be applied".[^p30-rec] The antecedents pulled in are those "needed in order to satisfy read-write or write-read dependencies".[^p30-rec]

The paper doesn't say what happens when a trusted transaction depends on one that its peer's policy made untrusted, and points to Taylor and Ives for the details.[^p28-pipeline][^p30-rec] Their paper answers it: a peer that trusts an update also trusts its antecedents, at that update's priority, unless the peer has explicitly rejected them.[^taylor]

## What peers share and where they differ

The authors set their model against work whose goal is "a single unified, clean data instance". Theirs is "a peer-centric model of consistency, in which many data items are common across instances, but each is allowed to diverge based on local updates or different trust priorities".[^p31] Our reading: what every peer shares is the published, permanent log of updates. Each peer's database is what that log gives under the peer's own mappings, policies and local edits.

To propagate deletions, the system uses provenance "to determine whether view tuples are still derivable when some base tuples have been removed".[^p29-update] Our reading: a derived tuple goes away when its last derivation goes away. A tuple that can still be derived some other way stays.

Changing policies is left open. The system should tolerate change "at the level of schemas, mappings, and even trust conditions", and the authors are still investigating how to update data instances "when mappings are replaced, added, or removed".[^p32]

## What it assumes

- **One administrator per peer,** who writes its mappings and policies and decides when it exchanges updates.[^p27][^p27-overview]
- **A shared update store** that keeps a permanent record of published updates and timestamps transactions by when they're published.[^p27-overview][^p28-store]
- **Weakly acyclic mappings,** which the update exchange program needs in order to terminate.[^p29-datalog]
- **Provenance as recorded.** Our reading: the paper doesn't mention signatures or authentication, so trust conditions rely on the source IDs and derivations the system records.

## Where we use it

For [#70](https://github.com/kybernetic-systems/mangrove/issues/70), trust for changes:

- **Policies:** per-peer trust conditions on an update's source, the mapping it came through, its content and its derivation, and priorities that both filter updates and settle conflicts. See [Local trust policy](concept-local-trust-policy.md).
- **Building on others' changes:** dependent transactions fail with the transaction they depend on when that one breaks a constraint. See [Changes built on distrusted changes](problem-changes-built-on-distrusted-changes.md).
- **Revoking trust:** previous work isn't rolled back, and changing trust conditions is left open. See [Revoking trust](problem-revoking-trust.md).
- **Defaults:** a peer imports only along mappings its administrator declared.
- **Assumptions:** one administrator per peer, a shared permanent store, and global logical timestamps by publication.
- **What peers with different policies share:** see [Convergence under different trust policies](problem-convergence-under-different-trust-policies.md).

[^p26]: The first page, with the abstract, Section 1, "Introduction", and the journal's details, p. 26.

[^p27]: Section 1, "Introduction", p. 27.

[^p27-ex]: Section 1, Example 1, p. 27.

[^p27-overview]: Section 2, "ORCHESTRA overview", p. 27.

[^p28-pipeline]: Section 2, the paragraph on transforming and filtering updates and Figure 2, p. 28.

[^p28-store]: Section 3, "Archiving updates persistently", p. 28.

[^p28-transform]: Section 4, "Transforming updates", p. 28.

[^p28-exchange]: Section 4.1, "Basic update exchange", p. 28.

[^p29-datalog]: Section 4.1, "Data Exchange Programs", p. 29.

[^p29-update]: Section 4.1, "From Data to Update Exchange", p. 29.

[^p29-prov]: Section 4.2, "Data provenance", and Example 4, p. 29.

[^p30-prov]: Section 4.2, the paragraph after Example 4, p. 30.

[^p30-trust]: Section 4.3, "Trust policies and provenance", and Example 5, p. 30.

[^p30-rec]: Section 5, "Reconciling conflicts among transactions", p. 30.

[^p31]: Section 7, "Related work", p. 31.

[^p32]: Section 8, "Ongoing work", "Mapping evolution", p. 32.

[^taylor]: [Reconciling while Tolerating Disagreement in Collaborative Data Sharing](publication-reconciling-while-tolerating-disagreement.md), Section 4.2, "Replacement and Deletion", first paragraph.
