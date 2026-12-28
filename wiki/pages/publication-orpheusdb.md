---
description: Huang and others' versioning for relational databases, with immutable records shared by versions
aliases:
  - OrpheusDB
  - "OrpheusDB: bolt-on versioning for relational databases"
url: http://www.vldb.org/pvldb/vol10/p1130-huang.pdf
authors:
  - Silu Huang
  - Liqi Xu
  - Jialin Liu
  - Aaron J. Elmore
  - Aditya Parameswaran
year: 2017
---

# OrpheusDB: bolt-on versioning for relational databases

"OrpheusDB: Bolt-on Versioning for Relational Databases", by Silu Huang, Liqi Xu, Jialin Liu, Aaron J. Elmore and Aditya Parameswaran, adds versions to an ordinary relational database without changing it. Records never change: a change makes a new record, and each version lists the records it holds. It was published in _Proceedings of the VLDB Endowment_ 10(10), pp. 1130–1141, in 2017.

We read the published PDF on 2026-12-28.

## What we take from it

- Records are immutable: "any modifications to any record attributes result in a new record", identified by a hidden record ID, and versions and records are many-to-many.[^p1131][^p1132]
- A commit is compared only with its parent versions, so a row that's deleted and added again gets a new record ID.[^p1132]
- Of five ways to store versions, it keeps the records in one table and, for each version, a list of their record IDs, so a commit is one insert.[^p1134]
- Storing every version as its own table took ten times the space, "because each record exists on average in 10 versions".[^p1134]
- Doubling the space, by splitting the records into partitions, made checking out a version 3 to 21 times faster.[^p1139]

## Where we use it

[Inverting patches](reference-inverting-patches.md) uses it for keeping old values whole, at the cost of copying a row for every change.

[^p1131]: Section 2, p. 1131.

[^p1132]: Section 2, p. 1132.

[^p1134]: Section 3, p. 1134, including Table 1.

[^p1139]: Section 5, p. 1139.
