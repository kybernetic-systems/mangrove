---
description: Weiss, Urso and Molli's undo for a CRDT list, which counts undos so concurrent undos converge
aliases:
  - "Logoot-Undo: Distributed collaborative editing system on P2P networks"
  - Visibility degree
  - Cemetery
url: https://doi.org/10.1109/TPDS.2009.173
authors:
  - Stéphane Weiss
  - Pascal Urso
  - Pascal Molli
year: 2010
---

# Logoot-Undo

"Logoot-Undo: Distributed Collaborative Editing System on P2P Networks", by Stéphane Weiss, Pascal Urso and Pascal Molli, adds undo and redo of any patch, at any time, to Logoot, a CRDT for text whose lines have unique, ordered identifiers. It counts how often each patch was undone, and how many active patches delete each line, so concurrent undos converge. It keeps no deleted lines in the document. Measured on replayed Wikipedia histories, undo added little to its overhead. It was published in _IEEE Transactions on Parallel and Distributed Systems_ 21(8), 2010, pp. 1162–1174.

We read the copy Aadit supplied on 2026-12-29. It's the authors' 14-page manuscript, not the journal's layout, so page numbers are the PDF's.

## Undo by counting

- Undo means returning to "the state it would have reached if this modification was never produced".[^p2]
- Plain inverses get concurrent undo wrong. If two users undo the deletion of a line at the same time, each inverse inserts the line, and the document has it twice, where the correct result has it once.[^p1]
- Each patch has a degree. It starts at 1, an undo lowers it by one, and a redo raises it by one. A patch is undone while its degree is below 1.[^p5] Its effect is removed or reapplied only when the degree crosses that line, by executing the patch's inverse or the patch itself.[^p6a] So two concurrent undos and one redo leave the patch undone.[^p6a]
- The degree depends only on how many undos and redos a copy received, so it relies on each message being delivered exactly once.[^p4][^p8]
- Each line has a visibility degree: 1 if the patch that inserted it is active, minus 1 for each active patch that deletes it. Only lines with degree 1 appear.[^p6b][^p8] So undoing one of two deletes of a line leaves it deleted.[^p6b]
- Every pair of operations commutes, "even the insertion of a line and its deletion": a line can be deleted before it's inserted, with degree −1, and then reach 0. So convergence doesn't need causal delivery.[^p7b]

Our reading: Logoot-Undo still undoes with inverses, but gates them with counters, so an inverse runs once however many people undo. Lines can't be changed, only inserted and deleted, and an identifier doesn't depend on its neighbours, so undoing a patch never conflicts with later patches.

## What it keeps, and what it costs

- A delete carries the deleted line: "Delete(id, content)". The inverse of a patch swaps its inserts and deletes.[^p4b][^p5]
- Deleted lines leave the document, unlike tombstones in WOOT, MOT2 and TreeDoc.[^p2b][^p4c] The goal was undo "without using tombstones".[^p2b]
- A hash table called the cemetery maps line identifiers to visibility degrees. It holds only lines below 0, which are lines deleted by more than one active patch, so it's expected to be small with little concurrency.[^p7a]
- Every patch stays in a history buffer, which can find a patch by its identifier.[^p5b]
- The experiments replayed the diffs between each page's revisions, with reverts as the only undo.[^p9] Overhead is the extra memory, relative to the document's size, so 400 means four times the document, averaged over each page's last 100 edits.[^p10]
- With undo, and the paper's boundary strategy for choosing identifiers, the overhead averaged 40.8% on the most edited pages, 11.8% on the most edited articles, 43.7% on the longest articles and 11.5% on good and featured articles. The tombstone-based MOT2 averaged 11,899.5%, 367.2%, 6.4% and 15.8%.[^p11][^p13]
- Undo raised Logoot-Undo's overhead, but lowered WOOT's and MOT2's, "since the undo mechanisms of WOOT and MOT2 reuse tombstones".[^p12a] With identifiers chosen at random, undo raised it from 108.6% to 6,580.6% on the most edited pages.[^p11]
- Wikipedia serialises edits, so the cemetery "remains empty during the experiments", and general undo of any patch wasn't measured.[^p12b]

Our reading: the overheads count identifiers, not the history buffer, so the deleted lines that deletes carry aren't in them. The cost of keeping deleted content moved into the history, not away.

Reverts are common: in "George W. Bush", 14,449 of 41,563 patches were reverts, and on the most edited articles, 11% to 37% of edits were.[^p10]

## Where we use it

[Inverting patches](reference-inverting-patches.md) uses it for counting undos so that concurrent undos of one patch make one undo, and for undo that keeps deleted content in the history rather than in the copy.

[^p1]: Section 1, p. 1.

[^p2]: Section 2, p. 2, "Intention preservation".

[^p2b]: Section 3, p. 2.

[^p4]: Section 4.4, pp. 4–5.

[^p4b]: Section 4.4, p. 4.

[^p4c]: Section 4.4, p. 5.

[^p5]: Section 5.2, p. 5.

[^p5b]: Section 5.1, p. 5.

[^p6a]: Section 5.2, pp. 5–6, and Figures 3 and 4.

[^p6b]: Section 5.3, p. 6, and Figure 5.

[^p7a]: Section 5.4, p. 7.

[^p7b]: Section 6.1, p. 7.

[^p8]: Section 6.2, p. 8, Lemmas 2 and 3.

[^p9]: Section 7.1, p. 9.

[^p10]: Sections 7.1 and 7.2, p. 10.

[^p11]: Figures 8 and 10, p. 11.

[^p12a]: Section 7.3, p. 12.

[^p12b]: Section 7.4, p. 12.

[^p13]: Figures 12 and 14, p. 13.
