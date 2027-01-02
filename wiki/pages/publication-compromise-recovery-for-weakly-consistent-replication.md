---
description: Mahajan and others on undoing a compromised replica's updates and everything derived from them
aliases:
  - Effective and Efficient Compromise Recovery for Weakly Consistent Replication
  - Polygraph
  - Taint vector
  - Precompromise cut
  - Innocence predicate
url: https://doi.org/10.1145/1519065.1519080
authors:
  - Prince Mahajan
  - Venugopalan Ramasubramanian
  - Ramakrishna Kotla
  - Catherine C. Marshall
  - Thomas L. Rodeheffer
  - Douglas B. Terry
  - Ted Wobber
year: 2009
---

# Effective and Efficient Compromise Recovery for Weakly Consistent Replication

"Effective and Efficient Compromise Recovery for Weakly Consistent Replication", by Prince Mahajan, Venugopalan Ramasubramanian, Ramakrishna Kotla, Catherine C. Marshall, Thomas L. Rodeheffer, Douglas B. Terry and Ted Wobber of Microsoft Research, Silicon Valley, describes Polygraph. Polygraph is a layer over weakly consistent replication. Once a device is known to have been compromised, it removes what the device wrote after the compromise and what was derived from that, brings back older good versions from an archive, and lets every device keep the rest. Its goal is "to undo the direct and indirect effects of updates due to a source known after the fact to have been compromised".[^p131] To decide which versions are innocent, it uses a taint vector that records which replicas influenced each version, and a precompromise cut: what an archive had recorded from each replica before the estimated time of the compromise.[^p132] In its experiments Polygraph lost 1.3% of innocent items, where restoring from a backup lost 65%.[^p141] The paper was published in the proceedings of EuroSys 2009, held in Nuremberg on 1–3 April 2009, on pp. 131–144.[^p131-venue] Wobber and others' later paper on access control defers to it for "tainted versions".[^wobber]

We read the PDF copy in `wiki/sources/`, converted to text, on 2027-01-02. Page numbers are the printed ones.

## The model and what it assumes

- A collection's items are replicated across devices. Each update makes a new version, named by the replica that wrote it and a number from that replica's logical clock. "A new version of an item supersedes older versions from which it was derived."[^p132-model]
- Derivation defaults to one item's lineage: "we assume by default that an updated item derives from the previous version present at the updating replica", and the application can model other cases, such as a version derived from two items. The replication protocol resolves conflicts.[^p133-model]
- "at least one replica must serve as an archive that records all versions that it sees", with the time it first saw each one. A version superseded quickly "might never reach an archive".[^p133-model][^p135-arch]
- "We assume that compromises are detected by an external agent, either a human or an automated system, and that the agent can estimate when the compromise occured."[^p133-model]
- In the basic threat model, "users of a compromised replica cannot tamper with the Polygraph implementation, the underlying replication software, or the operating system". The paper's focus is on keeping "legitimate state changes that take place between compromise and compromise discovery". Misuse counts as well as malice: its example is a child who garbles the contacts on a parent's phone, which then syncs to a laptop and to colleagues' computers.[^p133-threat][^p134]

## Which versions count as innocent

- **Corrupt versions** are those a replica writes after its compromise, and those built on them: "Corrupt updates that are replicated to other devices may serve as the basis for further updates that are thus also corrupted", so "Version C4 is also corrupt because it derives from corrupt version B4."[^p133-threat][^p134]
- **What recovery is judged by:** it is correct "if it ensures that all corrupt versions are removed from the system when the recovery is complete". It is effective to the extent that it recovers the most recent innocent versions, and efficient to the extent that it saves bandwidth.[^p134]
- **The precompromise cut:** "The precompromise cut contains, for each replica, the latest logical time of any version authored by that replica recorded in the archive log before the time of compromise". Because the time of compromise is rarely known, "a conservative estimate should be used".[^p135-cut] The cut also covers a replica's earlier versions that the archive never recorded: "Replica C must have created version C1 before it created C2", so C1 predates the compromise too.[^p136-cut]
- **The taint vector:** it "records, for each replica, the most recent logical time at which that replica updated the item". An update copies the old version's vector and sets the updating replica's own entry.[^p136-taint] The application can narrow it: "if the application can assert that the previous contents of an item have no influence on the new contents, it may choose to eliminate any taint due to past updates". It can also widen it, so that "the new taint vector should derive from the union of the contributing items’ taint". Either way, "the updating replica always leaves its own taint in the taint vector".[^p136-taint]
- **The innocence predicate:** a version is innocent if the cut includes it, if the compromised replica never tainted it, or if the compromised replica's entry in its taint vector lies within the cut. Every other version is suspect.[^p136-pred] So a version built on the compromised device's writes from before the compromise stays innocent.[^p136-pred]
- **Some innocent versions are lost:** "To be correct, Polygraph must suspect all corrupt versions. However, due to practical limitations, some innocent versions may also be suspect."[^p135-retention] "Version A3 is also innocent, but this cannot be proved during recovery because A3 was tainted by B and logged at the archive after the compromise."[^p136-taint]

## What recovery does

- A compromise notification names the replica and "a time after which the compromise occurred". From it the archive computes the cut and builds the innocence predicate, then sends the predicate to every replica. Each replica removes the suspect versions from its store and adds the predicate to its checker. The archive restores the most recent innocent version of each item from its log.[^p137-recovery]
- The check against received versions never expires, because "we do not impose a limit on how long it might take a corrupt version to propagate. Implementing such a limit would require global consensus."[^p137-normal]
- Replicas apply the predicate when it reaches them, and "all replicas need not receive and process innocence predicates at the same time". Their stores can differ for a while: "replicas with different local states may retain different versions", but "replicas will eventually converge to a consistent state".[^p137-recovery][^p135-retention] Versions a replica keeps "can continue to be accessed and updated by users" during recovery.[^p141]
- Predicates travel as ordinary data: "A new item is created for each innocence predicate and the replication software spreads it to all replicas."[^p139]
- **Forgetting what was removed:** a replica's sync summary has to shrink. Versions it once knew to be superseded, which are now the latest innocent ones, "must be dropped from the replica’s knowledge so that the replica will reacquire such versions during future synchronizations". Cimbiosys already needed this to cope with changing partial-replication filters.[^p139]
- **How far back:** "if the log is truncated at time t, it is only possible to recover from compromises that occur subsequent to t".[^p139]

## Several compromises, corrections and archives

- **Several compromises:** a version is innocent only if every compromise's predicate says so. "Replicas compute the logical AND of innocence predicates for different compromises".[^p137-multi]
- **Corrections:** "A newer innocence predicate for the same replica’s compromise overrides the previous innocence predicate (if any) for the same replica’s compromise", and "The issuing archive’s logical time stamp attached to each innocence predicate determines which one is most recent". A mistaken notification "can be safely retracted by issuing a “true” innocence predicate that classifies all versions as innocent". "Polygraph guarantees correctness as long as the last notification is conservative with respect to the actual compromise time."[^p137-multi]
- **Several archives:** each archive may keep its own policy on what it stores. For one compromise, a single archive's word is enough to keep a version: "Replicas compute the logical OR of innocence predicates that are received from different archives for the same compromise". Replicas OR the predicates for each compromise, then AND across compromises.[^p137-multi][^p138]
- **Correctness:** the paper sketches a proof that "All uncompromised replicas eventually remove all corrupt versions". The proof rests on the fact that "all uncompromised replicas eventually receive all innocence predicates".[^p138]

## Untrusted archives and a stronger attacker

- **Signed notifications:** a predicate can carry a compromise notification "signed by a trusted third party", whose signature "indicates that the archive in question is trusted to direct recovery actions related to the specific compromise". Authors sign their versions, so that an archive can't fabricate versions when it replays them.[^p142-archives]
- **A compromised archive:** a cut that is too conservative only loses innocent versions, and several archives "can help avoid denial-of-service failures". A cut that is too liberal breaks correctness. So "replicas revoke all innocence predicates that are issued by archives that are known to be compromised", ignoring "all (past or future)" predicates from that archive, and re-apply the rest.[^p142-archives]
- **The compromise time:** depending on an external agent is "a strong requirement", but "it is hard to imagine making any progress towards compromise recovery without it". "If the reported compromise time is later than the actual compromise time, our system may retain some corrupt versions." How many remain depends in part on "clock skew between the archive and the external agent".[^p142-discussion]
- **An attacker who controls the software:** partner replicas check that each version's taint includes at least its own versionID. Also, "a corrupt replica can manufacture updates that appear to be from the past in logical time". For that, the trusted third party revokes the replica's key and gives the archive a new one: "The archive uses the new key to re-author versions authored by the compromised replica prior to the time of compromise. All versions signed by a revoked key are then treated as suspect." That costs innocent versions and bandwidth. Forward-secure signatures might work better, "restricting the ability to make signatures that appear to be from the past". Sync metadata the attacker corrupts, "thereby obstructing eventual convergence", is left out of scope.[^p143-discussion]
- **Keeping suspect versions:** replicas could keep versions that fail the check, so that a later, more accurate predicate can bring them back locally.[^p143-discussion]

## Results

The experiments ran 10 replicas and an archive, with 1,000 items, then 1,000 updates before the compromise and 1,000 after it. The archive was given the correct compromise time.[^p140] "Backup loses a substantial percentage (65%) of innocent items while Polygraph loses a very small percentage (1.3%)". Backup with taint lost about 22%, and taint without the cut about 11%.[^p141] Polygraph cut recovery traffic more than tenfold.[^p142-summary] Longer propagation delay raised losses under every technique, because "more items generated before the compromise fail to reach the archive until after the compromise time"; for Polygraph the authors add that the archive's information becomes "more out-of-date and therefore less accurate".[^p141][^p142-summary]

## How it compares itself

Lomet and others undo tainted transactions in a database that "assumes a centralized database that supports rollback as well as a complete transaction log"; Polygraph does the same "for a distributed system, but with incomplete logs and asynchronous nodes". Spreitzer and others' protection against corrupt servers "does not entertain the possibility that the originating client (the data source) might be corrupted". As in information-flow systems, Polygraph allows "removing taint in a discretionary fashion".[^p143-related]

Our reading: in Mangrove terms, each copy could act as its own archive, with its receipt log playing the archive log's part. Polygraph's default derivation, from the previous version of the same item, resembles a patch depending on the patch that set the value it replaces. Its cut-off in each author's numbering holds only while a thief can't forge that numbering, which the paper concedes for an attacker who controls the software.

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Building on others' changes:** taint carried along derivations, narrowed or widened by what the application knows.
- **Revoking trust:** a cut-off at a trusted archive's log for an estimated compromise time; predicates that apply for good, can be corrected, and combine by AND across compromises and OR across archives; and back-dating after a key is stolen.
- **Assumptions:** trusted archives, an external agent who detects the compromise and dates it, software the attacker doesn't control, and one recovery authority for every replica.

[^p131]: Abstract, p. 131.

[^p131-venue]: The first page, with the conference's details, p. 131.

[^p132]: Section 1, "Introduction", p. 132.

[^p132-model]: Section 2.1, "System model", p. 132.

[^p133-model]: Section 2.1, "System model", p. 133.

[^p133-threat]: Section 2.2, "Threat model", p. 133.

[^p134]: Sections 2.3, "An example timeline", and 2.4, "Effective and efficient recovery", p. 134.

[^p135-retention]: Section 2.5, "The Polygraph solution", "Replica-local retention", p. 135.

[^p135-arch]: Section 3.2.1, "Archive log", p. 135.

[^p135-cut]: Section 3.2.2, "Precompromise cut", p. 135.

[^p136-cut]: Section 3.2.2, "Precompromise cut", p. 136.

[^p136-taint]: Section 3.2.3, "Taint vector", p. 136.

[^p136-pred]: Sections 3.2.3 and 3.2.4, "Innocence predicate", with Figure 5, p. 136.

[^p137-normal]: Section 3.3.1, "Normal operation", p. 137.

[^p137-recovery]: Section 3.3.2, "Replica compromise", p. 137.

[^p137-multi]: Sections 3.3.3, "Multiple compromises", 3.3.4, "Multiple notifications", and 3.3.5, "Multiple archives", p. 137.

[^p138]: Section 3.3.5, "Multiple archives", and Section 3.4, "Correctness", p. 138.

[^p139]: Section 4, "Implementation", p. 139.

[^p140]: Section 5, "Evaluation", and Section 5.1, "Setup", p. 140.

[^p141]: Sections 5.2, "Effectiveness", 5.3, "Efficiency", and 5.4, "Impact of propagation delay", p. 141.

[^p142-summary]: Sections 5.4, "Impact of propagation delay", and 5.5, "Summary", p. 142.

[^p142-archives]: Section 6, "Untrusted Archives", p. 142.

[^p142-discussion]: Section 7, "Discussion", "Compromise discovery", p. 142.

[^p143-discussion]: Section 7, "Discussion", "Retaining suspect versions" and "Strengthening the threat model", p. 143.

[^p143-related]: Section 8, "Related Work", p. 143.

[^wobber]: [Policy-based Access Control for Weakly Consistent Replication](publication-policy-based-access-control-for-weakly-consistent-replication.md), Section 3.6.2, "Revocation", p. 8.
