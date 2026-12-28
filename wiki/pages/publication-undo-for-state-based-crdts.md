---
description: Yu, Elvinger and Ignat's undo for CRDTs, which hides undone operations instead of inverting them
aliases:
  - A generic undo support for state-based CRDTs
url: https://drops.dagstuhl.de/storage/00lipics/lipics-vol153-opodis2019/LIPIcs.OPODIS.2019.14/LIPIcs.OPODIS.2019.14.pdf
authors:
  - Weihai Yu
  - Victorien Elvinger
  - Claudia-Lavinia Ignat
year: 2019
---

# A generic undo support for state-based CRDTs

"A generic undo support for state-based CRDTs", by Weihai Yu, Victorien Elvinger and Claudia-Lavinia Ignat, undoes an operation without an inverse: every operation stays in the state, with a counter of how many times it was undone, and queries leave out the operations that are currently undone. It was published at OPODIS 2019, in LIPIcs volume 153, paper 14.

We read the published PDF on 2026-12-28. Page numbers are the paper's, such as 14:12.

## Undo without inverses

- An inverse doesn't work in many CRDTs: in a set, "once an element has been removed, it cannot be added back again".[^p6]
- So "an undo does not alter the state of the original CRDT".[^p13] Each operation has an undo length: odd means undone, even means redone, and copies merge by taking the larger.[^p10]
- Queries filter out the operations that are currently undone. When an operation is undone, every operation that depends on it is hidden too, and comes back when it's redone.[^p12]
- Undo for operation-based CRDTs is "an open research topic".[^p15]

## Where we use it

[Inverting patches](reference-inverting-patches.md) uses it for undo that hides operations rather than inverting them.

[^p6]: p. 14:6.

[^p10]: p. 14:10, Theorem 7.

[^p12]: p. 14:12.

[^p13]: p. 14:13.

[^p15]: p. 14:15.
