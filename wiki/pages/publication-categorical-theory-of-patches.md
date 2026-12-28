---
description: Mimram and Di Giusto's paper on merging patches into files that can hold conflicts
aliases:
  - A Categorical Theory of Patches
  - Mimram and Di Giusto
  - Pushouts
url: https://arxiv.org/abs/1311.3903
authors:
  - Samuel Mimram
  - Cinzia Di Giusto
year: 2013
---

# A Categorical Theory of Patches

"A Categorical Theory of Patches", by Samuel Mimram and Cinzia Di Giusto, defines merging two patches as a pushout, and shows that two conflicting patches have no pushout among ordinary files. It then extends files, as freely as possible, so that every pair of patches has a merge: a file becomes a set of lines with a transitive relation, which can hold a conflict instead of failing.[^abstract] It appeared at MFPS 2013, in _Electronic Notes in Theoretical Computer Science_ 298, pp. 283–307.[^arxiv]

We read the arXiv version, 1311.3903v1, on 2026-12-28. The page numbers below are its own.

## Files and patches

A file is a finite sequence of lines, and the only operations are inserting and deleting lines. Changing a line is deleting it and inserting the new one.[^p3] A patch from one file to another keeps track of the lines that stay the same: deleted lines have no image, and inserted lines are those that nothing maps to.[^p3]

Two patches from the same file are merged by a pushout: the smallest file containing both modifications.[^p2][^p4]

## Conflicts

Not every pair of patches has a pushout. Starting from a file `ab`, one user inserts `c` between the two lines and the other inserts `d` in the same place. No ordinary file is the merge, and the two patches are said to be conflicting.[^p4] Version control systems handle this in different ways, such as Darcs' mergers and conflictors, and handling conflicts coherently is among the hardest parts of implementing one.[^p2]

The paper's answer is to complete the category of files under all pushouts, which adds every conflicting file "in the most general way as possible".[^p2] The result has a merge for any modifications of a file.[^p13]

- **Without deletions,** a file becomes a set of lines with a transitive relation, which can be thought of as a file whose lines are only partially ordered. The merge of the two insertions above holds both `c` and `d` between `a` and `b`, unordered, showing that the user has to choose.[^p4][^p10]
- **With deletions,** a file is a finite set of labelled lines with a transitive relation, and a patch is a partial function on lines that keeps their labels and order.[^p12] For example, from `abc`, inserting `d` after `a` on one side and deleting `b` on the other merges to `adc`.[^p12]

A patch that resolves a conflict can then be applied to the merged file.[^p12]

## Future work it names

The authors expect the method to adapt to other base categories: several files, which can be moved and deleted; other file types, including "more structured data such as xml trees"; repositories as partially ordered sets of patches; cherry-picking and removing a patch; and inverses for patches.[^p13]

## Where we use it

[Patch theory](explanation-patch-theory.md) uses it for what a merge is, and for representing a conflict in a file instead of refusing the merge.

[^abstract]: arXiv 1311.3903v1, abstract, p. 1.

[^arxiv]: [The paper's arXiv page](https://arxiv.org/abs/1311.3903), its journal reference, read 2026-12-28.

[^p2]: Section 1, "Introduction", p. 2.

[^p3]: Section 2, "Categories of files and patches", p. 3.

[^p4]: Section 3, "Towards a category of conflicting files", p. 4.

[^p10]: Section 4, Theorem 15, p. 10.

[^p12]: Section 5, "Examples", and Section 6, "Handling deletions of lines", Theorem 20 and Example 21, p. 12.

[^p13]: Section 7, "Concluding remarks and future works", p. 13.
