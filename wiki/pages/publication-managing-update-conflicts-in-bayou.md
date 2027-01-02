---
description: Terry and others on Bayou's dependency checks, merge procedures and primary-committed writes
aliases:
  - Bayou
  - Managing Update Conflicts in Bayou
  - Primary commit
  - Tentative and committed writes
  - Dependency checks
  - Merge procedures
url: https://doi.org/10.1145/224056.224070
authors:
  - Douglas B. Terry
  - Marvin M. Theimer
  - Karin Petersen
  - Alan J. Demers
  - Mike J. Spreitzer
  - Carl H. Hauser
year: 1995
---

# Managing Update Conflicts in Bayou

"Managing Update Conflicts in Bayou, a Weakly Connected Replicated Storage System", by Douglas B. Terry, Marvin M. Theimer, Karin Petersen, Alan J. Demers, Mike J. Spreitzer and Carl H. Hauser of Xerox PARC, describes Bayou. Bayou is a replicated store in which clients read and write any copy.[^p173-model] Each write carries its own test for a conflict and its own code for resolving one. Every write stays tentative until one server, the primary, commits it into a final order.[^p174-model][^p177-tentative][^p177-primary] The paper shows how copies reach the same data without synchronized clocks, by rolling back and redoing writes in one order. It also shows how checking a writer's rights a second time, when the primary commits, lets a revocation take effect without notifying every copy.[^p177-clocks][^p180-ac] It appears on pp. 172–183, and its first page prints "SIGOPS ’95 12/95 CO, USA".[^p172]

We read a scan of the published version, as a PDF and as text converted from it, on 2027-01-02.

## Writes that carry their own conflict rules

A Bayou Write carries, beside its update, "information that lets each server receiving the Write decide if there is a conflict and if so, how to fix it".[^p174-model] The paper's tenet is that "storage systems must provide means for an application to specify its notion of a conflict along with its policy for resolving conflicts".[^p174-semantics]

- **Dependency checks:** a query and its expected result. "A conflict is detected if the query, when run at a server against its current copy of the data, does not return the expected result." The check is "a precondition for performing the update": "If the check fails, then the requested update is not performed", and the write's merge procedure runs instead.[^p175-check]
- **What the writer saw, or what the write needs:** the writer chooses. A check can find write-write conflicts by testing that the values being updated "have not changed from the values they had at the time the Write was submitted". It can also name "the expected values of any data items on which the update depends, including data items that have been read but are not being updated".[^p176-check] For a transfer of $100, traditional optimistic concurrency control would check that the balance the writer read hasn't changed, but "The real requirement, however, is that the account have at least $100, and this can easily be specified in the Write’s dependency check."[^p176-check] A new program binary needs only "a dependency check of the sources" it came from, not its old value: "this need not be included".[^p176-check]
- **Constraints:** because a check can read anything in the copy, checks can enforce "integrity constraints on the data".[^p176-check]

## Merge procedures

- **Code that travels with the write:** merge procedures are included with each write. They "can perform arbitrary Reads on the current state of the server’s replica" and produce a revised update. Detecting the conflict, running the procedure and applying the result "is performed atomically at each server".[^p176-merge]
- **Alternatives:** the meeting scheduler's write lists other acceptable times. If none is free, its procedure writes the meeting to an error log instead.[^p175-fig3]
- **Leaving it to a person:** when no automatic resolution is possible, the procedure "is expected to produce a revised update that logs the detected conflict in some fashion that will enable a person to resolve the conflict later". By convention "most Bayou data collections include an error log for unresolvable conflicts", which is "outside the domain of the Bayou storage system".[^p176-merge] Application programmers write the procedures as templates, so users deal with them only when automatic resolution fails.[^p176-merge]
- **Copies stay available:** replicas stay readable and writable while conflicts wait, at a cost: "newly issued Writes may depend on data" that is in conflict, which "may lead to cascaded conflict resolution".[^p176-merge]
- **Per write, not per type:** unlike the resolvers of Coda and Ficus, merge procedures "can vary for individual Write operations rather than being associated with the type of the updated data".[^p176-merge]

## One order, rolled back and redone

- **Same writes, same data:** each server keeps an ordered log of writes and the data that executing them gives.[^p174-model] Bayou guarantees that "two servers holding the same set of Writes will have the same data contents", because writes run in one well-defined order and "the conflict detection and merge procedures are deterministic so that servers resolve the same conflicts in the same manner".[^p176-consistency]
- **Determinism:** a merge procedure "cannot access time-varying or server-specific “environment” information such as the current system clock or server’s name". Every server sets the same limits on its resources, so a procedure that exceeds them fails in the same way everywhere.[^p177-determinism]
- **No commuting:** since procedures are arbitrary, Bayou can't tell whether writes commute, and doesn't try "to determine whether two Writes commute or to transform two Writes so they can be reordered".[^p177-commute]
- **Undo and redo:** writes arrive out of order and servers apply all they know, so servers undo writes and execute them again in the right order. How often a write runs again "depends only on the order in which Writes arrive via anti-entropy and not on the likelihood of conflicts involving the Write".[^p177-undo] A write can give different results each time it runs, depending on what precedes it.[^p177-stable]

## Tentative and committed writes

- **Two states:** "When a Write is accepted by a Bayou server from a client, it is initially deemed tentative." Tentative writes are ordered by the timestamps their accepting servers gave them, and "Committed Writes are ordered according to the times at which they commit and before any tentative Writes."[^p177-tentative]
- **No synchronized clocks:** timestamps only need to be "monotonically increasing at each server". Paired with the server's ID, they give a total order, and servers keep logical clocks.[^p177-clocks]
- **Stability:** "A Write operation becomes stable when the set of Writes that precede it in the server’s Write log is fixed." Deciding stability from all servers' clocks was rejected, because "a server that remains disconnected can prevent Writes from stabilizing".[^p177-stable]
- **A primary commits:** "one server designated as the primary" commits writes. The order it commits them in spreads to other servers by anti-entropy, and "In all other respects, the primary behaves exactly like any other server." Each data collection can have a different primary.[^p177-primary] "Any commit protocol that prevents different groups of servers from committing updates in different orders would meet Bayou’s needs". A primary beats two-phase commit because "it alleviates the need to gather a majority quorum of servers", which mostly disconnected laptops rarely could.[^p177-primary]
- **Where the primary sits:** the primary can be the laptop where most updates happen. Then "the user’s updates to his own calendar commit immediately", because the primary was chosen "to coincide with the locus of update activity".[^p178-primary]
- **Without the primary:** "Writes accepted by other servers simply remain tentative" until they reach it. Writes held on a disconnected server "could be committed after Writes with later timestamps".[^p178-primary]
- **Agreement within a cluster:** "Enforcing a global order on tentative, as well as committed, Writes ensures that an isolated cluster of servers will come to agreement on the tentative resolution of any conflicts that they encounter." That resolution becomes the final one if no conflicting writes come from outside the cluster.[^p177-cluster]

## What people see of tentative data

- **Shown as tentative:** the meeting scheduler greys out reservations that "may remain “tentative” for awhile".[^p173-apps]
- **Derived data can change:** in the bibliographic database, "A user must be aware that the assigned keys are only tentative and may change when the entry is “committed.”" Someone who cites an entry by its tentative key has to check the key again once the entry commits.[^p173-apps]
- **Two views:** "When a Write is tentative, its effect appears in the full view but not in the committed view", and since a tentative delete removes a tuple only from the full view, "neither view is a subset of the other".[^p178-views][^p179-views]
- **Asking about stability:** a client can ask a server whether a write is stable, though "The answer may vary, of course, depending on which server is contacted". A client can also choose to read only stable data.[^p177-stable]

## Access control

- **Scope:** authorization is "at the granularity of a whole data collection, which is the unit of replication", with Read, Write and Server privileges.[^p180-ac] Bayou can't count on reaching a server, so "the design cannot rely on an online, trusted authentication server".[^p179-ac]
- **Root:** certificates are signed by "a single trusted signing authority with a well-known public key"; moving to a hierarchy or web of authorities "would not be difficult".[^p180-ac]
- **Grant, delegate, revoke:** an AC certificate grants a privilege on a collection. A D certificate delegates "his privileges encoded in certificate C to another user". An R certificate revokes a certificate, and "the user whose public key is PY must also have originally signed certificate C".[^p180-ac]
- **Revocations in the data:** revocation certificates are "stored by Writes to, and hence propagated with, the data collections to which they apply".[^p180-ac]
- **Checking:** a server checks that a certificate and any delegations in it "have not been revoked to the server’s knowledge". It will "preempt the session if it is notified of a revocation that affects a certificate associated with the session".[^p180-ac]
- **Two checks on writes:** the accepting server checks the writer's rights, and they're checked "again at the primary when the Write is committed". Other servers "trust that the accepting server has correctly checked the user’s privileges".[^p180-ac] The second check "ensures that revocations of Write privileges can be applied at the primary and guarantees that any “bad” Write attempting to commit after such a revocation will be rejected". It works "without having to ensure that every server to which such a user could connect has been notified of the revocation".[^p180-ac]
- **Why one check is enough:** a merge procedure can write different data each time it runs, and one check suffices only "because of the whole-data-collection access control model". "More fine-grained access control would require careful design modifications."[^p180-ac] Merge procedures run with "the access credentials of the user who submitted the conflicting Write".[^p182]
- **Cost:** a tentative write "is about 10 times that of a committed Write" in size, and over half of it is "the access control certificate required for security".[^p181]

Our reading: the primary's commit order closes the past for revocations. A write committed after a revocation is refused whenever it was made, so a back-dated write gains nothing, and neither does an honest write that was delayed. The paper doesn't say what becomes of later writes whose dependency checks or merge procedures read what a refused write would have written. By its model they are executed again against a state without it.

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Building on others' changes:** dependency checks are preconditions on the state a write is applied to, not references to earlier writes, and the writer chooses between what it saw and what it needs. It warns of cascaded resolution, and shows tentative results that can change.
- **Revoking trust:** revocations travel as writes, and rights are checked again when the primary commits, so no trusted clock is needed. It bears on [Concurrent revocation](problem-concurrent-revocation.md) and [Back-dating](problem-back-dating.md).
- **Delegation:** delegation certificates, and revocation only by the certificate's signer.
- **Policies:** the scope is the whole collection, and finer scopes would need redesign.
- **Assumptions:** one primary and one signing authority for each collection, one total order, deterministic merge procedures, and servers that trust each other's checks, with no synchronized clocks.
- **Endorsements and defaults:** not covered.

It is an early [finality arbiter](concept-finality-arbiter.md). It also bears on [approval bound to the reviewed state](concept-approval-bound-to-reviewed-state.md), because preconditions are checked again at every new position, and on [leaving conflict resolution to people](decision-people-resolve-conflicts.md), because merge procedures log what they can't resolve for a person.

[^p172]: The first page, p. 172.

[^p173-apps]: Section 2.1, "Meeting room scheduler", and Section 2.2, "Bibliographic database", p. 173.

[^p174-model]: Section 3, "Bayou’s Basic System Model", p. 174.

[^p174-semantics]: Section 4.1, "Accommodating application semantics", p. 174.

[^p175-check]: Section 4.2, "Dependency checks", p. 175.

[^p175-fig3]: Figure 3, "A Bayou Write Operation", p. 175.

[^p176-check]: Section 4.2, "Dependency checks", p. 176.

[^p176-merge]: Section 4.3, "Merge procedures", p. 176.

[^p176-consistency]: Section 5, "Replica Consistency", p. 176.

[^p177-commute]: Section 5, "Replica Consistency", its paragraph on commuting writes, p. 177.

[^p177-tentative]: Section 5, "Replica Consistency", its paragraph on tentative writes, p. 177.

[^p177-clocks]: Section 5, "Replica Consistency", its paragraph on timestamps, p. 177.

[^p177-cluster]: Section 5, "Replica Consistency", its paragraph on a global order, p. 177.

[^p177-undo]: Section 5, "Replica Consistency", its paragraph on undoing writes, p. 177.

[^p177-determinism]: Section 5, "Replica Consistency", its last paragraph, p. 177.

[^p177-stable]: Section 6, "Write Stability and Commitment", its first four paragraphs, p. 177.

[^p177-primary]: Section 6, "Write Stability and Commitment", its paragraphs on the primary, p. 177.

[^p178-primary]: Section 6, "Write Stability and Commitment", its last three paragraphs, p. 178.

[^p178-views]: Section 7, "Storage System Implementation Issues", its paragraph on the Tuple Store's views, p. 178.

[^p179-views]: Section 7, "Storage System Implementation Issues", p. 179.

[^p179-ac]: Section 8, "Access Control", its first paragraph, p. 179.

[^p180-ac]: Section 8, "Access Control", p. 180.

[^p181]: Section 9, "Status and Experience", the paragraph on Table 1, p. 181.

[^p182]: Section 10, "Conclusions", "Security", p. 182.

[^p173-model]: Section 3, "Bayou’s Basic System Model", and the end of Section 2, pp. 173–174.
