---
description: Helland's case for append-only data, where corrections are new entries, as in an accountant's ledger
aliases:
  - Immutability changes everything
  - Accountants don't use erasers
url: https://www.cidrdb.org/cidr2015/Papers/CIDR15_Paper16.pdf
authors:
  - Pat Helland
year: 2015
---

# Immutability changes everything

Pat Helland's "Immutability Changes Everything" argues that systems are moving to data that's never changed, only added to. Like an accountant's ledger, a correction is a new entry, never an erasure. It was published at CIDR 2015.

We read the published PDF on 2026-12-28. The quotes are from its first page, in section 2, "Accountants don't use erasers".

## What we take from it

- "The truth is the log. The database is a cache of a subset of the log."[^s2]
- "Accountants don't use erasers or they go to jail. All entries in a ledger remain in the ledger. Corrections can be made but only by making new entries in the ledger."[^s2]
- A company's quarterly results include small corrections to the previous quarter, which are appended too, rather than reopening it.[^s2]
- Observed facts are kept apart from facts derived from them, such as balances, which are recomputed.[^s2]

## Where we use it

[Inverting patches](reference-inverting-patches.md) uses it for undo as a correcting entry, and for not reopening the past.

[^s2]: Section 2, "Accountants don't use erasers", p. 1.
