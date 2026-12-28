---
description: Ammann, Jajodia and Liu's repair, which undoes bad transactions and every one that read from them
aliases:
  - Recovery From Malicious Transactions
  - Attack recovery
  - Read-from dependencies
  - Read logs
url: https://doi.org/10.1109/TKDE.2002.1033782
authors:
  - Paul Ammann
  - Sushil Jajodia
  - Peng Liu
year: 2002
---

# Recovery from malicious transactions

"Recovery From Malicious Transactions", by Paul Ammann, Sushil Jajodia and Peng Liu, shows how to undo committed transactions found to be bad, together with every transaction that read, directly or through others, what they wrote, and keep the work of all the rest. To find those transactions it needs to know what each transaction read, which an ordinary database log doesn't record, so it compares ways to record reads or work them out. It was published in _IEEE Transactions on Knowledge and Data Engineering_ 14(5), 2002, pp. 1167–1185.

We read the copy Aadit supplied on 2026-12-29. Page numbers are the printed ones.

## Undoing a transaction and the transactions that read from it

- Undoing a committed transaction alone isn't enough: it "can only remove its direct effects, but cannot remove the indirect effects (if there are any) of Ti which are caused by the transactions affected by Ti".[^p1169]
- A transaction is **dependent upon** another if it reads an item after the other wrote it, with no write in between that wasn't aborted. A transaction is **affected** by another through the transitive closure of that relation, and a good transaction affected by a bad one is **suspect**.[^p1171] When T*i* reads x written by T*j*, the paper says T*i* "reads x from" T*j*.[^p1168]
- Only the bad and suspect transactions are undone, and only the suspect ones need to be re-run. A good transaction that read nothing a bad one wrote stays as it is.[^p1171] Undone suspect transactions "can be resubmitted" by users or by the repair process.[^p1174]
- The goal is to restore each **dirty** item, one written by a bad or suspect transaction, to its value before the first of them wrote it: "The resulting state will appear as if the bad and suspect transactions never executed."[^p1171]
- An undo is an **undo transaction**: for each write of the undone transaction, in reverse order, a write of the item's before value. It has only writes.[^p1169]
- The paper assumes there are no **blind writes**, writes of an item the transaction didn't first read: "if a transaction writes some data, the transaction is assumed to read the value first". Allowing them would let a good blind write break a chain of dependants, but the authors judge that not worth its cost.[^p1171]
- Our reading: with no blind writes, every later transaction that wrote an item also read it, so every later writer of a dirty item is suspect. That's why restoring the before value can't erase good work.
- It's not a cascading abort: cascading aborts follow reads only between active transactions, while this follows them between committed ones, "even if the second transaction began long after the first one committed".[^p1169]
- Compensating transactions need knowledge of what the application means. The paper uses only which transactions read and wrote which items, to fit commercial databases.[^p1169]

## How it finds them and what that costs

- The logs databases keep for ordinary recovery usually don't hold enough reads to find the dependants, so "efficient maintenance of read information is a critical issue".[^p1171]
- **A read log:** a record [T*i*, x] for each read, in the ordinary log or in a separate read log.[^p1172][^p1173] A separate log needs each read to note the last position in the write log, so that the two can be scanned in the order things happened.[^p1174]
- **Two-pass repair,** with the database stopped: scan forward from the first bad transaction, marking each item a bad transaction wrote as dirty, and each committed transaction that read a dirty item as suspect, whose writes become dirty too. Then scan backward and undo every bad and suspect transaction.[^p1172] The result is the state the history would have produced without them.[^p1173]
- **Repair while the database runs:** the repair undoes transactions as it finds them, and the scheduler rejects any read of an item marked dirty and rolls back the reader.[^p1174][^p1177] Repair may never finish while new transactions keep spreading the damage: "termination of repair cannot be guaranteed without taking additional measures", so the scheduler slows new work when the set of dirty items grows.[^p1175][^p1177]
- Two undo transactions can restore the same item in the wrong order and make it dirty again. So only the first undo of a dirty item restores it, to its value before it turned dirty, and later undos skip it.[^p1176]
- **The cost of a read log:** it doesn't force more writes to disk, "it does consume more storage". A read set can be large: a bank's monthly statement reads every transaction of the month.[^p1178] Recording a transaction's whole read set once at commit saves repeating its identifier, but stores large records.[^p1178]
- **Read sets from transaction types:** analyse each type of transaction's code once into a read set template, and fill it in with each transaction's inputs, which are "often much smaller in size than the read set".[^p1178][^p1179] For TPC-A's deposit the filled template is exact. For TPC-C's Stock-Level, what it reads depends on the data, so the template either covers every item it could read, or is filled in from the log at repair time, at more cost.[^p1179][^p1180]
- Templates make repair **complete but not exact**: it undoes every bad and suspect transaction, and possibly some good ones too.[^p1172][^p1182]
- **Granularity:** read sets can name rows or fields, and fields are "usually more accurate because in many cases not every field is useful when a tuple is read".[^p1179] A log of pages is too coarse, a log of row changes names the row, and a logical log that records operations can hold every read.[^p1182]
- **A prototype on Oracle:** triggers log writes, but they can't capture reads that change nothing, so the prototype works out read sets from the text of each SQL statement and its arguments.[^p1182] The paper reports no measurements.
- The paper's conclusion: "the more read information we maintain for repair purpose, the better result we get, although the more cost we may need to pay".[^p1183]
- **How far back:** once repair has reached a point, the work before it can be committed for good and its log discarded, after which "there is no automatic way to undo" those transactions.[^p1170]

## Where we use it

[Inverting patches](reference-inverting-patches.md) uses it for undoing the work that read an undone patch along with it, and for what finding that work costs: recording what each patch read.

[^p1168]: Section 1.1, p. 1168.

[^p1169]: Sections 2 and 3, p. 1169.

[^p1170]: Section 3, p. 1170.

[^p1171]: Section 4.2, p. 1171.

[^p1172]: Sections 4.2 and 5.1, p. 1172.

[^p1173]: Sections 5.1 and 5.2, p. 1173.

[^p1174]: Sections 5.2 and 6, p. 1174.

[^p1175]: Section 6.1, p. 1175.

[^p1176]: Sections 6.1 and 6.2, p. 1176.

[^p1177]: Section 6.3, p. 1177.

[^p1178]: Section 7, p. 1178.

[^p1179]: Sections 7.1 and 7.2, p. 1179.

[^p1180]: Section 7.2, p. 1180.

[^p1182]: Sections 7.5 and 8.1, p. 1182.

[^p1183]: Section 9, p. 1183.
