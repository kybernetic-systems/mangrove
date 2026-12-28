---
description: Brown and Patterson's undo by rewind, repair and replay, and how it handles what people already saw
aliases:
  - "Undo for operators: building an undoable e-mail store"
  - Rewind, repair, replay
url: https://static.usenix.org/events/usenix03/tech/brown/brown.pdf
authors:
  - Aaron B. Brown
  - David A. Patterson
year: 2003
---

# Undo for operators

"Undo for Operators: Building an Undoable E-mail Store", by Aaron B. Brown and David A. Patterson, undoes a mistake by rewinding to an earlier state, repairing it, and replaying what users did since. It replays what users meant to do, not the bytes they changed, and it handles the cases where people already saw a state that undo changes. It was published at USENIX ATC 2003, pp. 1–14.

We read the published PDF on 2026-12-28. Page numbers are the proceedings'.

## Rewind, repair, replay

- Undo has three steps, "Rewind, Repair, and Replay": restore an earlier snapshot, change anything, then replay the logged user actions on the repaired system.[^p2]
- The log records actions as verbs, which carry what the user intended rather than the resulting data.[^p4][^p5] Operations that don't commute have to be logged in the order they ran.[^p3]
- Each verb defines a test for commuting with another, a test for independence, and how to order them.[^p6]

## What people already saw

- Inconsistencies "not already seen by an external observer are acceptable—even desirable—as they represent the positive effects of repairs".[^p3]
- When someone already saw a state that replay changes, the verb compensates: it ignores the inconsistency, mitigates it, or explains it to the user.[^p6] In the e-mail store, that means a message in the user's mailbox apologising for it.[^p8]
- An operation that failed while the user watched isn't replayed, because the user's later choices were informed by the failure.[^p6]

## Where we use it

[Inverting patches](reference-inverting-patches.md) uses it for undo that recomputes later work, and for telling people what changed.

[^p2]: Section 2, p. 2.

[^p3]: Section 2, p. 3.

[^p4]: Section 3, p. 4.

[^p5]: Section 3, p. 5.

[^p6]: Section 3, p. 6.

[^p8]: Section 4, p. 8.
