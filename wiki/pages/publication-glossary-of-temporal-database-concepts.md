---
description: Jensen and others' glossary, which separates when a fact was true from when it was recorded
aliases:
  - A glossary of temporal database concepts
  - Valid time
  - Transaction time
  - Bitemporal
url: https://discmaster.textfiles.com/file/19864/ftp.cs.arizona.edu.tar/ftp.cs.arizona.edu/tsql/doc/glossary.dvi/glossary.pdf
authors:
  - Christian S. Jensen
  - James Clifford
  - Shashi K. Gadia
  - Arie Segev
  - Richard T. Snodgrass
year: 1992
---

# A glossary of temporal database concepts

"A Glossary of Temporal Database Concepts", by Christian S. Jensen, James Clifford, Shashi K. Gadia, Arie Segev and Richard T. Snodgrass, defines the terms of temporal databases, including the two kinds of time a fact can have: when it was true, and when the database recorded it. It was published in _SIGMOD Record_ 21(3), in 1992.

We read a copy from an archive of the authors' FTP site, at the URL above, on 2026-12-28. Page numbers are that copy's.

## What we take from it

- "The valid time of a fact is the time when the fact is true in the modeled reality."[^p3]
- Transaction time is when a fact is stored in the database, and "as it is impossible to change the past, transaction times cannot be changed".[^p3]
- A bitemporal relation has both.[^p4]

Our reading: correcting a mistake changes when a fact was true, at a new transaction time, while recording a real change ends the old fact's valid time from now on. Both leave the record that the database once held the old value.

## Where we use it

[Inverting patches](reference-inverting-patches.md) uses it for the difference between undoing a mistake and recording a change.

[^p3]: p. 3.

[^p4]: p. 4.
