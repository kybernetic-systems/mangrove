---
description: Buneman, Chapman and Cheney's measurements of how large stored provenance grows
aliases:
  - Provenance management in curated databases
url: https://doi.org/10.1145/1142473.1142534
authors:
  - Peter Buneman
  - Adriane Chapman
  - James Cheney
year: 2006
---

# Provenance management in curated databases

"Provenance management in curated databases", by Peter Buneman, Adriane Chapman and James Cheney, records where each value in a database came from, beside the data, and measures the cost. Stored naïvely, provenance grew to nearly two-fifths of the database's size over six months of simulated curation. Storing only each transaction's net changes, and only links that can't be inferred from a parent, cut it five to sevenfold. It was published at SIGMOD 2006, pp. 539–550.

We read the authors' copy, [from Buneman's site](http://homepages.inf.ed.ac.uk/opb/papers/sigmod2006.pdf), on 2026-12-28. Page numbers are the proceedings'.

## The design

- Provenance is a table beside the data, holding for each transaction and location the operation, insert, copy or delete, and where a copied value came from.[^p541]
- **Naïve** storage keeps one record for every node an update touches, so the exact update can be recovered from it.[^p542]
- **Transactional** storage keeps only each transaction's net changes, which loses the intermediate states.[^p542]
- **Hierarchical** storage keeps only the links that can't be inferred from a parent, so copying a subtree costs one record.[^p542][^p543]

## The costs

- In the experiment, 14,000 operations, "roughly 6 months of changes produced by 4 curators", were applied to a 27.3 MB database.[^p545] Naïve provenance reached about 10.5 MB, read from a chart, while the combined transactional and hierarchical storage stayed near 1.5 MB.[^p546]
- Naïve tracking "can increase the time to process each update by 28%", and the optimisations cut storage "by a factor of 5–7" and the added time to "less than 5–10%".[^p541]
- For a bulk update, provenance "may be proportional to the size of the database, not the size of the transformation", unless it's recorded with wildcards over paths.[^p549]

## Where we use it

[Inverting patches](reference-inverting-patches.md) uses it for what recording which patch set each value could cost, and how to keep it small.

[^p541]: Section 1, p. 541.

[^p542]: Section 3, p. 542.

[^p543]: Section 3, p. 543.

[^p545]: Section 5, p. 545.

[^p546]: Section 5, p. 546, from a chart.

[^p549]: Section 7, p. 549.
