---
description: Bailis and others' paper on which database invariants survive merging divergent copies
aliases:
  - Coordination Avoidance in Database Systems
  - Invariant confluence
  - I-confluence
url: https://www.vldb.org/pvldb/vol8/p185-bailis.pdf
authors:
  - Peter Bailis
  - Alan Fekete
  - Michael J. Franklin
  - Ali Ghodsi
  - Joseph M. Hellerstein
  - Ion Stoica
year: 2014
---

# Coordination Avoidance in Database Systems

"Coordination Avoidance in Database Systems", by Peter Bailis, Alan Fekete, Michael J. Franklin, Ali Ghodsi, Joseph M. Hellerstein and Ion Stoica, asks when copies of a database can accept transactions on their own and still keep the application's invariants once they're merged. Its answer is invariant confluence: whether any two valid states that diverged from a common ancestor merge into a valid state.[^p189] It analyses common SQL constraints, and finds many invariant-confluent, including some forms of foreign keys, unique value generation and check constraints, while primary keys in general aren't.[^p186] It was published in _Proceedings of the VLDB Endowment_ 8(3), pp. 185–196, for VLDB 2015.[^p185]

We read the published version, from the VLDB Endowment's site, on 2026-12-28.

## The model

Each copy holds a set of versions, and transactions add versions to their copy. Merging two copies is the set union of their versions.[^p188] A state is valid when the invariant holds on it.[^p188]

A set of transactions is invariant-confluent, with respect to an invariant, if every two states reachable by those transactions from a common ancestor, each of them valid, merge into a valid state.[^p189] When transactions are invariant-confluent, copies can accept them without coordinating. When they aren't, no copy can accept them on its own and guarantee the invariant.[^p189]

## Which constraints survive a merge

| Invariant            | Operation             | Invariant-confluent |
| -------------------- | --------------------- | ------------------- |
| Attribute equality   | Any                   | Yes                 |
| Attribute inequality | Any                   | Yes                 |
| Uniqueness           | Choose specific value | No                  |
| Uniqueness           | Choose some value     | Yes                 |
| `AUTO_INCREMENT`     | Insert                | No                  |
| Foreign key          | Insert                | Yes                 |
| Foreign key          | Delete                | No                  |
| Foreign key          | Cascading delete      | Yes                 |

Source: a selection of Table 2's SQL invariants.[^p190]

- **Uniqueness:** two copies can each insert the same value, and their merge breaks the constraint. Choosing some unique value, such as from a part of the ID space that only one copy uses, merges safely.[^p190][^p191]
- **Foreign keys:** arbitrary deletes are unsafe, because a record can be added to a department that was deleted at the same time. A cascading delete, which also deletes the matching records on the other side, is invariant-confluent.[^p191]

## Where we use it

[Patch theory](explanation-patch-theory.md) uses it for the second condition of being free of conflict, a valid state: which pairs of changes can leave an invalid state, and which never can.

[^p185]: The first page, with the journal's details, p. 185.

[^p186]: Section 1, "Introduction", p. 186.

[^p188]: Section 3, "System model", Definition 1, p. 188.

[^p189]: Section 4, "Consistency sans coordination", Definition 6 and Theorem 1, p. 189.

[^p190]: Section 5, "Applying invariant confluence", Table 2, p. 190.

[^p191]: Section 5, its paragraphs on uniqueness and "Foreign Keys", p. 191.
