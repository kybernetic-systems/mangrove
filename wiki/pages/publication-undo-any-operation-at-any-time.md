---
description: Sun's group undo, which adjusts an inverse past every later operation so that undo never fails
aliases:
  - Undo any operation at any time in group editors
  - ANYUNDO
  - REDUCE undo
url: https://doi.org/10.1145/358916.358990
authors:
  - Chengzheng Sun
year: 2000
---

# Undo any operation at any time

"Undo any operation at any time in group editors", by Chengzheng Sun, undoes any operation in a shared text editor, however many operations came after it, and never refuses. It treats an operation's inverse as if it had been made right after the operation, at the same time as every later one, and adjusts it past them with operational transformation. Later operations stay, even ones built on the undone one. It was published in the _Proceedings of the ACM Conference on Computer Supported Cooperative Work_ (CSCW 2000), pp. 191–200.

We read the copy Aadit supplied on 2026-12-29. Page numbers are the printed ones.

## How undo works

- **Operational transformation** adjusts an operation's parameters, such as the position of an insert, for the effect of operations that ran before it but that its author hadn't seen, so that the copies end up the same whatever order they ran in.[^p193]
- **What undo should do:** "transform the document into a state that it would have gone to if operation O had never been performed, but all other operations had been performed."[^p194]
- **How:** the inverse is treated as made right after the operation, and concurrently with every operation after it, and is transformed against those operations in order before it runs. Since such an operation can always run, "any operation O_i is undoable regardless of its execution context".[^p194] For example, from "abc", inserting Y at position 3 and then X at position 2 gives "aXbYc". The inverse of the first insert, deleting the character at position 3, is shifted to position 4 by the second, and gives "aXbc".[^p194]
- **Each copy builds its own inverse:** "it is the undo command, rather than the inverse operation, which is propagated to remote sites", because the undone operation can take different forms at different sites, and so can its inverse.[^p194]
- **The inverse isn't stored.** After it runs, it's moved back next to its original, and the pair is treated as an operation that does nothing. So the inverse is only an undo mark on the original. Undoing the inverse redoes the original, and removes the mark.[^p195] An operation transformed against a marked pair is left unchanged.[^p195]
- **Cost:** undoing an operation takes time linear in the number of operations, by any user, made after it.[^p200]
- **Which operation to undo is a separate choice.** The same mechanism serves single-step, chronological and selective undo, each for a user's own operations or for anyone's, in the same session.[^p196]
- **Two users can undo the same operation at once.** It's then "undone multiple times and the final overall effect depends on whether the number of concurrent undos is odd (undone) or even (not undone)".[^p196]

## Undoing an operation that others built on

- **Undo doesn't refuse, and doesn't undo the later operations.** From "a", a user deletes "a", then inserts "b" at position 1, knowing "a" is gone. Undoing the delete gives "ab" or "ba", which Sun calls "equally valid", and every copy ends up the same.[^p197-puzzles] Prakash and Knister's DistEdit treats this as a conflict, and refuses.[^p197-puzzles]
- **Undoing two such operations restores the original.** From "ab", deleting "a" then "b", and undoing both at once, should give "ab". Without the rule that a marked pair changes nothing, the second inverse would be shifted past the first, and give "ba".[^p198]
- **Two deletes of the same character:** only one deletes it, and the other becomes an operation that does nothing. Undoing the one that deleted it mustn't bring the character back, so the other becomes the delete, and the user "will be notified of the overlapping delete operation O2 which has not been undone".[^p198][^p199-puzzles] How to handle deletes that overlap only in part is "non-trivial", and left out.[^p199-puzzles]
- Our reading: undo never fails because a character always has a position to be shifted to. The paper has only inserts and deletes of characters, and doesn't say what undoing a value that a later operation overwrote would do.

## How it judges correctness

- A shared editor is consistent when it keeps three properties: "convergence", every copy the same once all have run the same operations; "causality-preservation", an operation runs after every operation it depends on; and "intention-preservation", an operation has the same effect everywhere as where it was made, and "the execution effects of independent operations do not interfere with each other".[^p193]
- Undo is judged against the effect defined above,[^p194] and against puzzles, small cases that give wrong results: "The capability to solve identified undo puzzles is an important indicator of the soundness of an undo solution."[^p197-puzzles]
- There's no proof. Formal specification and verification, and a usability study, are future work.[^p200] Whether users mind the order in which chronological undo goes back "has yet to be tested".[^p197-modes]
- Our reading: the effect "if operation O had never been performed" fits later operations that mean something without O. For one built on O, such as the insert above, Sun accepts either result, as long as every copy agrees.

## Compared with Prakash and Knister

- **DistEdit,** [Prakash and Knister](publication-undoing-actions-in-collaborative-systems.md)'s system, moves the original operation to the end of the history and inverts it there. It fails when the operation conflicts with one on the way, and two operations "may conflict if they affect the same or neighboring characters".[^p191][^p199-related] Checking for conflicts takes time quadratic in the history's length.[^p199-related]
- **Sun transforms the inverse instead,** and transformation never fails, which is "why REDUCE is able to undo any operation with guaranteed success".[^p199-related] It takes linear time.[^p200]
- **Both separate which operation to undo from how,** and both offer several undo modes.[^p199-related][^p200]
- **The puzzles:** DistEdit treats them as conflicts, and Sun's system solves them.[^p199-related]
- **adOPTed,** Ressel and Gunzenhäuser's system, also never fails to transform, but can undo only in reverse chronological order.[^p199-related]
- Our reading: where a later operation depends on the undone one, Prakash and Knister refuse, and Sun undoes anyway, letting transformation decide what becomes of the later operation.

## Where we use it

[Inverting patches](reference-inverting-patches.md) uses it for undo that adjusts an inverse past later work rather than refusing, and for two users undoing the same patch.

[^p191]: Introduction, p. 191.

[^p193]: "Operational transformation", p. 193.

[^p194]: "A generic undo algorithm", p. 194.

[^p195]: "A generic undo algorithm", p. 195.

[^p196]: "Multiple undo modes", p. 196.

[^p197-modes]: "Multiple undo modes", p. 197.

[^p197-puzzles]: "Solutions to undo puzzles", p. 197.

[^p198]: "Solutions to undo puzzles", p. 198.

[^p199-puzzles]: "Solutions to undo puzzles", p. 199.

[^p199-related]: "Comparison to related work", p. 199.

[^p200]: "Comparison to related work" and "Conclusions", p. 200.
