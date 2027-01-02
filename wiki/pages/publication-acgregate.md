---
description: Weber and Bieniusa's access control layer for replicated stores with weak consistency
aliases:
  - ACGreGate
  - Policy CRDT
  - Protection relation
url: https://arxiv.org/abs/1801.07005
authors:
  - Mathias Weber
  - Annette Bieniusa
year: 2018
---

# ACGreGate

"ACGreGate: A Framework for Practical Access Control for Applications using Weakly Consistent Databases", by Mathias Weber and Annette Bieniusa, shows how replicas can each check access control and still not leak data. Policies are data in the same replicated store as the data they protect,[^p5][^p11] and the store delivers updates in causal order, so a policy change arrives before the data changes made after it. Concurrent changes to a permission set resolve to their intersection, and each check reads the policy and runs the operation atomically.[^p6][^p7] The authors built it over the Antidote database and tried it on STATS, "a student achievement tracking system" in use at the University of Kaiserslautern.[^p12-stats][^p14] It was posted to arXiv in January 2018.[^p1]

We read arXiv version 1, converted from its PDF, on 2027-01-02. Page numbers are the printed ones.

## Why a central policy copy falls short

A central server "handles requests in a linearized way", but every operation waits on a round trip to it.[^p4] A policy kept apart from the data loses track of which data each change goes with: "If we apply the new policy to the old snapshot of the data, we leak classified information."[^p4]

## What makes a check correct

- "Operations performed by the system need to adhere to the access control policy at the time of the operation execution."[^p6]
- **The protection relation:** "All policy modifications visible when executing a data modification need to be visible on a replica, before the data operation can be applied."[^p6] The motivating example: Alice removes her boss from her friends and then uploads photos, but "on some server, the updates might get applied in a different order giving Bob temporary access to the photos."[^p2]
- **Conservative conflict resolution:** concurrent assignments of permissions to one user on one object resolve to their intersection, "taking only those permissions that both updates agreed on."[^p7]
- **An atomic check:** "there is no safe order in which we can read the policy and execute the operation to be checked. Both operations need to happen atomically."[^p7]

The related work rejects undoing forbidden operations later, because their effects "can be perceived by a user of the data store before the rollback".[^p17] Our reading: an operation checked against the policy its replica saw stays, even when a revocation was concurrent with it.

## Who enforces the policy

ACGreGate "intercepts all operations sent by the client library to the Antidote database" and passes each to the application's decision procedure.[^p9] The acting user is named by passing "the identifier representing the current user" when a transaction starts.[^p12] Our reading: the check runs once, in a client layer on a trusted application server, and replicas don't check the updates they receive.

## How policies are scoped

- Each permission set belongs to one user and one object, and permissions inherited down a hierarchy combine "by taking the union of the permissions on all layers".[^p7][^p10]
- A small language limits what an update may do, such as which keys of a map it may change: a student may add or remove only their own ID in a set of participants, so "students can add themselves as participants to an exercise group".[^p10][^p11]
- Policies that read data "are not covered by our theoretical model in [19] and as such, there is no guarantee that enforcing these policies avoids data leakage in all cases."[^p12]
- An example it raises in the introduction and doesn't return to: if two people concurrently appoint one consultant to two companies, "one has to be very careful not to end up in a situation where Charly is consultant for both companies."[^p3] Our reading: intersecting one permission set at a time doesn't cover a rule that spans objects.

## How it differs from others

Wobber, Rodeheffer and Terry address "mutually distrustful replicated systems", while ACGreGate considers "a different setting of fully replicated systems".[^p17] Samarati, Ammann and Jajodia "optimistically accept all operations and compensate the operations which were executed despite the security policy by performing rollbacks".[^p17]

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** permission sets per user and object, and limits on what an operation changes.
- **Delegation:** policies stored as replicated data beside the data they govern.
- **Building on others' changes:** a replica applies a change only after the policy changes its author saw.
- **Revoking trust:** intersecting concurrent policy changes, with no rollback.
- **Assumptions:** full replication, a causally consistent store with transactions, and enforcement by trusted servers.

[^p1]: Title page and arXiv stamp, p. 1.

[^p2]: Section 1, "Introduction", pp. 2–3.

[^p3]: Section 1, "Introduction", p. 3.

[^p4]: Section 2, p. 4.

[^p6]: Section 3.1, "Requirements derived from the Correctness Condition", p. 6.

[^p7]: Section 3.1, "Conflict Resolution", and Section 3.2, "Requirements of an Online Check", p. 7.

[^p9]: Section 3.3, "Framework Implementation", p. 9.

[^p10]: Section 3.3, p. 10.

[^p12]: Section 3.3, "Interface Modifications" and "Data Access", p. 12.

[^p17]: Section 6, "Related Work", p. 17.

[^p5]: Section 3, p. 5.

[^p11]: Section 3.3, "Datastore Layout", p. 11.

[^p12-stats]: Section 4, p. 12.

[^p14]: Section 5, "Evaluation and Results", p. 14.
