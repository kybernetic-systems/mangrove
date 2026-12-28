---
description: Maddox and others' relational database with branches, which detects conflicts field by field
aliases:
  - Decibel
  - "Decibel: the relational dataset branching system"
url: http://www.vldb.org/pvldb/vol9/p624-maddox.pdf
authors:
  - Michael Maddox
  - David Goehring
  - Aaron J. Elmore
  - Samuel Madden
  - Aditya Parameswaran
  - Amol Deshpande
year: 2016
---

# Decibel: the relational dataset branching system

"Decibel: The Relational Dataset Branching System", by Michael Maddox, David Goehring, Aaron J. Elmore, Samuel Madden, Aditya Parameswaran and Amol Deshpande, is a relational store with branches, commits and merges, like git for tables. It tracks records by primary key and compares three storage layouts. It was published in _Proceedings of the VLDB Endowment_ 9(9), pp. 624–635, in 2016.

We read the published PDF on 2026-12-28.

## What we take from it

- It tracks a record across versions by its primary key, which it expects never to change.[^p626]
- A merge compares each field with the branches' lowest common ancestor, so changes to different fields of a row don't conflict.[^p627][^p629]
- Of its three layouts, one keeps every record in a shared file with a bitmap of the records each branch holds, from which "old records cannot be removed entirely".[^p628] Another appends records to a file per branch, with markers for deleted ones.[^p629]
- Commit metadata took under 1% of the storage.[^p633]
- "Decibel copies complete records on each update", so updating every row grew a 100 GB dataset to 180 GB.[^p633]

## Where we use it

[Inverting patches](reference-inverting-patches.md) uses it for the cost of copying whole rows.

[^p626]: Section 2, p. 626.

[^p627]: Section 2, p. 627.

[^p628]: Section 3, p. 628.

[^p629]: Section 3, p. 629.

[^p633]: Section 5, p. 633, Tables 2 and 4.
