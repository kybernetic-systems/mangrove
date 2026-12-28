---
description: Jacobson's formalization of Darcs patches as partial bijections, with partial inverses
aliases:
  - A formalization of Darcs patch theory using inverse semigroups
  - Jacobson 2009
url: https://ww3.math.ucla.edu/camreport/cam09-83.pdf
authors:
  - Judah Jacobson
year: 2009
---

# A formalization of Darcs patch theory using inverse semigroups

Judah Jacobson's "A formalization of Darcs patch theory using inverse semigroups" models each patch as a partial one-to-one function on repository states, so that every patch has an inverse, but one that applies only to some states. It proves that applying the inverse of the most recent patch always makes sense, and defines a conflict through inverses. It was published as UCLA CAM report 09-83, in 2009.

We read the report's PDF, 15 pages, on 2026-12-28.

## Patches as partial bijections

- A change is a partial one-to-one function on the states of a repository, and "every partial one-to-one f has a unique inverse", from its range to its domain.[^p2]
- A patch is invertible because its domain and range say enough about the state. Adding a file F has the domain where F doesn't exist, and its inverse, removing F, applies only where F exists and is empty. So a file can be removed only once its content has been deleted.[^p2]
- Composing patches can give the function with an empty domain, so an inverse can fail to apply. A patch sequence is "sensible" when its function isn't empty.[^p4]
- The inverse of a sequence is the sequence of inverses in reverse order.[^p3]
- Darcs patches don't form a group, because their inverses are only partial. They form an inverse semigroup instead.[^p13]

## Undoing and removing patches

- "It is always sensible to apply the inverse of the most recent patch."[^p4] If the sequence pq is sensible, so is pqq⁻¹.[^p4]
- A patch in the middle of a history can be left out only by commuting it past every later patch. When a later patch depends on it, such as a change to a file that an earlier patch added, they can't commute, and the earlier patch can't be left out alone.[^p4][^p5]

## Conflicts

Two patches p and q conflict when p⁻¹ and q can't be commuted.[^p7] So in Darcs, inverses are part of how a merge works, not only a way to undo.

## Worth following

- Roscoe's "Consistency in distributed databases: a group-like algebra" (1990), which models database updates as group elements.[^p14]

## Where we use it

[Inverting patches](reference-inverting-patches.md) uses it for partial inverses.

[^p2]: p. 2.

[^p3]: p. 3, Definitions 1.5 and 1.6.

[^p4]: p. 4, including Corollary 1.4.

[^p5]: p. 5.

[^p7]: p. 7.

[^p13]: p. 13.

[^p14]: the references, item 17.
