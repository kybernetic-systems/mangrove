---
description: Gatterbauer and Suciu on what each user believes when users trust each other with priorities
aliases:
  - Data Conflict Resolution Using Trust Mappings
  - Priority trust network
  - Stable solution of a trust network
  - BeliefDB conflict resolution
  - Skeptic paradigm
url: https://doi.org/10.1145/1807167.1807193
authors:
  - Wolfgang Gatterbauer
  - Dan Suciu
year: 2010
---

# Data Conflict Resolution Using Trust Mappings

"Data Conflict Resolution Using Trust Mappings", by Wolfgang Gatterbauer and Dan Suciu, defines what each user of a shared database believes when users accept each other's values through trust mappings with priorities. Its answer doesn't depend on the order in which updates arrive, unlike ORCHESTRA-style propagation.[^p1][^p6-order] A user's belief has to trace back, through trust paths that no higher-priority conflicting value overrides, to a value someone entered explicitly. Under that rule, trust cycles can allow several stable solutions. Each user is shown the values that hold in all of them, the certain values, and these take quadratic time to compute.[^p2-intro][^p4-cycles][^p5-thm] Once users can refuse values with constraints, the problem becomes NP-hard in cyclic networks, whether or not the constraints pass to those downstream. The authors propose a third way of handling constraints, the skeptic paradigm, which stays quadratic.[^p3-paradigms][^p9-disc] The paper was published in the proceedings of SIGMOD 2010, pp. 219–230.[^venue]

We read the authors' arXiv version, 1012.3320v1, which is the University of Washington technical report. Its pages 1–12 "correspond to the the SIGMOD 2010 conference paper", with changes made for the reviewers, and the appendix after them adds proofs.[^p1-note] We read its text on 2027-01-02. Citations give the page numbers printed on this copy, not the proceedings' page numbers.

## The model

- **One shared database:** "a community of users is working together to assemble, revise, and curate a shared data repository".[^p1-intro] Each object has a key and one attribute, and users may hold conflicting values for it. The paper treats each object separately.[^p3-model]
- **Trust mappings:** a mapping (z, p, x) means "user x trusts the value from user z with priority p".[^p3-def] A user who has entered a value believes it. Otherwise she takes the value of the highest-priority parent that has a belief, "with ties broken arbitrarily".[^p3-def]
- **Priorities are each user's own:** they "only serve to impose a total preorder on their trusted parties", and priorities set by different users "cannot be compared".[^p2-fn]
- **Scope by object:** "Users’ beliefs may differ from object to object", and each object can have its own trust network.[^p3-model][^p9-bulk] Fast bulk processing assumes that "a user x trusts a user z globally, for all objects", which the authors call "arguably strong".[^p9-bulk][^p20-bulk]

Our reading: a mapping trusts whatever the parent believes, including what the parent took from users it trusts. So trust passes along unboundedly. The only tool for narrowing it is a constraint on values, and no statement says "distrust this person".

## Why order-dependent propagation fails

The authors describe ORCHESTRA's update exchange as treating updates "one at a time, in a First-In First-Out manner". The snapshot it gives "depends on the order in which the updates are processed".[^p2-orch] In Example 1.2, Charlie's jar reaches Alice first. When Bob later enters cow, "the system fails to propagate this to Alice because she already has a data value acquired at an earlier timestamp", although Alice trusts Bob more than Charlie.[^p2-ex] In their second sequence, Charlie changes jar to cow, but jar survives at Alice and Bob because "Alice and Bob trust each other with highest priority". Each keeps jar because the other has it.[^p2-ex] They argue that tracking lineage doesn't fix this easily, because "an update to one value may affect the lineage of many other data values".[^p2-ex]

## Stable solutions, certain and possible values

- **Stable solution:** "a global assignment of values to users such that all trust mappings are satisfied, and that each value has a lineage to a value that was inserted explicitly by some user".[^p2-intro] Formally, "every belief b(x) can be traced to some explicit belief along paths that are not dominated with conflicting values".[^p3-def]
- **No self-supporting beliefs:** in the oscillator network, an arbitrary value u is not a stable solution, "because u doesn’t have a lineage to an explicit belief".[^p4-cycles] This rule is what makes the stale jar of Example 1.2 disappear.
- **Cycles give more than one solution:** "if the network has cycles, then there can be more than one stable solution, even if for each node, the trust mappings impose a total order on its parents". The authors expect cycles, because users "often form groups that mutually trust each other more than others".[^p4-cycles] Ties also give several possible values, even without cycles.[^p16-ties]
- **What each user sees:** v is certain for x if x believes v in every stable solution, and possible if x believes it in some. "Each user’s certain belief represent a snapshot of the conflicting information in the network". When there are several solutions, some users have no certain value.[^p4-cert] The authors "have proposed the certain values as the snapshot to be shown to the user".[^p6-order]
- **A solution always exists:** unlike a general logic program, "every BTN has at least one stable solution".[^p12-exist] Without constraints or ties, an acyclic network has "exactly one stable solution".[^p9-acyclic]
- **Logic programs:** stable solutions "correspond precisely to the stable models of logic programs with negation".[^p2-intro] Certain values are the tuples in all stable models, and possible values the tuples in some.[^p4-lp]

Example 2.6 on p. 4 lists the certain values as "cert(x1 ) = u, cert(x2 ) = v" and the roots' as empty, and Example 2.11 on p. 5 ends with "cert(x1 ) = cert(x4 ) = ∅". Our reading: both are typos. By the algorithm's output, the two roots are certain of v and w, and x1 and x2 have no certain value.[^p4-cert][^p5-thm]

## How it's computed, and at what cost

- **An off-the-shelf solver doesn't scale:** DLV's running time grows exponentially, and it "becomes impractical on graphs larger than 150 nodes".[^p5-lp]
- **Algorithm 1:** it closes the users who have explicit values first. It then copies values along preferred edges where it can. Where it can't, it takes a minimal strongly connected component of the open users and gives every user in it the union of the values entering it.[^p5-thm] It runs in quadratic time in the number of nodes, because "the SCC’s may need to be re-calculated at each iteration".[^p5-thm] In the experiments it ran in near-linear time, "around 0.01 msec per user and trust relation".[^p10-exp] The authors find quadratic cases unlikely in practice: "it seems very unlikely that any reasonable social network shows this regularity".[^p17-worst]
- **No incremental maintenance:** "if an explicit belief is updated, we will simply re-run the algorithm and obtain another consistent snapshot".[^p6-order] The result is "order-invariant: they do not rely on any order in which conflicts are to be resolved", which the authors say "correctly models revoke operations and avoids transient effects".[^p6-order][^p11-concl]
- **Explaining a belief:** the algorithm can keep pointers, so that "each possible value has at least one lineage that the system can return to the user", though not every lineage.[^p6-ext]
- **Who agrees with whom:** an extension computes the pairs of values two users can hold together, in O(n⁴). From these it answers which pairs of users "agree in all stable solutions".[^p6-ext][^p4-cert]
- **Bulk:** when every object has the same mappings, one run fixes the order of steps, and SQL applies it to all objects. The result is "quadratic in the size of the network, but linear in the number of objects".[^p20-bulk]

## Refusals: constraints as negative beliefs

A user's constraint, such as a range, means "she rejects all values that do not satisfy the constraint". A user can also state a negative belief "to refute another user’s statement".[^p2-intro][^p6-neg] "These constraints are used to refuse a value from a trusted user".[^p6-neg] The question is whether refusals travel downstream:

- **Agnostic:** the constraint only filters what its owner accepts and "is not further propagated to other users".[^p2-intro]
- **Eclectic:** "if Alice trusts Bob, then she also trusts Bob’s constraints, and therefore may reject a value from Charlie if that value violates Bob’s constraint".[^p3-paradigms]
- **Skeptic:** "each data value v is augmented with a constraint that rejects all other data values except v". A user who rejects the value she was offered therefore passes on a refusal of everything.[^p3-paradigms][^p7-paradigms]

For the agnostic and eclectic paradigms, deciding whether a value is possible is NP-complete, and deciding whether it is certain is coNP-complete.[^p8-hard] That hardness "holds under the assumption that the network is cyclic". In an acyclic network, all three paradigms have one solution and can be computed in polynomial time.[^p9-disc][^p9-acyclic] The skeptic paradigm stays quadratic even with cycles, and the authors "propose the Skeptic paradigm as the basis for conflict resolution".[^p9-disc] As a clue to why, they point out that "The preferred union for Skeptic is associative", while the other two are not.[^p9-disc] "The paradigm is chosen by the system administrator and applied to all users."[^p7-paradigms]

## What it assumes

- **One shared database, and a global view of it:** the algorithm takes the whole network, with every user's mappings and explicit values, as input.[^p1-intro][^p5-thm] Our reading: a user's belief depends on the mappings of everyone upstream of them, so nobody can compute it from their own policy alone.
- **An administrator** who chooses the paradigm for everyone.[^p7-paradigms]
- **One value per object per user,** and independent objects: a value doesn't depend on values of other objects.[^p3-model]
- **No ties when there are constraints,** unless a random order of equal parents is imposed.[^p7-paradigms][^p19-ties]
- Our reading: the paper doesn't discuss authentication or dishonest users, or changing the trust mappings themselves. It covers revocation only for explicit values.

## Where we use it

For [#70](https://github.com/kybernetic-systems/mangrove/issues/70), trust for changes:

- **Policies:** each user's own prioritized mappings, which can be scoped by object, and constraints that refuse values. Nothing in the model distrusts a person. See [Local trust policy](concept-local-trust-policy.md).
- **Delegation:** trusting a user means taking whatever that user believes, from anyone they trust. Only constraints narrow this. Refusals by constraint make the problem NP-hard in cyclic networks, whether or not they propagate, unless the skeptic paradigm is used. See [Linked trust](concept-linked-trust.md).
- **Revoking trust:** withdrawing an explicit value is handled by recomputing. Every belief must trace to a current explicit value, so what depended only on the withdrawn value disappears, including beliefs that a trust cycle supported.
- **Defaults:** a user's own value beats everything she trusts. A user with no value and no parent holding one believes nothing.
- **Assumptions and convergence:** one global snapshot, independent of order, computed from everyone's mappings. Certain values are what holds in every stable solution, and users can be checked for agreement in all of them. See [Convergence under different trust policies](problem-convergence-under-different-trust-policies.md) and [Deterministic reconstruction](concept-deterministic-reconstruction.md).

It builds on [Reconciling while Tolerating Disagreement in Collaborative Data Sharing](publication-reconciling-while-tolerating-disagreement.md), which it cites for trust mappings, and it contrasts its result with [Update Exchange with Mappings and Provenance](publication-update-exchange-with-mappings-and-provenance.md).[^p1][^p2-orch]

[^p1]: Section 1, "Introduction", p. 1, the paragraph beginning "Recent work has proposed trust mappings", and the abstract.

[^p1-note]: The note at the foot of p. 1.

[^p1-intro]: Section 1, "Introduction", first paragraph, p. 1.

[^p2-orch]: Section 1, p. 2, the paragraph beginning "Several systems have adopted".

[^p2-ex]: Section 1, Example 1.2 and the paragraphs after it, p. 2.

[^p2-intro]: Section 1, p. 2, the paragraphs beginning "In this paper we propose", "Secondly, we study" and "The simplest way to handle constraints".

[^p2-fn]: Section 1, footnote 2, p. 2.

[^p3-paradigms]: Section 1, p. 3, the paragraph continuing from p. 2 on the eclectic and skeptic paradigms.

[^p3-model]: Section 2, "Basic Conflict Resolution", its opening paragraphs, p. 3.

[^p3-def]: Section 2, Definitions 2.2 to 2.4 and the paragraphs between them, p. 3.

[^p4-cycles]: Section 2, Example 2.6 and the paragraph after it, p. 4.

[^p4-cert]: Section 2.1, "Problem Statements", Definition 2.7 and the list after it, p. 4.

[^p4-lp]: Section 2.3, "Logic Programming and Stable Models", pp. 4–5.

[^p5-lp]: Section 2.3, the paragraph after Example 2.10, p. 5.

[^p5-thm]: Section 2.4, "An Algorithm for Conflict Resolution", Algorithm 1, Example 2.11 and Theorem 2.12, p. 5.

[^p6-order]: Section 2.5, "Discussion and Extensions", first two paragraphs, pp. 5–6.

[^p6-ext]: Section 2.5, "Retrieving lineage" and "Pairs of possible values", with Proposition 2.13, p. 6.

[^p6-neg]: Section 3, "Conflict Resolution with Constraints", its opening paragraphs, p. 6.

[^p7-paradigms]: Section 3.1, "Three Paradigms", the paradigms, Definition 3.3 and the paragraph before it, p. 7.

[^p8-hard]: Section 3.2, "The Complexities", Theorem 3.4, p. 8.

[^p9-disc]: Section 3.3, "Discussion", p. 9, and Theorem 3.5, p. 9.

[^p9-acyclic]: Section 3.3, Proposition 3.6, p. 9.

[^p9-bulk]: Section 4, "Extension to Bulk Processing", assumptions (i) and (ii), p. 9.

[^p10-exp]: Section 5, "Experiments", p. 10.

[^p11-concl]: Section 7, "Conclusions", p. 11.

[^p12-exist]: Appendix A, the paragraph after Lemma A.1, p. 12.

[^p16-ties]: Appendix B.4, Example B.1, p. 16.

[^p17-worst]: Appendix B.5, "Quadratic worst case scenario", the closing remark, p. 17.

[^p19-ties]: Appendix B.9, "Conflict resolution with constraints and ties", pp. 19–20.

[^p20-bulk]: Appendix B.10, "Details on Bulk Inserts", p. 20.

[^venue]: The DOI's record at Crossref, https://api.crossref.org/works/10.1145/1807167.1807193, read 2027-01-02.
