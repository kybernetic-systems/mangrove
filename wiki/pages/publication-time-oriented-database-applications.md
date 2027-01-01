---
description: Snodgrass's book on valid time, transaction time and bitemporal tables in SQL, and their vacuuming
aliases:
  - Developing Time-Oriented Database Applications in SQL
  - Transaction-time table
  - Tracking log
  - Vacuuming
url: https://shop.elsevier.com/books/developing-time-oriented-database-applications-in-sql/snodgrass/978-0-08-050422-3
authors:
  - Richard T. Snodgrass
year: 1999
---

# Developing time-oriented database applications in SQL

_Developing Time-Oriented Database Applications in SQL_, by Richard T. Snodgrass, shows how to record in SQL when a fact was true (valid time) and when the database stored it (transaction time), and how to query and modify such tables. It separates a correction to the recorded history from a change in the world, and it treats a table's record of its own past states as append-only, which only vacuuming may shrink. It was published as a book by Morgan Kaufmann in 1999, with xxiii + 504 pages.

We read the copy Aadit supplied on 2026-12-29. Page numbers are the printed ones.

## Corrections and changes

- Valid time is "when a fact was true in the modeled reality", and transaction time is "when a fact was stored in the database". The two are orthogonal, so a table can have either, both or neither.[^p4]
- A modification is current, sequenced or nonsequenced. A current modification applies "from now to forever". A sequenced one applies over a given period, its period of applicability, which "could be in the past, in the future, or overlap now". A nonsequenced one treats the timestamps like any other column.[^p16][^p17]
- Current and sequenced modifications "mention what happened in reality because they model changes", while a nonsequenced one "concerns the specific representation (deleting particular records)". Nonsequenced modifications "are rare".[^p197][^p198]
- A valid-time table is edited in place to correct its history: "any row of the LOT table may change, as we correct mistakes about the captured history".[^p19] A sequenced deletion physically deletes the rows its period covers.[^p190]
- In a bitemporal table, which has both kinds of time, a correction is a retroactive modification: a sequenced one whose period of applicability lies before the time it's made.[^p295] The book's example corrects when Eva bought a flat three times: "not on January 10, as initially thought, nor on January 3, as later corrected, but on January 5".[^p299] Every version stays, so a query as of an earlier date still gives what was believed then, which the book calls "20-20 hindsight".[^p308]
- In current modifications, valid time and transaction time are both now. Sequenced modifications decouple them, so the user supplies the valid time.[^p294]
- A table with transaction time alone records a correction as an ordinary current update. The book's example "Correct the backup identifier for lot 433 to 37" ends the old row and inserts the new one, as any update does.[^p19][^p20]
- Snodgrass's case studies undo mistakes by reading the past. One reconstructs a table "as of the date it was last known to be correct" to find and undo bad changes.[^p225] Another finds when erroneous data was stored, rolls the table back to that time, works out the correct history, and records the correction, which is itself logged, "enabling someone later to see what happened when the change itself was in error".[^p278]

Our reading: an inverse patch is a nonsequenced modification, stated in terms of rows and values rather than of the world. It can be a correction or a change, and the data shows which only when a table has valid time and the inverse's period of applicability lies in the past.

## What a transaction-time table keeps

- A transaction-time table keeps every past state of a table. Rows are deleted only logically, "because physically deleting old rows would prevent past states from being reconstructed".[^p18] It "grows monotonically, with old rows remaining unchanged in perpetuity".[^p19]
- Only current modifications are allowed, "as past states cannot be changed".[^p19] Changing a past state would lose the state as it was stored, and a row whose stop time is after now records a future no one can know.[^p230] A table with transaction time can only insert rows, and set a row's transaction-stop time to now.[^p286]
- So a past state, once reconstructed, gives "the same result when evaluated at any time in the future".[^p249] In the proposed SQL3, "Changes are not allowed on the past states, as that would prevent secure auditing. Instead, compensating transactions are used to correct errors."[^p421] The database refuses such changes, so no one can rewrite history "to cover up his tracks".[^p421] Sequenced and nonsequenced modifications aren't permitted on such tables.[^p425]
- A log of changes can store before-images, the old values, or after-images, the new ones.[^p235] A log of before-images needs the current table to reconstruct the past. A log of after-images stores nothing for a delete but the key, yet holds every value, so the current table becomes "superfluous".[^p235][^p239] Without a column naming the operation, a delete followed by an insert of the same key looks like two updates.[^p233] Logs of either kind, logs that name the operation, and period-stamped tables hold the same information.[^p262]
- Vacuuming removes rows from the store of past states. Entity vacuuming removes entities judged less interesting, and temporal vacuuming removes what was logically deleted before some time. It's done to save space, and because "Many countries have laws that require that certain records be retained only for a fixed length of time."[^p269][^p270]
- "Vacuuming is a dangerous operation because it violates the underlying semantics of the transaction-time state table": past states can no longer be fully reconstructed, and a state reconstructed before vacuuming can differ from one reconstructed after it. Vacuuming can also destroy the evidence of an erroneous deletion made only yesterday.[^p270]
- So each vacuuming should be recorded in a vacuuming log, with who did it, when, and on what criteria, and its criteria should be monotonic: once a row meets them, it always will, so applying them again removes nothing that should have stayed.[^p271][^p272]
- In a bitemporal table, the store of past states holds rows that ended when an end time became known, and erroneous data that was corrected, which is "thankfully not that common".[^p338]

Our reading: Mangrove's history of patches behaves like transaction time, and an inverse patch is a compensating transaction that adds to it. Leaving a patch out of a copy, or erasing data, is vacuuming: it changes what past states a copy can reconstruct, so it needs its own record, as Snodgrass's vacuuming log is.

## Where we use it

[Inverting patches](reference-inverting-patches.md) uses it for the difference between a correction and a change, for compensating rather than changing the past, and for vacuuming as a way to erase history. [Offer snapshots and pruning, and leave when to use them to policy](decision-leave-snapshots-to-policy.md) uses its warning about vacuuming.

[^p4]: Section 1.1, p. 4.

[^p16]: Section 2.1.2, p. 16.

[^p17]: Section 2.1.2, p. 17.

[^p18]: Section 2.2, p. 18.

[^p19]: Section 2.2, p. 19.

[^p20]: Section 2.2, Table 2.9, p. 20.

[^p190]: Section 7.2.2, pp. 190–191.

[^p197]: Section 7.3, p. 197.

[^p198]: Section 7.3, p. 198.

[^p225]: Section 8.2.1, p. 225.

[^p230]: Section 8.3, p. 230.

[^p233]: Section 8.5, p. 233.

[^p235]: Sections 8.5 and 8.6, pp. 235–236.

[^p239]: Section 8.6, p. 239.

[^p249]: Section 8.10, p. 249.

[^p262]: Section 9.3, p. 262.

[^p269]: Section 9.5, p. 269.

[^p270]: Section 9.5, p. 270.

[^p271]: Section 9.5, p. 271.

[^p272]: Section 9.5, p. 272.

[^p278]: Chapter 10, introduction, p. 278.

[^p286]: Section 10.2.1, pp. 285–286.

[^p294]: Section 10.2.1, p. 294.

[^p295]: Section 10.2.2, p. 295.

[^p299]: Section 10.2.2, p. 299.

[^p308]: Section 10.3.1, p. 308.

[^p338]: Section 10.6, p. 338.

[^p421]: Section 12.8, p. 421.

[^p425]: Section 12.8.3, p. 425.
