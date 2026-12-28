---
description: Garcia-Molina and Salem's long transactions, undone by compensating transactions
aliases:
  - Sagas
  - Compensating transactions
url: https://doi.org/10.1145/38713.38742
authors:
  - Hector Garcia-Molina
  - Kenneth Salem
year: 1987
---

# Sagas

"Sagas", by Hector Garcia-Molina and Kenneth Salem, splits a long transaction into a sequence of transactions, each with a compensating transaction that undoes it. A compensation undoes a transaction's effect by its meaning, not by restoring old values. It was published at SIGMOD 1987.

We read Princeton technical report CS-TR-070-87, January 1987, which has the same title, authors and content, on 2026-12-28. Page numbers are the report's.

## Compensation

- A compensating transaction "undoes, from a semantic point of view, any of the actions performed by Tᵢ, but does not necessarily return the database to the state that existed when the execution of Tᵢ began".[^p2][^p3]
- Restoring an old value would undo other people's work: a compensation can't simply store the number of seats that existed when a reservation ran, "because other transactions could have run between" them.[^p3]
- A saga either runs every transaction, or runs some of them and then their compensations in reverse order.[^p3]
- A transaction records what its compensation needs, such as its parameters.[^p5]
- A compensation can fail, which leaves the system stuck, and some actions can't be compensated at all: "if a transaction fires a missile, it may not be possible to undo this action".[^p10][^p14]

## Where we use it

[Inverting patches](reference-inverting-patches.md) uses it for undoing by meaning rather than by restoring old values.

[^p2]: p. 2.

[^p3]: p. 3.

[^p5]: p. 5.

[^p10]: p. 10.

[^p14]: p. 14.
