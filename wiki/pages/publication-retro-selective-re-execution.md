---
description: Kim and others' Retro, which undoes an action by re-running only the actions it influenced
aliases:
  - Retro
  - Intrusion recovery using selective re-execution
url: https://people.csail.mit.edu/nickolai/papers/kim-retro.pdf
authors:
  - Taesoo Kim
  - Xi Wang
  - Nickolai Zeldovich
  - M. Frans Kaashoek
year: 2010
---

# Retro: intrusion recovery using selective re-execution

"Intrusion Recovery Using Selective Re-execution", by Taesoo Kim, Xi Wang, Nickolai Zeldovich and M. Frans Kaashoek, describes Retro, which undoes an action by rolling back what it changed and re-running only the later actions it may have influenced. It was published at OSDI 2010.

We read the authors' PDF on 2026-12-28.

## What we take from it

- Retro records a graph of objects, checkpoints and actions, with the dependencies between them.[^p4]
- To undo an action, it rolls back what the action modified, replaces it with nothing, and re-runs the actions it may have influenced, so the system keeps "the effects of all legitimate actions since the compromise, but none of the effects of the attack".[^p4]
- It skips re-running an action whose inputs are the same as when it first ran, which stops the cascade.[^p4]
- It relies on compensating actions for effects outside the system, and asks the administrator when there's none.[^p4][^p5]
- The space given to its logs sets how far back it can undo: its recovery horizon.[^p4]

## Where we use it

[Inverting patches](reference-inverting-patches.md) uses it for undo that re-runs only the work that depends on what was undone.

[^p4]: Section 3, p. 4.

[^p5]: Section 3, p. 5.
