---
description: Bhattacherjee and others on the trade-off between storing versions and recreating them
aliases:
  - Principles of dataset versioning
  - Recreation/storage tradeoff
url: http://www.vldb.org/pvldb/vol8/p1346-bhattacherjee.pdf
authors:
  - Souvik Bhattacherjee
  - Amit Chavan
  - Silu Huang
  - Amol Deshpande
  - Aditya Parameswaran
year: 2015
---

# Principles of dataset versioning

"Principles of Dataset Versioning: Exploring the Recreation/Storage Tradeoff", by Souvik Bhattacherjee, Amit Chavan, Silu Huang, Amol Deshpande and Aditya Parameswaran, treats storing versions as a trade-off: each version is stored whole or as a delta from another, and storing less means recreating a version costs more. A little extra space buys a lot: on one dataset, 10% more space than the minimum cut the total cost of recreating versions a thousandfold. It was published in _Proceedings of the VLDB Endowment_ 8(12), pp. 1346–1357, in 2015.

We read the published PDF on 2026-12-28.

## What we take from it

- Each version is either stored whole or as a delta from one other version, and recreating a version costs the sum along its chain of deltas.[^p1348][^p1349]
- Deltas can be lopsided: "delete all tuples with age > 60" is small, but "the reverse delta … is likely to be quite large".[^p1349]
- Choosing what to store under a budget is NP-hard, so the paper gives heuristics.[^p1348]
- On one dataset, "a space budget of 1.1× the MCA storage cost reduces the sum of recreation cost by three orders of magnitude".[^p1355]
- A delta has only one parent, so merges are outside the model.[^p1348]

## Where we use it

[Inverting patches](reference-inverting-patches.md) uses it for the cost of rebuilding old values from patches, and [Offer snapshots and pruning, and leave when to use them to policy](decision-leave-snapshots-to-policy.md) for keeping snapshots.

[^p1348]: Section 2, p. 1348, including Table 1.

[^p1349]: Section 2, p. 1349.

[^p1355]: Section 5, p. 1355.
