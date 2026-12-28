---
description: Kulkarni and Michels on SQL:2011's temporal tables, whose system-kept history users can't change
aliases:
  - Temporal features in SQL:2011
  - SQL:2011
  - System-versioned tables
  - Application-time period tables
  - FOR PORTION OF
url: https://doi.org/10.1145/2380776.2380786
authors:
  - Krishna Kulkarni
  - Jan-Eike Michels
year: 2012
---

# Temporal features in SQL:2011

"Temporal features in SQL:2011", by Krishna Kulkarni and Jan-Eike Michels, describes how the 2011 SQL standard gives table rows time periods. An application-time period records when a row is true in the world, and users set and change it. A system-time period records when the database held a row, and only the database sets it. A system-versioned table keeps every old version of a row, and users can't change or delete those versions. A table can have both periods. It was published in _SIGMOD Record_ 41(3), September 2012, pp. 34–43.

We read the copy Aadit supplied on 2026-12-29. Page numbers are the printed ones.

## Two kinds of time

- SQL:2011 adds no period data type. A period is a named pair of ordinary columns, for its start and end, declared in `CREATE TABLE` or `ALTER TABLE`.[^p35-periods] A period includes its start and excludes its end, and its end must come after its start.[^p35-periods]
- It follows the two times of the temporal literature: "valid time, the time period during which a row is regarded as correctly reflecting reality", and "transaction time, the time period during which a row is committed to or recorded in the database".[^p35-periods] Application-time periods give valid time, and system-versioned tables give transaction time. A table has at most one of each.[^p35-periods]

## Application time: changing what was true

- Users set an application-time period's start and end to any time, past, present or future, and may change them "as errors are discovered or new information is made available".[^p35-app]
- `UPDATE` and `DELETE` take `FOR PORTION OF` a period, from one time to another. A row whose period reaches outside it is split into two or three rows, and only the part inside is updated or deleted.[^p36] Updating an employee's department for part of 2011 turns one row into three: the old department before, the new one during, and the old one after.[^p36]
- After the split, `UPDATE` triggers fire for the updated part, and `INSERT` triggers fire for the other parts, as new rows. A `DELETE FOR PORTION OF` deletes the original row and inserts the parts left over.[^p36]
- A key can forbid overlapping periods, with `PRIMARY KEY (ENo, EPeriod WITHOUT OVERLAPS)`.[^p36-37] A foreign key with `PERIOD` requires the child's period to be covered by matching parent rows, together if not by one.[^p37]

## System time: a history users can't change

- System-versioned tables are for applications that "must maintain an accurate history of data changes", for business or legal reasons. Some institutions are "required by law to preserve historical data for a specified length of time".[^p38]
- Users must "be unable to modify the content of historical rows or the periods associated with any of the rows". This guarantees "that the recorded history of data changes cannot be tampered with".[^p38-39]
- The database sets the system-time columns, declared `GENERATED ALWAYS AS ROW START` and `ROW END`. An insert sets the start to the transaction's timestamp and the end to the latest time the type can hold.[^p39] The timestamp stays the same for the whole transaction.[^p39-fn]
- `UPDATE` and `DELETE` touch only current rows: "Users are not allowed to update or delete historical system rows."[^p39] An update first inserts a copy of the old row, ending at the transaction's timestamp, then updates the row to start there.[^p39-40] A delete removes nothing: it ends the row's system-time period.[^p40] A row's versions form one chain with no gaps.[^p40]
- `FOR PORTION OF SYSTEM_TIME` isn't allowed, because only the database moves system time.[^p40]
- Historical rows "form immutable snapshots of the past", so constraints are checked only on current rows, and were checked on each old row while it was current.[^p40]
- Queries read the current rows unless they ask for another time with `FOR SYSTEM_TIME AS OF`, `FROM … TO` or `BETWEEN … AND`.[^p41] So applications written for a table without versioning keep working once it has it.[^p41]
- Not found: the paper describes no way to remove historical rows, or to stop keeping them.

## Both at once

- A bitemporal table has both periods. The paper's example is a name change: the application-time period records when the new name became legal, and the system-time period records when the database learned it.[^p41] "Successive updates to bitemporal tables can journal complex twists and turns in the state of knowledge captured by the database."[^p41]
- In a bitemporal table, users set the application time, `UPDATE` and `DELETE` may use `FOR PORTION OF` the application-time period, and every update or delete of a current row keeps the old version as a historical row.[^p42]
- A query can ask both, such as which department an employee was in on 1 December 2010, as the database recorded it on 1 July 2011.[^p42]

Our reading: SQL:2011 has no separate statement for a correction. Correcting a mistake is an update `FOR PORTION OF` the past application time where the mistake was. Recording a change is an update `FOR PORTION OF` the application time from when it took effect. In a bitemporal table, both keep the old version, and its system time says when the database stopped believing it. So a correction and a change differ in which application time they touch, and the database keeps what it believed before either.

## SQLite

SQLite has none of these features. Its `CREATE TABLE` grammar has no `PERIOD FOR`, `WITH SYSTEM VERSIONING` or `WITHOUT OVERLAPS`, and `GENERATED ALWAYS AS` there declares a column computed from an expression, not a row's start or end time.[^sqlite-create] Its `UPDATE` grammar has no `FOR PORTION OF`.[^sqlite-update] So a period in SQLite is a pair of ordinary columns, as SQL:2011's are underneath, and the application keeps any history itself.

## Where we use it

[Inverting patches](reference-inverting-patches.md) uses it for how SQL records a correction and a change, and for a history that users can't change or erase.

[^p35-periods]: Section 2.1, p. 35.

[^p35-app]: Section 2.2, p. 35.

[^p36]: Section 2.2, p. 36.

[^p36-37]: Section 2.2.1, pp. 36–37.

[^p37]: Section 2.2.2, p. 37.

[^p38]: Section 2.3, p. 38.

[^p38-39]: Section 2.3, pp. 38–39.

[^p39]: Section 2.3, p. 39.

[^p39-fn]: Section 2.3, p. 39, footnote 3.

[^p39-40]: Section 2.3, pp. 39–40.

[^p40]: Sections 2.3 and 2.3.1, p. 40.

[^p41]: Sections 2.3.2 and 2.4, p. 41.

[^p42]: Section 2.4, p. 42.

[^sqlite-create]: SQLite, ["CREATE TABLE"](https://www.sqlite.org/lang_createtable.html), read on 2026-12-29.

[^sqlite-update]: SQLite, ["UPDATE"](https://www.sqlite.org/lang_update.html), read on 2026-12-29.
