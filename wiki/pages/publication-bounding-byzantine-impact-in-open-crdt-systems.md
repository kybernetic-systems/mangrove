---
description: Albouy and others bound Byzantine CRDT writers by a proof of work sized to each update's impact
aliases:
  - Bounded Byzantine CRDTs
  - Bounded impact property
  - Resource-bounded adversary model
url: https://doi.org/10.1145/3806077.3806698
authors:
  - Timothé Albouy
  - Carlos Baquero
  - Abel Dantas
  - Antonio Fernández Anta
  - Davide Frey
  - Francisco Maia
  - César Sánchez
year: 2026
---

# Bounding Byzantine Impact in Open CRDT Systems

"Bounding Byzantine Impact in Open CRDT Systems", by Timothé Albouy, Carlos Baquero, Abel Dantas, Antonio Fernández Anta, Davide Frey, Francisco Maia and César Sánchez, argues that checking updates for validity, as Byzantine fault-tolerant CRDTs do, doesn't stop one writer doing unbounded harm. Many well-formed updates can still do it, from one identity or from many. The paper proposes bounded Byzantine CRDTs. Each update carries a proof of work whose size a cost function sets from the update's impact, such as the size of an increment or the length of a deletion. So an adversary's total impact is bounded by the computing it spends, however many keys it uses.[^p1-abstract][^p2-intro][^p4-bounded] Honest writers pay the same price for each update. The paper puts forward reputation and endorsements as alternatives, and says no one has yet explored them for CRDTs.[^p7-limits][^p6-related] Its ACM reference format places it at the 13th International Workshop on Principles and Practice of Consistency for Distributed Data (PaPoC '26), Edinburgh, 27–30 April 2026, published by ACM, 8 pages.[^p1-ref]

We read it on 2027-01-02, as text converted from its PDF. Each page prints two numbers: its page in the paper, 1 to 8, and its page in the proceedings, 17 to 24. We cite the paper's numbers.

## Why validity isn't enough

- **What Byzantine CRDTs already give.** In Kleppmann's design, a Byzantine node's update "can only be accepted if it is indistinguishable from one coming from a correct node".[^p1-intro] Signatures expose forgery and impersonation, and hash links expose rewritten history and malformed logs.[^p3-detect]
- **What they can't catch.** Operations that are "syntactically valid, causally consistent, and correctly signed, yet semantically harmful", a flood of valid updates "leading to resource exhaustion", and Sybil identities.[^p3-detect]
- **Why capping each update fails.** A counter that allows only `inc(1)` still lets an adversary with many identities add as much as one large increment, so "bounding the impact of individual operations is insufficient without also bounding the rate or total impact of participating replicas".[^p3-counter]
- **A separate layer.** The resource-bounded adversary model is "orthogonal to Byzantine fault tolerance": "We assume existing mechanisms ensure validity and convergence".[^p2-intro]

## The mechanism

- **Cost.** A cost function `C(op, pk, polog) = s` "deterministically computes a target work amount s for a given operation op and identity pk, optionally taking into account the local PO-log". What it measures depends on the data type.[^p3-pow]
- **Work.** The proof is bound to the update's hash, `h = H(op, pk, pred)`, which covers the predecessors. One way to make it is a nonce search, as in hash-based proof of work, and "Verification of the resulting proof is efficient".[^p3-pow][^p4-pow]
- **Examples.** For a counter, `C(inc(n)) = n`, so k increments of one from many identities cost as much as one `inc(k)`. For a sequence, the cost follows the length inserted or deleted, and it can rise for regions that have been edited often, so "zones of the document that receive more attention progressively become harder to change". Sets and registers are left to a companion technical report.[^p4-examples]
- **Acceptance.** "Correct nodes are assumed to verify proofs of work and accept only updates whose proofs satisfy the required difficulty."[^p4-model]
- **The bounded impact property.** An adversary's budget B is "the total amount of work it can perform over some period of time". The property holds if everything the adversary does adds up to at most a function of B, "independent of the number of identities under its control".[^p4-model][^p4-bounded]
- **A bound, not a block:** "bounded impact does not prevent Byzantine nodes from issuing semantically harmful operations; rather, it limits the rate and cumulative magnitude of such harm."[^p4-bounded]
- **Only the issuer works.** Proof-of-work blockchains make miners compete. Here "Only the node issuing an operation has to do the work", so nothing is wasted, and the cost "may be low enough to make it acceptable to humans".[^p5-fair]

## Difficulty without a clock

- **Work time.** The work time of a causally closed view is the sum of its updates' costs, "a deterministic and monotonic notion of progress that is preserved under merges".[^p5-diff]
- **Epochs.** Each update sits at the work time of its causal past, `t(u) = WT(Past(u))`, and belongs to epoch ⌊t(u)/E⌋. This doesn't depend on any total order.[^p5-diff] In Figure 4, two concurrent updates fall into different epochs. The one that merges both branches sits later, and "incurs work = 6 because difficulty doubles in epoch 1".[^p6-fig4]
- **Adjustment.** Each issuer signs the time its own proof of work took. Replicas take the median of these times over an epoch's updates in their view, and set the next difficulty so that an epoch's work takes a target time, such as 200 ms.[^p5-diff]
- **Convergence.** Replicas' difficulties can differ during a partition. But "since difficulty is a deterministic function of the PO-log contents, replicas converge on the same difficulty once communication resumes".[^p5-fair]
- **Effect.** Tuning the difficulty "affects only the rate at which updates can be issued, not their validity or semantics".[^p5-fair]

## Threats it discusses

- **False timings.** The median, or a trimmed mean, means "a minority of adversarial reports cannot arbitrarily skew" the estimate, and each report costs work. So false timings can slow the adjustment but do "not compromise safety, convergence, or the bounded-impact guarantees".[^p6-timing]
- **Back-dating.** A node can issue "causally valid operations anchored in the past to benefit from lower difficulty". These are "indistinguishable from those issued by partitioned honest nodes", so "preventing backdated low-cost injections requires restricting honest nodes as well". The one direction the paper gives is an integration cost for branches whose view is much smaller than the view they join.[^p7-backdate]
- **Rich attackers.** The cost falls unevenly: "well-resourced attackers face lower barriers than individual malicious nodes".[^p7-limits]
- **Cost to honest nodes.** Proof of work "imposes computational and energy costs on all participants, including honest nodes", though less than mining, because every proof goes into the replicated state.[^p7-limits]

## Reputation and endorsements

- **Reputation.** Signed operations let a node's history be credited to it. In an editor, "nodes whose edits are not reverted over the last several epochs could earn reputation spendable on reverting others' edits or making larger modifications". Merges are another contribution anyone can check from the log, since they reduce branching.[^p7-rep]
- **Endorsements.** Nodes could also vouch for one another, "leveraging cryptographically signed certificates".[^p7-rep]
- **Three challenges:**
  - nodes "can strategically farm reputation, or endorse one another" before abusing the trust they built up;
  - which behaviour counts as beneficial depends on the application;
  - "embedding permission schemes into CRDT data structures requires new abstractions that would need to encode evolving memberships and reputation scores".[^p7-rep]
- **A hybrid.** New or unknown participants would do proof of work, and established ones with a good history would do less.[^p7-rep]
- **Unexplored.** "using endorsements and reputation as Sybil-resilience mechanisms in the context of CRDT-based replication remains unexplored".[^p6-related]

## What it assumes

- **Keys as identities:** "The public key is considered to be the node's ID". Each update includes its issuer's key, which signs the update's hash.[^p3-keys] Membership is open: the paper contrasts its approach with "relying on membership assumptions".[^p6-related]
- **A hash-linked partially ordered log.** Correct nodes "only extend and propagate PO-logs that are valid with respect to hash-chain integrity, digital signatures, and causal consistency", and name the maximal elements they know as predecessors.[^p3-keys] A replica identifier or nonce in each update keeps identical concurrent updates apart.[^p2-polog]
- **Validity and convergence from elsewhere,** from existing Byzantine CRDT mechanisms.[^p2-intro]
- **An adversary bounded by computing, not by number.** Its budget "may be distributed arbitrarily across identities".[^p4-model] Our reading: the paper puts no limit on how many nodes are faulty. The one bound on a share is in difficulty adjustment, where adversarial timing reports must be a minority.[^p6-timing]
- **No synchronized clocks.** Difficulty comes from the log "without relying on synchronized clocks or coordination", though issuers report timings they measured locally.[^p5-diff]
- **One rule for everyone.** The difficulty "is locally computed, converges system-wide".[^p3-pow] Our reading: this needs every replica to use the same cost function and the same adjustment rule.
- **One data type in one CRDT instance.** Systems with several data types in one log "are not considered for now".[^p4-fn2]
- **Transient partitions,** in which messages are "delayed rather than corrupted or forged".[^p1-intro]

## What it leaves open

- **Revoking trust.** The paper doesn't cover it. It cites Frey, Gestin and Raynal's finding that deny-lists "require consensus for synchronization, albeit only among a limited set of participants".[^p6-related]
- **Storing versus applying.** The copy describes only one check. Our reading: it doesn't say whether a replica keeps or relays an update that carries too little work. The check isn't fixed by the update's causal past alone either. An epoch's difficulty comes from a median over the updates of the previous epoch in the replica's view, and that set can still grow. So two replicas can disagree on an update's verdict, and one replica's verdict can change, until their views merge.[^p5-diff][^p5-fair]
- **The property's strength.** Our reading: the bound is stated, not proved. It holds only as far as the cost function measures real harm. B is a budget over a period, so it limits a rate, and what an adversary adds over time still grows. The copy has no proofs and no measurements.[^p4-model][^p4-bounded]
- **Rewarding merges.** Our reading: merging many branches raises an update's work time and can move it into a costlier epoch, as Figure 4 shows, while Section 6 would reward merges with reputation. The paper doesn't reconcile the two.[^p6-fig4][^p7-rep]
- **Different rules on different replicas.** Not covered.

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Storage:** it charges a cost to store what untrusted writers send, which [Storage and execution authorization](concept-storage-and-execution-authorization.md) and the still-open question on floods in [Trust in peer-to-peer systems](reference-trust-in-peer-to-peer-systems.md) need. Our reading: a Mangrove copy could ask for work only from keys its policy doesn't cover, before it stores and relays their patches. Its policy would still decide what counts, as [Compute the accepted set from stored patches](decision-compute-the-accepted-set-from-stored-patches.md) records.
- **Costs for each writer:** the cost function takes the issuer's key, and the hybrid charges unknown participants more.
- **Back-dating:** a back-dated update looks like one from an honest node that was partitioned, which [Back-dating](problem-back-dating.md) collects.
- **Endorsements:** its warning about farmed reputation and nodes that endorse each other bears on [Count a patch through its author's grants](decision-count-patches-through-grants.md).
- **Convergence:** its difficulty converges only under one shared rule, which bears on [Convergence under different trust policies](problem-convergence-under-different-trust-policies.md).
- **Earlier work:** it builds on [Making CRDTs Byzantine Fault Tolerant](publication-making-crdts-byzantine-fault-tolerant.md), and says [Byzantine Eventual Consistency](publication-byzantine-eventual-consistency.md) covers "applications inherently immune to Sybil attacks".[^p5-related]

[^p1-abstract]: Abstract, p. 1.

[^p1-intro]: Section 1, "Introduction", p. 1.

[^p1-ref]: The ACM reference format, p. 1.

[^p2-intro]: Section 1, "Introduction", p. 2.

[^p2-polog]: Section 2.2, "Partially Ordered Logs", p. 2.

[^p3-keys]: Section 2.2, the paragraph on key pairs and the list of what correct nodes do, p. 3.

[^p3-detect]: Section 2.2, "Detectable Byzantine Behavior" and "Undetectable Byzantine Behavior", p. 3.

[^p3-counter]: Section 3, "Bounded Byzantine CRDTs", p. 3.

[^p3-pow]: Section 3.1, "Proof-of-Work", p. 3.

[^p4-pow]: Section 3.1, "Proof-of-Work", its first paragraph on p. 4.

[^p4-examples]: Section 3.1, "Counters" and "Editable Sequences", p. 4.

[^p4-model]: Section 3.1.1, "Resource-Bounded Adversary Model", p. 4.

[^p4-bounded]: Section 3.1.2, "Bounded Impact of Byzantine Operations", p. 4.

[^p4-fn2]: Footnote 2, p. 4.

[^p5-diff]: Section 3.1.3, "Adaptive Difficulty and Fairness", pp. 4–5.

[^p5-fair]: Section 3.1.3, its paragraphs after the difficulty formula, p. 5.

[^p5-related]: Section 4, "Related Work", p. 5.

[^p6-fig4]: Figure 4 and its caption, p. 6.

[^p6-related]: Section 4, "Related Work", p. 6.

[^p6-timing]: Section 5, "Security Discussion", the threat of false timings, pp. 6–7.

[^p7-backdate]: Section 5, "Security Discussion", the threat of back-dated operations, p. 7.

[^p7-limits]: Section 6, "Limitations and Alternatives to PoW", its first two paragraphs, p. 7.

[^p7-rep]: Section 6, "Limitations and Alternatives to PoW", its paragraphs on reputation, endorsement and hybrids, p. 7.
