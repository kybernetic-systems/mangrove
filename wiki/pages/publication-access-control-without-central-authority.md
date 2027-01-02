---
description: Rault's thesis on a policy CRDT for many admins that undoes writes once they lose authorization
aliases:
  - ACCURE
  - A posteriori compensation
url: http://www.theses.fr/2024LORR0316/document
authors:
  - Pierre-Antoine Rault
year: 2024
---

# Access control mechanisms for collaborative systems without central authority

Pierre-Antoine Rault's doctoral thesis designs ACCURE, an operation-based CRDT that replicates an access control policy, which several administrators can change at once without a server, beside the document it governs.[^p7][^p29] Every copy keeps every policy change and works out which win, and when a policy change makes an edit unauthorized after it was applied, each copy undoes the edit locally, and redoes it if it becomes authorized again.[^p34] It's written in English under the French title "Mécanismes de contrôle d'accès pour systèmes collaboratifs sans autorité centrale", and was defended at the Université de Lorraine on 12 December 2024.[^front] It builds on papers by Rault, Ignat and Perrin at PaPoC 2022 and TrustCom 2023.[^p8][^p83-84]

We read the copy from theses.fr, converted from its PDF, on 2027-01-02. Page numbers are the printed ones.

## What it assumes

- Nodes join and leave without notice, and the thesis assumes "that the delivery layer guarantees the eventual delivery of messages", without consensus.[^p32]
- Administrators "are assumed to be honest", so "all actors able to modify the policy must be honest", and "sites trust each other to enforce the access control policy for allowing a modification".[^p31]
- Rights are read, write and admin, "the right to change the rights of a user", and must be "independent from each other, i.e. no change of one right can affect another".[^p33][^p81]

## The policy as a CRDT

- Operations are grouped by "the subset of policy operations that target the same site and right", and "No coordination is used for maintaining the policy".[^p39][^p34]
- Integration can "only add and not remove operations from the state", because an operation authorized now can become unauthorized later.[^p35]
- "Two policy operations that are concurrent, of different level, and of opposite effect are said to be in conflict", and the winner is chosen by a deterministic order, or by letting allowing or denying always win, "to favor availability/confidentiality respectively".[^p41][^p45]
- When administrators deny each other the admin right at once, "a cycle prevents finding an operation" that no other challenges, and the thesis proposes to "define a total order on administrators".[^p46][^p47]

## Concurrent policy and data changes

- A policy operation concurrent with a document operation "will prevail, unauthorizing the document operation".[^p48]
- A policy operation carries "the Dot of the last document operation managed by their access tuple at the time of their generation", so a denial invalidates the target's operations numbered after the last one the denier saw: in the thesis's example, "Any document operation of number higher than 2 should therefore invalidated". With it goes "a list of Dots corresponding to operations that have to be invalidated".[^p49][^p51][^p52] Our reading: the list names earlier operations missing from the denier's log.
- Dots are numbered so that their "numbering is contiguous within the same access tuple".[^p68]
- Merging such cut-offs by their lower bound for denials "maximizes the denied interval: it corresponds to a strategy favoring integrity of the document".[^p55]

## Undo and redo by compensation

- Each change of authorization is corrected by "a local operation that is not broadcast": the edit's inverse, or the edit again.[^p55]
- A copy can instead recompute the document from its log, so "it is therefore not necessary for document CRDTs to implement an undo mechanism themselves".[^p57]
- After undoing an operation, a copy must "unauthorize all its descendants", looking operations up "only in the access tuple" of the operation.[^p58] Our reading: edits by others built on an undone edit aren't covered.

## Evaluation and comparisons

- "The older the policy operation, the more substantial the potential re-evaluation", since causal stability can't bound how old an operation is.[^p66]
- The implementation's tests run small scenarios in "every order" of delivery, and "a live implementation remains to be done", as does a formal proof.[^p70][^p76][^p83]
- Accepting whatever the local policy allowed when an operation was made, as Matrix and Weber and others do, weakens the document's integrity, and the thesis calls its alternative "a posteriori enforcement of access control, to achieve policy-based consistency".[^p64]

Our reading: [GUARDTs](publication-guardts.md) describes Rault, Ignat and Perrin's 2022 paper as using a role hierarchy, while the thesis uses independent rights and says the 2022 paper compared "totally ordered rights, and independent rights".[^p8]

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** a replicated policy scoped by site and right, with conflicts resolved per scope.
- **Delegation:** administrators who grant the admin right, with no narrowing, and cascades when one loses it.
- **Building on others' changes:** operations depending on unauthorized ones become unauthorized too, within one scope.
- **Revoking trust:** a cut-off in the writer's own numbering, local undo and redo, and a total order for mutual revocations.
- **Assumptions:** honest administrators, eventual delivery and independent rights.

[^front]: The title page, p. i.

[^p7]: Section 1.2, "Contributions", p. 7.

[^p8]: Section 1.2, "Contributions", p. 8.

[^p29]: Chapter 3, "Replicated access control", p. 29.

[^p31]: Section 3.1, "Security hypotheses", and Section 3.2, p. 31.

[^p32]: Section 3.2, "Requirements", p. 32.

[^p33]: Section 3.2, "Requirements", p. 33.

[^p34]: Section 3.3, "Overview", p. 34.

[^p35]: Section 3.3, "Overview", p. 35.

[^p39]: Section 3.4.1, "Semantic causality for policy operations", p. 39.

[^p41]: Section 3.4.2, Definition 17, p. 41.

[^p45]: Section 3.4.4, p. 45.

[^p46]: Section 3.4.5, "Conflicts due to admin right loss", p. 46.

[^p47]: Section 3.4.5, p. 47.

[^p48]: Section 3.5, "Management of concurrent policy and document edits", p. 48.

[^p49]: Section 3.5.1, "Revised requirements", p. 49.

[^p51]: Section 3.5.2, p. 51.

[^p55]: Sections 3.5.3 and 3.5.4, p. 55.

[^p57]: Section 3.5.4, "Losing authorization", p. 57.

[^p58]: Section 3.5.4, "Losing authorization" and "Regaining authorization", p. 58.

[^p64]: Section 3.7.3, "Management of concurrent policy and document edits", p. 64.

[^p70]: Section 4.1, "Test protocol and coverage", p. 70.

[^p76]: Section 4.3, "Conclusion", p. 76.

[^p81]: Section 5.2.1, "Dependent right models", p. 81.

[^p83]: Section 5.2.3, "Supplementary evaluation", p. 83.

[^p66]: Section 3.8, "Conclusion", p. 66.

[^p52]: Section 3.5.2, the worked example, p. 52.

[^p68]: Section 4.1, "Test protocol and coverage", p. 68.

[^p83-84]: The list of publications, pp. 83–84.
