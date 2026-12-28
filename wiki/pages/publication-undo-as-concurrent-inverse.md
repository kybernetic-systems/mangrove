---
description: Sun's undo of any operation at any time, by transforming its inverse past every later operation
aliases:
  - Undo as concurrent inverse in group editors
  - ANYUNDO
  - REDUCE undo
url: https://doi.org/10.1145/586081.586085
authors:
  - Chengzheng Sun
year: 2002
---

# Undo as concurrent inverse in group editors

"Undo as Concurrent Inverse in Group Editors", by Chengzheng Sun, undoes any operation in a shared text editor at any time and in any order, without conflicts. It treats undoing an operation as running its inverse, made just after the operation but concurrent with everything done since, and adjusts that inverse past the later operations by operational transformation. It defines what a correct undo must achieve and proves its algorithm achieves it. It was published in _ACM Transactions on Computer-Human Interaction_ 9(4), pp. 309–361, in 2002, and extends Sun's CSCW 2000 paper, "Undo any operation at any time in group editors".

We read the copy Aadit supplied on 2026-12-29. Page numbers are the printed ones.

## Undo as a concurrent inverse

- **The problem.** In "abc", user 1 inserts X at position 2, then user 2 inserts Y at position 2, giving "aYXbc". Undoing user 1's insert by running its inverse, delete at position 2, deletes Y instead of X. And a user's last operation isn't the group's last operation.[^p310]
- **Earlier systems.** DistEdit can't undo an operation that conflicts with a later one. adOPTed undoes a user's operations only in reverse order. GINA and Suite run the inverse in the current state, which fails when the object it refers to is gone.[^p311]
- **Operational transformation** adjusts an operation, such as the position of an insert, for the effect of concurrent operations that ran before it, so it has the effect it was meant to have.[^p314]
- **What undo must achieve.** Undoing an operation takes the document to "a state that it would have gone to if operation Oi had never been performed but all other operations had been performed".[^p316] That state can be one the document was never in, so "returning to a previous state cannot be a necessary condition for the correctness of undoing an individual operation".[^p317]
- **The undo property.** Undoing every operation after some state, in any order, must restore that state.[^p317][^p318] Together with convergence, causality and intention preservation, these are the paper's correctness criteria for group undo.[^p318] Its algorithm's undo effect doesn't depend on the order of undos.[^p331]
- **What an inverse needs.** Every operation is assumed to have an inverse, and the history keeps the characters each delete removed, to make it.[^p315][^p318] An operation followed by its inverse must change nothing, and must change nothing when other operations are transformed past the pair.[^p318]
- **The method.** The inverse is treated as made right after the operation and concurrent with every later one. It's transformed past each later operation in turn, then run on the current document.[^p319]
- **The inverse is a mark.** After running, the inverse is moved back beside its operation, where the pair acts as no operation, and is skipped in later transformations. So the history needn't store the inverse: it marks the operation as undone. Redo is undoing the inverse, which removes the mark.[^p320][^p321]
- **Undo travels as a name.** A site sends the undone operation's identifier, and each site makes and transforms the inverse itself.[^p321] An undo has the same effect as an ordinary edit made at the same moment, which gives convergence and intention preservation.[^p334][^p336]
- **Edits concurrent with an undo.** An edit made after an operation but concurrently with its undo has to be transformed past the inverse, which the mark hides, so the pair is split apart while the edit is placed.[^p325][^p326]
- **Our reading:** the paper's third inverse property asks that two ways of undoing agree: moving the operation to the end and inverting it, as [Prakash and Knister](publication-undoing-actions-in-collaborative-systems.md) do, or inverting it in place and transforming the inverse forward.[^p330]

## Puzzles and practice

- **Puzzles.** Every known undo puzzle comes from transformations that break the second or third inverse property, and the paper fixes the transformation functions rather than the control algorithm.[^p337] For example, in "ab", deleting a and then b, then undoing both concurrently, can give "ba" without special care.[^p337]
- **Overlapping deletes.** When two concurrent deletes remove the same character, undoing one of them must leave it deleted, because the other delete still holds.[^p339] In "ABCDEF", with four overlapping deletes of "BCD", "EF", "DE" and "CDE", undoing the first restores only "B".[^p346][^p348]
- **Lossy transformations.** Some transformations lose what's needed to reverse them, so the history keeps each operation's original form beside its transformed one.[^p343]
- **Cost.** Undoing an operation takes 2N transformations, where N is the number of operations after it, and more in the worst case, but that "has not caused any practical performance problem" because users rarely edit overlapping text concurrently.[^p349][^p350]
- **Policy and mechanism.** Which operations can be undone, and in what order, is kept separate from how to undo one.[^p312] Users choose a global scope, undoing anyone's operations, or a local one, undoing their own, and single-step, chronological or selective undo.[^p352]
- **Telling the user.** When undoing one of several overlapping deletes changes nothing visible, a window shows the deletes that remain, and the user can undo them too or talk to whoever made them.[^p352][^p353]
- **What can't be undone.** A checkpoint makes every copy converge and empties the history, and operations before it "are treated as committed and will not be available for undo any more".[^p353] Undoing any operation at any time needs every operation of a session kept.[^p354]
- **Compound operations,** such as replace, are split into primitive operations that share an identifier, and undoing the compound undoes them all.[^p353]
- **Operation and user intention differ.** Preserving what an operation did doesn't preserve what its user meant, such as making a word plural, and that's left open.[^p314]
- **Scope.** The results apply to documents of linearly ordered objects addressed by position, and have been applied to graphics editors and to operation-based revision control.[^p358][^p359]

## What it adds to the CSCW 2000 paper

- The paper lists its additions: formal definitions of the undo effect and undo property, consistency when undos and edits are concurrent, correctness proofs, transformation functions that preserve the inverse properties, and the implementation.[^p312]
- The CSCW 2000 paper solved one puzzle by reordering inserts before concurrent deletes, which needs to know each operation's type. This one solves it from the concurrency between operations alone.[^p339] A reviewer of the 2000 paper found the case that no rule for breaking ties between inserts at the same position handles.[^p339]
- The 2000 paper sketched recovering overlapping deletes. This one gives the functions that do it.[^p340]

## Where we use it

[Inverting patches](reference-inverting-patches.md) uses it for undo that transforms an inverse past later work instead of refusing it, and for what undoing one of two overlapping deletes should do.

[^p310]: Section 1, p. 310.

[^p311]: Section 1, p. 311.

[^p312]: Section 1, p. 312.

[^p314]: Section 2, p. 314.

[^p315]: Section 2, p. 315.

[^p316]: Section 3.2, p. 316.

[^p317]: Sections 3.2 and 3.3, p. 317.

[^p318]: Sections 3.3 and 4.1, p. 318.

[^p319]: Section 4.2, p. 319.

[^p320]: Section 4.3, p. 320.

[^p321]: Section 4.3, p. 321.

[^p325]: Section 5.2, p. 325.

[^p326]: Section 5.2, p. 326.

[^p330]: Section 6.2, Lemma 2 and Corollary 1, p. 330.

[^p331]: Section 6.2, Lemma 4, p. 331.

[^p334]: Section 6.4, Lemma 8, p. 334.

[^p336]: Section 6.4, Theorems 5 and 6, p. 336.

[^p337]: Sections 7.1 and 7.2.1, p. 337.

[^p339]: Sections 7.3.1 and 7.3.2, p. 339.

[^p340]: Section 7.3.2, p. 340.

[^p343]: Section 7.4.2, p. 343.

[^p346]: Section 7.6.2, p. 346.

[^p348]: Section 7.6.2, p. 348.

[^p349]: Section 7.7, p. 349.

[^p350]: Section 7.7, p. 350.

[^p352]: Section 8.2, p. 352.

[^p353]: Sections 8.2 and 8.3, p. 353.

[^p354]: Section 8.4, p. 354.

[^p358]: Section 10, p. 358.

[^p359]: Section 10, p. 359.
