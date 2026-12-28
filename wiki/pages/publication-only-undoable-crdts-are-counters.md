---
description: Dolan's proof that if every operation of a CRDT can be undone, the CRDT is made of counters
aliases:
  - The only undoable CRDTs are counters
url: https://arxiv.org/abs/2006.10494
authors:
  - Stephen Dolan
year: 2020
---

# The only undoable CRDTs are counters

Stephen Dolan's "The only undoable CRDTs are counters" proves that when every operation can be undone by another operation, and concurrent operations commute, the operations form an abelian group, so the data type behaves like a tuple of counters. It was posted to arXiv in 2020, as 2006.10494.

We read the arXiv PDF on 2026-12-28.

## The result

- "Every undoable CRDT is equivalent to a tuple of counter and modulo counter CRDTs."[^p3]
- After an element is removed from an observed-remove set, "there is in general no way to revert to the previous state".[^p2]
- So designers "must limit themselves to tuples of counters, accept that some operations will not be fully undoable, or use something other than CRDTs".[^p4]

Undo that hides operations, rather than applying inverses, avoids the result, as [Yu and others](publication-undo-for-state-based-crdts.md) do.[^yu]

## Where we use it

[Inverting patches](reference-inverting-patches.md) uses it for the limit on undo by inverse operations, and why it doesn't bind Mangrove.

[^p2]: p. 2.

[^p3]: p. 3.

[^p4]: p. 4.

[^yu]: [Yu and others 2019](publication-undo-for-state-based-crdts.md), p. 14:13.
