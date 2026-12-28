---
description: Swierstra and Löh's model of patches as Hoare triples, where a conflict is a failed precondition
aliases:
  - The semantics of version control
url: https://webspace.science.uu.nl/~swier004/publications/2014-onward.pdf
authors:
  - Wouter Swierstra
  - Andres Löh
year: 2014
---

# The semantics of version control

"The semantics of version control", by Wouter Swierstra and Andres Löh, describes patches as Hoare triples: each patch states what it expects of the repository, what it changes, and what holds afterwards. A conflict is a patch whose precondition doesn't hold. It was published at Onward! 2014.

We read the authors' preprint, dated October 2013, 20 pages, on 2026-12-28. Page numbers are the preprint's.

## Patches with preconditions

- A patch that replaces a file's contents c with d records c in its precondition, and removing a file is defined only for an empty file.[^p4] Line operations come in pairs, and deleting a line requires the line to be empty.[^p10]
- A conflict is a patch whose precondition fails on the repository.[^p6]
- Patches whose footprints, the parts of the repository they touch, are disjoint commute.[^p9]

## Inverses and removing patches

- The authors ask whether patches should be invertible.[^p6] Darcs' patches are all invertible by design, and the paper's operations are too, though it notes that isn't strictly necessary.[^p18]
- The latest patch can be removed from a history, and one way to resolve a conflict is to remove one of its patches.[^p5][^p6] Removing patches other than the most recent is left for future work, as "easy to support in principle".[^p18]

## Tables

Treating a CSV file as lines means that "adding a new column will conflict with every other change to the same file—even if there is no modification to the same cell".[^p18] Tables need finer footprints than lines.

## Where we use it

[Inverting patches](reference-inverting-patches.md) uses it for inverses as preconditions, and [Patch theory](explanation-patch-theory.md) could use its point about tables needing finer footprints than lines.

[^p4]: p. 4.

[^p5]: p. 5.

[^p6]: p. 6, Definition 1.

[^p9]: p. 9, Definition 2.

[^p10]: p. 10.

[^p18]: p. 18.
