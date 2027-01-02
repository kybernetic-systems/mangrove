---
description: Green and others on ORCHESTRA's update exchange, filtered by trust conditions over provenance
aliases:
  - Update Exchange with Mappings and Provenance
  - MS-CIS-07-26
  - Trust conditions over provenance
url: https://www.cs.ucdavis.edu/~green/papers/TechReport07.pdf
authors:
  - Todd J. Green
  - Grigoris Karvounarakis
  - Zachary G. Ives
  - Val Tannen
year: 2007
---

# Update Exchange with Mappings and Provenance

"Update Exchange with Mappings and Provenance", by Todd J. Green, Grigoris Karvounarakis, Zachary G. Ives and Val Tannen, gives the formal model and the implementation of update exchange in [ORCHESTRA](publication-orchestra-collaborative-data-sharing.md). Each peer's updates travel along schema mappings to other peers. Every derived tuple carries an expression recording how it was derived. Each peer accepts only the tuples whose derivations pass its trust conditions, a filter "which may cause a peer to reject another’s updates".[^p1] A tuple that can be derived in two ways stays trusted when one derivation is trusted. A tuple whose only derivations use distrusted data is rejected, and so is everything derived only from it.[^p9-ex6][^p10-ex7] A peer's instance is defined by what data should end up where, not by when it arrives.[^p5-static] This is Technical Report MS-CIS-07-26 of the University of Pennsylvania's Department of Computer and Information Science, dated 27 November 2007. It "supersedes the version which appeared in VLDB 2007 [17] and corrects certain technical claims regarding the semantics of our system", in errata in Sections 3.1 and 4.1.1.[^p1]

We read the copy on Todd Green's page, <https://www.cs.ucdavis.edu/~green/papers/TechReport07.pdf>, on 2027-01-02.

## The model

Each peer's administrator "has full control over a local DBMS, its schema, and the conditions under which the peer trusts data".[^p3] Users edit the local instance offline, and their edits go into a local edit log. "Periodically, upon the initiative of P’s administrator", the peer publishes its log to central or distributed storage and takes in the updates other peers have published since its last exchange.[^p4-op] Those updates are translated through the mappings and filtered by the peer's trust conditions, so "only trusted updates are applied to P’s database, whereas untrusted data is rejected".[^p4-op] Afterwards the peer holds the "trusted changes made by participants transitively reachable via schema mappings".[^p2]

Internally, each relation is split into four tables:[^p7-tables][^p8-tables]

- **Local contributions:** the tuples the peer's users inserted, minus those the log later deletes.
- **Rejections:** the tuples "that were not inserted locally and that are rejected through a local curation deletion".
- **Input:** the tuples that mappings bring from other peers.
- **Output:** the local contributions plus the input tuples that aren't rejected. Users query it, and "This table is the source of the data that the peer exports to other peers through outgoing mappings."

Mappings read from a source peer's output table and write to the target peer's input table.[^p8-tables] An edit log is "an ordered list that stores the results of manual curation at the peer".[^p7-assume] Local users can also override imported data, by removing or replacing it.[^p2]

## Trust over provenance

The provenance of a base tuple is a token, its tuple ID. The provenance of a derived tuple is an expression over a semiring. In it, · joins the provenance of the tuples a mapping combined, each mapping is a function, and "+ is used in cases when a tuple can be derived in multiple ways".[^p9-prov] "every summand in a provenance expression corresponds to a derivation tree" for the tuple.[^p9-prov] The authors need to know "not just from which tuples a tuple is derived, but also how it is derived, including separate alternative derivations through different mappings".[^p6-prov] Base tuples carry "globally unique provenance tokens".[^p9-graph] In the implementation a base tuple's token is the tuple itself, because "within any relation, a tuple is uniquely identified by its values".[^p12]

Trust conditions "refer to the other peers, to the schema mappings, and even to selection predicates on the data itself", and each peer sets its own.[^p6-trust] A peer marks each base tuple as trusted or distrusted, and gives each mapping a trust condition.[^p10-assign] To evaluate a tuple's provenance for trust, a peer maps trusted to true and distrusted to false. It reads · as conjunction, "+ represents disjunction", and applying a mapping as the conjunction of the mapping's trust with its arguments.[^p10-assign] The expressions show "when the derivation of a tuple is “tainted” by a peer or by a mapping". For a tuple B(3, 2) derived once through m1 from p3 and once through m4 from p1 and p2, "Distrusting p2 and m1 leads to rejecting B(3, 2) but distrusting p1 and p2 does not."[^p9-ex6] In Example 7 the peer distrusts p2 and trusts the rest, and the tuple evaluates to trusted: "therefore PBioSQL should indeed have accepted (3, 2)".[^p10-ex7]

So one trusted derivation is enough. Section 3.3's prose says a tuple is trusted when it derives "only from trusted tuples",[^p10-assign] and Section 4.1.3 that it "be derivable only from trusted sources and along trusted mappings".[^p13] Our reading: "only" applies to each derivation, since the boolean rule and Example 7 both accept a tuple with one trusted derivation and one distrusted one.

Trust composes along mappings. A peer receives updates through a mapping only if they derive from updates the neighbouring peer trusts and they also meet the receiving peer's own conditions: "the trust conditions specified by a given peer are combined (ANDed) with the additional trust conditions specified by anyone mapping data from that peer. A peer delegates the ability to distrust tuples to those from whom it maps data."[^p10-compose] In the system, trust is applied to the input table, and only trusted tuples that aren't rejected reach the output table.[^p10-internal]

## What becomes of what depends on distrusted data

- **Downstream peers lose it too.** In Example 4, one peer's trust condition rejects B(1, 3), and "As a consequence" a peer that maps from it doesn't get the tuple derived from B(1, 3).[^p6-ex4] Our reading: a peer's instance depends on the trust conditions of every peer upstream of it, not only its own.
- **A rejection reaches what was derived from the rejected tuple.** In Example 3, a local curation deletion of B(3, 2) removes B(3, 2) even though it had two derivations. It also removes B(3, 3) and a tuple of U, both derived from it.[^p5-ex3] Such a rejection "remains rejected by P in future update exchanges".[^p4-op]
- **Dependencies are the derivations, not what an author saw.** Provenance records the tuples a mapping joined.[^p9-prov] A local insertion is a base tuple with its own token,[^p10-assign] so our reading is that nothing records what its author had seen when making it.
- **Dependencies between updates are left out.** The model assumes that "within the set of updates published at the same time by a peer, no data dependencies exist (perhaps because transient operations in update chains were removed [21])".[^p7-assume] It also assumes that the updates to apply "are mutually compatible", leaving conflict reconciliation to Taylor and Ives's algorithm, which the prototype uses.[^p4-apply][^p5-apply] The future work plans "complex transaction models that give rise to data dependencies and conflicts between the update policies of different peers", which "will likely require a transaction provenance model".[^p20-future] Our reading: the question the ORCHESTRA overview leaves open, a trusted transaction that depends on an untrusted one, isn't answered here. The report answers it only for derived tuples.

## Deleting

A deletion removes the tuples that are no longer derivable. The provenance graph can have cycles, where "several tuples are mutually derivable from one another, yet none are derivable from edbs". So each tuple whose provenance a deletion touched is tested for whether it is still derivable "from trusted base data in local contributions tables; those tuples that are not must be recursively deleted".[^p14-del] The algorithm repeats until no more deletions arise.[^p14-del] DRed, by contrast, "will pessimistically remove all tuples that can be transitively derived from the initially deleted tuples. Then it will attempt to re-derive the tuples it had deleted."[^p15] In the experiments, the provenance-based deletion beat full recomputation "even when deleting up to approximately 80% of the instance".[^p18] The Tukwila back-end "does not yet have a complete implementation of deletions".[^p16]

Incremental insertion starts from "already-trusted data (from the prior instance)" and applies the trust conditions as it derives tuples, "to ensure that we only derive new trusted tuples".[^p14-ins] Our reading: this assumes trust conditions don't change between exchanges. The report doesn't say how a peer recomputes its instance when its trust conditions change.

## Whether an instance depends on when a peer exchanged

The semantics is "static, emphasizing what data should end up where, rather than when it arrives", which the authors call "essential in order to provide an intelligible semantics for query answers". The implementation reaches it by "a dynamic, incremental way of achieving this semantics".[^p5-static] A consistent state is one in which the input and output tables are the canonical universal solution for the contributions and rejections tables, and "By definition, after each update exchange the system must be in a consistent state."[^p8-def]

The errata weaken the definition, not the determinism. Computing the instance terminates in polynomial time for weakly acyclic mappings. But the instance computed "is only a universal solution in special cases, such as when the tgds are full (i.e., they contain no existentially quantified variables) or when the rejection tables are all empty", and otherwise "there may be no universal solution at all". So "for the semantics of our system, we define a consistent instance to be the instance computed by the chase". A characterization independent of the chase is left as "an interesting research topic".[^p8-erratum] The Datalog program's result is "well-defined and consistent (in the sense that it agrees with the result produced by the chase)", but "not in general a universal solution".[^p12-erratum]

Our reading: an instance is a function of the published edit logs, the mappings and the trust conditions, those of the peer and those upstream of it, and not of the order in which updates arrived. What depends on time is which logs have been published: other peers see only "data that resulted from the last update exchange" of a peer.[^p4-op] Conflicts between updates fall outside this model.[^p5-apply]

## What peers with different trust share

Each peer may express different levels of trust, so "trust conditions are not always “global”", and "our trust conditions compose along paths of mappings".[^p20-related] Each peer computes everything locally, for anonymity. It imports what others published and "incrementally recomputes its own copy of all peers’ relation instances and provenance — also filtering the data with its own trust conditions as it does so".[^p10-local] Our reading: peers share the published edit logs and the mappings. Trust is an evaluation of provenance under each peer's own assignment, so peers with the same logs, mappings and upstream trust conditions could compute one another's instances. But a peer's output feeds its neighbours only with what it trusted,[^p10-internal] so even the provenance a peer holds reflects trust upstream.

## What it assumes

- **One administrator per peer,** who decides the schema, the trust conditions and when to exchange.[^p3][^p4-op]
- **Weakly acyclic mappings,** so that computing instances terminates.[^p7-assume]
- **No dependencies within a published batch, and no conflicts** in the formal model.[^p7-assume][^p4-apply]
- **Recorded provenance as the basis of trust:** base tuples carry globally unique tokens.[^p9-graph] Our reading: the report doesn't mention signatures or authentication, and a tuple's contributor is known from where the tuple sits, since each peer has a disjoint schema.[^p3]
- **Shared storage** for published edit logs, central or distributed.[^p4-op]

## Later work

Gatterbauer and Suciu describe this system as treating updates "one at a time, in a First-In First-Out manner", with conflicts resolved by priority, so that what a user sees "depends on the order in which the updates are processed". They propose instead showing each user the values that hold in every stable solution of the trust mappings.[^gs-orch] Our reading: their objection concerns conflicts between updates, which this paper leaves outside its model, and which ORCHESTRA's reconciliation handles without rolling back; it doesn't contradict the static semantics of trust over provenance.

## Where we use it

For [#70](https://github.com/kybernetic-systems/mangrove/issues/70), trust for changes:

- **Policies:** per-peer trust conditions on the contributing peer, the mapping and the data, evaluated over provenance. See [Local trust policy](concept-local-trust-policy.md).
- **Delegation:** a peer delegates distrust upstream, and conditions are ANDed along a path, so each step can only narrow what reaches the next.
- **Building on others' changes:** a derived tuple is rejected unless some derivation is wholly trusted, and dependencies between updates are left to future work. See [Changes built on distrusted changes](problem-changes-built-on-distrusted-changes.md).
- **Revoking trust:** a local rejection of imported data persists, and removes what was derived only from it. See [Content trust](concept-content-trust.md).
- **Assumptions and convergence:** an instance defined statically, as the chase of the published logs, as in [Deterministic reconstruction](concept-deterministic-reconstruction.md), and peers that differ by trust. See [Convergence under different trust policies](problem-convergence-under-different-trust-policies.md).

[^p1]: Abstract, p. 1.

[^p2]: Section 1, "Introduction", and its list of challenges, p. 2.

[^p3]: Section 2, "CDSS Update Exchange", first paragraph, p. 3.

[^p4-op]: Section 2, "CDSS operation", p. 4.

[^p4-apply]: Section 2, "Application of updates", p. 4.

[^p5-apply]: Section 2, "Application of updates", continued, p. 5.

[^p5-static]: Section 2.1, "Update Translation and Query Answers", first paragraph, p. 5.

[^p5-ex3]: Section 2.1, Example 3, its last sentence, p. 5.

[^p6-trust]: Section 2.2, "Trust Policies and Provenance", first paragraph, p. 6.

[^p6-ex4]: Section 2.2, Example 4 and the paragraph after it, p. 6.

[^p6-prov]: Section 2.2, the paragraph after Example 4, p. 6.

[^p7-assume]: Section 3.1, "Update Translation", its two assumptions, p. 7.

[^p7-tables]: Section 3.1, "Internal peer schemas", p. 7.

[^p8-tables]: Section 3.1, "Internal peer schemas" continued and "Internal schema mappings", p. 8.

[^p8-def]: Section 3.1, Definition 3.1 and the paragraph after it, p. 8.

[^p8-erratum]: Section 3.1, "Erratum", p. 8.

[^p9-prov]: Section 3.2, "Provenance Expressions and Graphs", second paragraph, p. 9.

[^p9-ex6]: Section 3.2, Example 6, p. 9.

[^p9-graph]: Section 3.2, Definition 3.2, p. 9.

[^p10-assign]: Section 3.3, "Assigning Trust to Provenance", first and second paragraphs, p. 10.

[^p10-compose]: Section 3.3, third paragraph, p. 10.

[^p10-ex7]: Section 3.3, Example 7, p. 10.

[^p10-internal]: Section 3.3, the paragraph after Example 7, p. 10.

[^p10-local]: Section 4, "Performing Update Exchange", second paragraph, p. 10.

[^p12]: Section 4.1.2, "Incorporating Provenance", second paragraph, p. 12.

[^p12-erratum]: Section 4.1.1, Proposition 1 and its "Erratum", p. 12.

[^p13]: Section 4.1.3, "Derivation Testing", first paragraph, p. 13.

[^p14-ins]: Section 4.2, "Incremental Update Exchange", the paragraph on insertion, p. 14.

[^p14-del]: Section 4.2, the paragraphs on deletion and Figure 3, p. 14.

[^p15]: Section 4.2, the paragraph after Example 10, p. 15.

[^p16]: Section 5.2, "Tukwila-based Implementation", last paragraph, p. 16.

[^p18]: Section 6.3, "Incremental vs. Complete Recomputation", p. 18.

[^p20-related]: Section 7, "Related Work", the paragraph on trust, pp. 19–20.

[^p20-future]: Section 8, "Future Work", p. 20.

[^gs-orch]: [Data Conflict Resolution Using Trust Mappings](publication-data-conflict-resolution-using-trust-mappings.md), Section 1, "Introduction", p. 2, the paragraph beginning "Several systems have adopted", and Example 1.2.
