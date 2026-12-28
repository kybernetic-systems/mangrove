---
description: Angiuli and others' model of patches as paths, which argues against requiring inverses
aliases:
  - Homotopical patch theory
url: https://doi.org/10.1145/2628136.2628158
authors:
  - Carlo Angiuli
  - Edward Morehouse
  - Daniel R. Licata
  - Robert Harper
year: 2014
---

# Homotopical patch theory

"Homotopical patch theory", by Carlo Angiuli, Edward Morehouse, Daniel R. Licata and Robert Harper, models patches as paths in homotopy type theory, which forces every patch to have an inverse. Its conclusion is that demanding inverses, rather than retractions that undo, is "both conceptually questionable and practically problematic". It was published at ICFP 2014.

We read the expanded version, from [Licata's site](https://dlicata.wescreates.wesleyan.edu/pubs/amlh14patch/amlh14patch.pdf), on 2026-12-28. Page numbers are that version's.

## Inverses

- Inverses are "present in some formulations of patch theory but not others".[^p2]
- Paths always have inverses, so encoding patches as paths requires inverses, "as opposed to just retractions", and sometimes they get in the way.[^p4]
- A merge that always exists is the one that undoes both changes, which can signal a conflict.[^p5]
- A Darcs merge has to respect patch inverses.[^p5]
- Inserting or deleting a line isn't a bijection between files of n and n + 1 lines, so the paper indexes its files by their complete history, where every function is a bijection.[^p10][^p11]
- The authors conclude that "demanding inverses, rather than just retractions representing 'undo' operations, is both conceptually questionable and practically problematic", and suggest a directed type theory, whose paths needn't be invertible, for partial patches.[^p13][^p14]

## Where we use it

[Inverting patches](reference-inverting-patches.md) uses it for the case against requiring every patch to have an inverse.

[^p2]: p. 2.

[^p4]: p. 4.

[^p5]: p. 5.

[^p10]: p. 10.

[^p11]: p. 11.

[^p13]: p. 13.

[^p14]: p. 14.
