---
description: Stewen and Kleppmann's undo for replicated registers, where users undo their own actions
aliases:
  - Undo and redo support for replicated registers
url: https://arxiv.org/abs/2404.11308
authors:
  - Leo Stewen
  - Martin Kleppmann
year: 2024
---

# Undo and redo support for replicated registers

"Undo and Redo Support for Replicated Registers", by Leo Stewen and Martin Kleppmann, defines undo for a value that several users edit: each user undoes their own last operation, and redo is an undo of an undo. It was published at PaPoC 2024.

We read the arXiv PDF on 2026-12-28.

## What we take from it

- Local undo "restores to the state prior to the last operation performed by the same user", even when another user changed the value since.[^p2]
- An undo is a new operation that points at the operation it restores to, which "basically renders a redo as an 'undo of an undo'".[^p3]
- It keeps the full causal history of operations.[^p3]

## Where we use it

[Inverting patches](reference-inverting-patches.md) uses it for what undo means to the person using an app.

[^p2]: p. 2.

[^p3]: p. 3.
