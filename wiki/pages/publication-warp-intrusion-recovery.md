---
description: Chandra and others' undo for web apps, which re-runs every later query that read undone data
aliases:
  - Warp
  - Intrusion recovery for database-backed web applications
url: https://people.csail.mit.edu/nickolai/papers/chandra-warp.pdf
authors:
  - Ramesh Chandra
  - Taesoo Kim
  - Meelap Shah
  - Neha Narula
  - Nickolai Zeldovich
year: 2011
---

# Warp: intrusion recovery for database-backed web applications

"Intrusion Recovery for Database-backed Web Applications", by Ramesh Chandra, Taesoo Kim, Meelap Shah, Neha Narula and Nickolai Zeldovich, describes Warp, which undoes an attack on a web application and re-runs the later work it affected, including queries that only read the data it changed. It asks users to resolve what can't be re-run. It was published at SOSP 2011.

We read the authors' PDF on 2026-12-28.

## What it takes from undoing

- A query that only reads "needs to be re-executed if the data read by that statement may have changed as a result of repair".[^p5]
- Warp keeps "every value that ever existed for each row", so a re-run query reads untouched rows as they were when it first ran.[^p5]
- Actions that can't be re-run "are marked as conflicts and WARP asks the user for help in resolving them".[^p2] Because users aren't always online, it queues a conflict and shows it when they next log in.[^p7]
- Users can undo their own actions, but a regular user can't start a repair that causes conflicts for other users.[^p7][^p8]
- "WARP cannot undo disclosures of private data."[^p2]

## Where we use it

[Inverting patches](reference-inverting-patches.md) uses it for dependants that read what an undone patch wrote, and for who may undo what.

[^p2]: Section 1, p. 2.

[^p5]: Section 3, p. 5.

[^p7]: Section 5, p. 7.

[^p8]: Section 5, p. 8.
