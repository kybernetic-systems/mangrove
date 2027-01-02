---
description: Replicating one admin's policy at every editor, and undoing edits a later revocation forbids
aliases:
  - A Flexible Access Control Model for Distributed Collaborative Editors
  - Optimistic access control for collaborative editors
  - p2pEdit
url: https://hal.inria.fr/inria-00431341
authors:
  - Abdessamad Imine
  - Asma Cherif
  - Michaël Rusinowitch
year: 2009
---

# A Flexible Access Control Model for Distributed Collaborative Editors

"A Flexible Access Control Model for Distributed Collaborative Editors", by Abdessamad Imine, Asma Cherif and Michaël Rusinowitch, puts a copy of the shared document and a copy of its access control policy at every user's site. Each edit is checked against the local copy of the policy, and only one administrator can change the policy.[^p90] When an edit and a policy change cross in the network, sites can accept edits the new policy forbids, or refuse edits it allows. The paper's answer is to enforce revocations retroactively, undoing edits that are still tentative. An edit stays tentative until the administrator's site has received and validated it.[^p95][^p97] It was published in SDM 2009, edited by W. Jonker and M. Petković, LNCS 5776, pp. 89–106, by Springer.[^p89]

We read the copy in `wiki/sources`, which has the published page numbers, as text converted from its PDF, on 2027-01-02. Page numbers are the printed ones.

## The model

- **Scopes:** an authorization names a set of subjects, each a user or a group, a set of objects, and a set of rights, with a sign. "An object can be the whole shared document, an element or a group of elements of this shared document." The rights are to insert, delete and update. Reading is left out.[^p92]
- **Evaluation:** the policy is an ordered list checked under "a first-match semantics", and "If no matching authorizations are found, o is rejected". "Negative authorizations are just used to accelerate the checking process."[^p92]
- **Restrictive changes:** the administrator adds and removes users, objects and authorizations. Adding a negative authorization, or removing any authorization, counts as restrictive.[^p92]
- **One administrator:** "Only administrator can specify authorizations in the policy object", and each site checks remote edits against its own copy of the policy before applying them. The administrator's site "does not coordinate concurrent cooperative operations", and "users are identified and authenticated by the administrator".[^p93] The authors chose one administrator "in order to avoid the occurrence and the resolution of conflict changes".[^p90] They contrast an earlier optimistic database design, in which "conflict authorizations may appear as updates are initiated by several sites".[^p91]

## When edits and policy changes cross

The paper works through three scenarios.

1. **An edit concurrent with a revocation.** Sites that apply the edit before the revocation keep it, and the administrator ignores it, so the sites diverge even though they hold the same policy. A total order is "discarded as it would require a central server". Instead, the new policy is enforced retroactively on concurrent edits: "only illegal operations are undone".[^p95]
2. **A revocation followed by a new grant.** A site that checks a delayed edit against its current policy accepts it, though the administrator ignored it. The edit's "generation context" (the local policy on which it was checked) differs from the context where it's applied.[^p96] So each copy of the policy keeps a counter that "is incremented by every administrative operation performed on this copy". Each edit carries the counter it was checked under, and every site keeps a log of policy changes. An edit with an older counter is checked against the policy changes since then. The example edit "will be ignored at s1 by simply checking it against the first revocation".[^p96][^p97] Our reading: the text refers to Figure 2, but the example is the one in Figure 3.
3. **A revocation the administrator makes after seeing the edit.** A site that receives the revocation first would reject the edit, though the administrator had accepted it, which "rejects a legal insertion". So "Before it is received at the administrator site, we consider a cooperative operation as tentative". The administrator sends a validation for each edit it accepts. A validation changes no rule but increments the counter, so "every administrative operation is concurrent to all tentative operations", and a policy change made after a validation applies after that edit on every site.[^p97]

Our reading: validation makes the administrator's site the place where an edit becomes final. A revocation keeps exactly the edits the administrator had validated before making it, and reaches every other edit of the revoked right, whether delayed or concurrent.

## The algorithm

- **Requests:** an edit travels as a request that carries its author, a serial number, "the identity of the preceding cooperative request", the operation, "the number version of the policy copy on which the operation is granted", and a state: tentative, valid or invalid.[^p98]
- **Dependencies:** they form a tree, in which "each request q has only to store in q.a the request identity whose it directly depends on".[^p98] They're found from what the edit needs. In the example, one request depends on another "as q4 removes the character inserted by q2", and the paper credits its dependency tree with giving requests "a minimal generation context".[^p103]
- **Receiving an edit:** a site waits until the edit is causally ready, which means its counter is no higher than the site's and the requests it depends on are in. Then it checks the edit against the log of policy changes. The administrator's site validates an edit that passes and broadcasts the validation.[^p100] An edit refused at a site is "stored in log without being executed".[^p103]
- **Receiving a policy change:** a change waits until it is the next version and any edit it validates has been applied.[^p100] A restrictive change "undoes the tentative cooperative request that are no longer granted by the new policy".[^p101] Our reading: the algorithm has no step that redoes an edit when a later grant allows it again, and the edit in the second scenario stays ignored after the new grant.
- **Undoing:** a site undoes an edit by applying its inverse, transformed past the edits that came after it. The log is then rewritten as though the undone edit had never been applied.[^p103]

Our reading: the paper doesn't say what happens to an edit by an authorized user that depends on an edit that is later undone.

## Costs and evaluation

- Generating and receiving an edit take time linear in the logs. Undoing is quadratic in the worst case, when every request is tentative. But "Practically, Undo is not expensive if we assume that the transmission time of requests is very short", because most tentative requests will have been validated.[^p102]
- The prototype, in Java on JXTA, edits HTML pages. The user who opens a collaboration group "is the administrator of this group".[^p104] Processing stays under 100 ms for logs of up to 5,000 to 9,000 requests, depending on the share of insertions. The measurements assume "that the transmission time between sites is negligible".[^p104][^p105]
- The authors leave for later the read right, "delegation of administrative requests between the group users", and "the garbage collection problem".[^p105][^p106]

## What it assumes

- One administrator, a "secure and reliable communication network", and users authenticated by the administrator.[^p93]
- An operational transformation framework that brings copies to the same state whatever order edits arrive in, "i.e. no global order is necessary".[^p94]
- Short delays, so that few edits are tentative when a revocation arrives.[^p102]
- Our reading: an honest administrator whose site stays reachable. The paper doesn't discuss the administrator failing, and edits stay tentative, and so revocable, until it validates them. It rejects a central server for ordering, yet its administrator alone changes the policy, authenticates users and makes edits final. So it is a central authority for authorization, though editing doesn't wait for it.

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** scopes of subjects, objects and rights, in an ordered first-match list that refuses whatever nothing matches.
- **Delegation:** there is none. A single administrator changes the policy, and delegation is left for later.
- **Building on others' changes:** dependencies kept minimal, recorded apart from the policy version an edit was checked under. It says nothing about edits that depend on an undone edit.
- **Revoking trust:** tentative edits undone retroactively, validation by the administrator as the cut-off, and no redo.
- **Defaults:** the creator of a group is its administrator, and edits no rule matches are refused.
- **Assumptions:** one administrator, a reliable and authenticated network, and short delays.

[^p89]: The first page, with the volume's details, p. 89.

[^p90]: Section 1, "Introduction", "Contributions", p. 90.

[^p91]: Section 2, "Related Work", p. 91.

[^p92]: Section 3.2, "Shared Policy Object", Definitions 2 and 3, p. 92.

[^p93]: Section 3.3, "Collaboration Protocol", p. 93.

[^p94]: Section 4.1, "Out-of-Order Execution of Cooperative Operations", p. 94.

[^p95]: Section 4.2, "Out-of-Order Execution of Cooperative and Administrative Operations", first scenario, p. 95.

[^p96]: Section 4.2, second scenario, p. 96.

[^p97]: Section 4.2, the end of the second scenario and the third scenario, p. 97.

[^p98]: Section 5.1, "Cooperative and Administrative Requests", p. 98.

[^p100]: Section 5.2, "Control Procedure", "Reception of cooperative request" and "Generation and Reception of administrative request", p. 100.

[^p101]: Section 5.2, the paragraph before Algorithm 4, p. 101.

[^p102]: Section 5.2, "Asymptotic Time Complexities", p. 102.

[^p103]: Section 5.3, "Illustrative Example", Steps 2 and 3, p. 103.

[^p104]: Section 6, "Implementation and Evaluation", p. 104.

[^p105]: Section 6, with Figure 7, and Section 7, "Conclusion", p. 105.

[^p106]: Section 7, "Conclusion", p. 106.
