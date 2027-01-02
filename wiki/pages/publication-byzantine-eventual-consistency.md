---
description: Kleppmann and Howard prove which invariants peers can keep however many peers are Byzantine
aliases:
  - Byzantine Eventual Consistency and the Fundamental Limits of Peer-to-Peer Databases
  - Byzantine eventual consistency
  - BEC
  - Byzantine causal broadcast
url: https://arxiv.org/abs/2012.00472
authors:
  - Martin Kleppmann
  - Heidi Howard
year: 2020
---

# Byzantine Eventual Consistency and the Fundamental Limits of Peer-to-Peer Databases

"Byzantine Eventual Consistency and the Fundamental Limits of Peer-to-Peer Databases", by Martin Kleppmann and Heidi Howard, proves a limit on peer-to-peer databases. Peers can keep the application's invariants without coordinating, however many of them are Byzantine, exactly when the transactions are invariant-confluent. When they aren't, no such algorithm exists.[^p1-intro][^p3-thm] The paper calls the model it reaches Byzantine Eventual Consistency (BEC). It builds BEC from a causal broadcast over a hash graph of signed messages, with a replication algorithm for relational tuples on top. It proves both correct and measures a prototype.[^p1-abstract][^p2-contrib] It's a preprint, posted to arXiv's cs.DC section on 1 December 2020.[^p1-arxiv]

We read arXiv version 1, as text converted from its PDF, on 2027-01-02. Its pages are numbered from p. 2, and p. 1 is the first page.

## What it adds to Kleppmann's workshop paper

[Making CRDTs Byzantine Fault Tolerant](publication-making-crdts-byzantine-fault-tolerant.md), from 2022, describes the hash graph and a validity check that looks only at an update's causal past, and it leaves its central claim as a conjecture. This earlier paper adds the following:

- **A limit with both directions.** Its theorem is "both a negative (impossibility) and a positive (existence) result".[^p4-disc]
- **Invariants over a relational database.** It gives rules for which updates are safe under common constraints, and a replication algorithm for tuples.[^p10-table][^p10-alg3]
- **Proofs.** They cover the broadcast and the replication algorithm, and "do not make any assumptions about the sender of a message".[^p17-sender]
- **A reconciliation protocol and its cost.** See "Byzantine causal broadcast".
- **Required signatures.** A received message counts only with "a valid signature over message m by a legitimate replica in the system".[^p6-check] The workshop paper makes signing optional.
- **The same-rule assumption, stated outright.** Replicas agree on which updates are safe because "We assume that all correct replicas use the same invariants".[^p16-b1]

## The limit

- **Invariant confluence.** A set of transactions is I-confluent for an invariant when "different replicas can independently execute subsets of the transactions, each ensuring that I is preserved, and we can be sure that the result of merging the updates from those transactions will still satisfy I". The definition assumes that updates from concurrent transactions commute.[^p2-iconf] The term comes from [Coordination Avoidance in Database Systems](publication-coordination-avoidance.md), which defines it for systems with no Byzantine faults.[^p2-bailis]
- **The theorem.** Assume any subset of replicas may be Byzantine. Then "there exists a fault-tolerant algorithm that ensures BEC if and only if the set of all transactions executed by correct replicas is I-confluent with respect to each of the invariants".[^p3-thm] Fault-tolerant is defined weakly, as "able to commit transactions while at most one replica is crashed or unreachable".[^p3-ft]
- **Why.** Two correct replicas run conflicting transactions, and every other replica is faulty. The faulty ones "may fail to inform p about q’s conflicting transaction". Each correct replica therefore commits. Once each applies the other's update, the merged state breaks the invariant.[^p4-proof]
- **Consequences.** A cryptocurrency can't be immune to Sybil attacks, because payments from one payer aren't I-confluent.[^p4-disc] A mixed design is possible: "a Byzantine consensus algorithm need only be used for those transactions that are not I-confluent". For example, an auction could "aggregate bids in an I-confluent manner, and only require consensus to decide the winning bid".[^p4-disc2]
- **Unsafe updates** (Table 1):
  - A foreign key is unsafe for an update that "Deletes a tuple from the constraint’s target relation".
  - Uniqueness is unsafe for an insert of a "user-chosen value", which "may be safe if the value is determined by the hash of the message containing the update".
  - A non-negative attribute is unsafe for an update that "Subtracts a positive amount".
  - For a materialized view, "All updates are safe, provided materialized view is updated after applying updates".[^p10-table]
- **Monotonicity.** The paper relates I-confluence to "logical monotonicity" and the CALM theorem, "which states that coordination can be avoided for programs that are monotonic".[^p12-calm]

## The model and what it assumes

- **Any number of faulty peers, all equal:** "We allow any subset of replicas to be faulty", and replicas are "equal peers, making no distinction e.g. between clients and servers".[^p2-model]
- **Keys:** each replica has a private key, and its public key is known to all. Membership is open, since "one replica may add another replica to the system by informing the existing replicas about the new replica’s public key".[^p3-keys]
- **No clock:** "we do not assume any clock synchronization". Replicas need only a timer for periodic tasks.[^p3-time]
- **Connected correct replicas:** the correct replicas must "form a single connected component". Otherwise, "if two correct replicas can only communicate via faulty replicas, then no algorithm can guarantee data exchange between those replicas", which is an eclipse attack.[^p3-conn]
- **Collision-resistant hashes.**[^p6-defs]
- **One set of invariants, known to every replica.**[^p3-thm][^p16-b1]
- **Read committed isolation, not serializable.**[^p3-bec]

BEC strengthens strong eventual consistency with atomicity, causal consistency and "Invariant preservation: The state of a correct replica always satisfies all of the application’s declared invariants". Its point is that "faulty replicas cannot permanently corrupt the state of correct replicas".[^p3-bec]

## Byzantine causal broadcast

- **Messages:** each message holds a value, a set of predecessor hashes and a signature. "Predecessors are also known as causal dependencies." The graph is acyclic, "because the presence of a cycle would imply knowledge of a collision in the hash function".[^p6-defs]
- **Dependencies record what the sender saw:** a new message names the current heads of everything its sender has delivered.[^p6-bcast][^p7-alg1] So "every message previously broadcast or delivered by this replica becomes a (direct or indirect) predecessor of the new message".[^p15-causal]
- **Reconciliation:**
  - Two replicas exchange heads and then request the hashes they lack. They "work their way from the heads along the paths of predecessors, until they reach the common ancestors".[^p8-recon]
  - "a correct replica will not deliver messages without a complete predecessor graph", and "After reconciliation, both replicas have delivered the same set of messages".[^p8-recon]
- **What a faulty peer can do:**
  - In a run that terminates, it can only "omit heads, or ... extend the set M with well-formed messages".
  - In a run that never terminates, "no messages are delivered and M is never updated".[^p9-disc]
- **Vector clocks fail:** a faulty replica can issue "two different messages, A and B, with the same vector timestamp", so "vector clocks can be corrupted by a faulty replica".[^p5-vc]
- **Cost:**
  - With Bloom filters, reconciliation takes "1.03 round trips on average", with "a near-constant overhead of approximately 1 kB".
  - But "In our prototype, all replicas correctly follow the protocol."[^p11-eval]
- **Storage:** "the set M grows monotonically". History can be truncated only "If the set of replicas in the system is known".[^p9-disc]

## Checking each update

- **Two conditions:**
  - The update must be safe for every invariant. An update is unsafe "if applying that update could cause the set of transactions to no longer be I-confluent".[^p10-alg3]
  - Every deletion must be "for tuples that were inserted by a message that causally precedes m".[^p10-alg3]
- **Deterministic:** safety is "a function of only the updates and the invariants, without depending on the current replica state". Unsafe updates from faulty replicas "must be ignored by correct replicas".[^p10-alg3]
- **Tuples named by hash:**
  - Each inserted tuple is tagged with its message's hash. Deletions then "unambiguously reference the element of S to be deleted, even if multiple replicas concurrently insert the same tuple into the same relation".
  - "updates are performed by deletion and re-insertion".[^p10-alg3]
  - The example ignores DDL.[^p10-alg3]
- **Same verdict everywhere:** both conditions give the same result on every correct replica. The predecessor set "is unambiguously determined by m’s causal dependency hashes".[^p16-b1]
- **Only the causal past counts.** Our reading: the check never consults concurrent messages, and a verdict never changes once reached.

## What it leaves open

- **Who may change what.** The paper checks signatures and invariants, not permissions.[^p6-check][^p10-alg3] Our reading: suppose a write relies on a grant, and a revocation deletes the grant. That has the shape of a foreign key whose target is deleted, which Table 1 marks unsafe. By the theorem, then, no coordination-free algorithm can promise that no correct replica ever holds a write whose grant was revoked concurrently, if any number of peers may be Byzantine. Systems that void concurrent uses instead undo writes after applying them, which BEC's invariant-at-all-times rules out.
- **Different rules.** Convergence of state rests on shared invariants.[^p16-b1] Our reading: delivery doesn't depend on the validity rule, only on a legitimate signature and a complete predecessor graph. So copies with different rules could still agree on the set of messages, provided they share the set of legitimate keys and relay everything.
- **Updates built on invalid ones.** The paper doesn't say what happens to them. Our reading of Algorithm 3: an invalid message is still delivered and stays in M. Correct replicas' later heads can name it. A successor is judged on its own, and a deletion of a tuple the invalid message would have inserted passes the predecessor check and removes nothing. Because an update is delete plus re-insert, a successor that replaces such a tuple still inserts its own.[^p10-alg3][^p16-b2]
- **Derived data.** A value kept as a materialized view stays safe if the view is recomputed after each update.[^p10-table]
- **Back-dating.** A faulty peer can "omit heads" in reconciliation and "extend the set M with well-formed messages".[^p9-disc] Our reading: since it chooses the predecessors of the messages it makes, it can make one that claims an old past.
- **Approvals and endorsements:** not covered.
- **The authors' open questions** include "How can we formalize Table 1", and whether a problem is solvable without coordination exactly when it's "immune to Sybil attacks in a Byzantine context".[^p12-open]

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** a check that depends only on a patch, its causal past and shared rules gives the same verdict everywhere. The limit says which constraints can be kept at all without coordination.
- **Building on others' changes:** judging each update alone, and naming a replaced row by the hash of the patch that inserted it.
- **Revoking trust:** why a check on the causal past can't reach concurrent changes, and why heads can be omitted.
- **Assumptions:** no clock, no quorum, connected correct peers, shared invariants and a known set of keys.
- **Review questions:** dependencies record everything the author saw; agreement on messages apart from agreement on state; views over refused data.

[^p1-abstract]: Abstract, p. 1.

[^p1-intro]: Section 1, "Introduction", p. 1.

[^p1-arxiv]: The arXiv stamp on p. 1.

[^p2-contrib]: Section 1, the list of contributions, pp. 1–2.

[^p2-iconf]: Section 2.2, "Invariant confluence", p. 2.

[^p2-bailis]: Section 2.2, the paragraph on Bailis and others, p. 2.

[^p2-model]: Section 2.3, "System model", p. 2.

[^p3-keys]: Section 2.3, "System model", pp. 2–3.

[^p3-time]: Section 2.3, "System model", p. 3.

[^p3-conn]: Section 2.3, with Figure 1, p. 3.

[^p3-bec]: Section 3.1, "Definition of BEC", p. 3.

[^p3-ft]: Section 3.2, "Existence of a BEC algorithm", p. 3.

[^p3-thm]: Section 3.2, Theorem 3.1, p. 3.

[^p4-proof]: Section 3.2, proof of Theorem 3.1, p. 4.

[^p4-disc]: Section 3.3, "Discussion", p. 4.

[^p4-disc2]: Section 3.3, "Discussion", its last paragraph, p. 4.

[^p5-vc]: Section 4.3, "Vector clocks", with Figure 4, pp. 5–6.

[^p6-defs]: Section 5.1, "Definitions", pp. 5–6.

[^p6-bcast]: Section 5.2, "Algorithm for Byzantine Causal Broadcast", p. 6.

[^p6-check]: Section 5.2, the paragraph on receiving msgs, p. 6.

[^p7-alg1]: Algorithm 1, line 2, p. 7.

[^p8-recon]: Section 5.2, p. 8.

[^p9-disc]: Section 5.4, "Discussion", p. 9.

[^p10-table]: Table 1, p. 10.

[^p10-alg3]: Section 5.5, "BEC replication using causal broadcast", with Algorithm 3, p. 10.

[^p11-eval]: Section 6, "Evaluation", p. 11.

[^p12-calm]: Section 7, "Related work", p. 12.

[^p12-open]: Section 8, "Conclusions", p. 12.

[^p15-causal]: Appendix A, proof of Lemma A.1, p. 15.

[^p16-b1]: Appendix B, Lemma B.1 and its proof, p. 16.

[^p16-b2]: Appendix B, proof of Lemma B.2, p. 16.

[^p17-sender]: Appendix B, after Lemma B.2, p. 17.
