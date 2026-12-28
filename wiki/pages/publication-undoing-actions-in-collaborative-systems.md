---
description: Prakash and Knister's selective undo, which moves an operation to the end and appends its inverse
aliases:
  - A framework for undoing actions in collaborative systems
  - Selective undo
url: https://web.eecs.umich.edu/~aprakash/papers/undo-tochi94.pdf
authors:
  - Atul Prakash
  - Michael J. Knister
year: 1994
---

# A framework for undoing actions in collaborative systems

"A framework for undoing actions in collaborative systems", by Atul Prakash and Michael J. Knister, lets a user undo an operation that isn't the latest: the operation is moved to the end of the history by reordering, and its inverse is appended. An operation that can't be moved past a later, conflicting one can't be undone. It was published in _ACM Transactions on Computer-Human Interaction_ 1(4), pp. 295–330, in 1994.

We read the authors' preprint on 2026-12-28. Page numbers are the preprint's.

## How undo works

- Each application supplies three functions: whether two operations conflict, how to reorder them, and an operation's inverse. "The operations must be reversible and capable of being re-ordered when no dependencies between the operations exist."[^p7]
- Undoing appends the inverse to the end of the history, rather than removing the operation.[^p6]
- An operation is moved to the end first. "If it cannot be shifted to the end due to a conflict along the way, it cannot be undone."[^p13] An operation A can't be undone unless a later, conflicting operation B is undone too.[^p8]
- Operations store what their inverse needs, such as the character a deletion removed.[^p11]
- An operation isn't undone twice unless its undo was itself undone first.[^p17]

## Experience

- In their editor, undo "sometimes failed due to conflicts when users expected them to succeed".[^p23] Defining conflicts more loosely broke reordering and inverses. Their conclusion was to make the conflict test false whenever possible, which they did by giving operations stable locators.[^p24]

## Where we use it

[Inverting patches](reference-inverting-patches.md) uses it for selective undo, and for refusing to undo an operation that later ones depend on.

[^p6]: p. 6.

[^p7]: p. 7.

[^p8]: p. 8.

[^p11]: p. 11.

[^p13]: p. 13.

[^p17]: p. 17, Lemma 5.

[^p23]: p. 23.

[^p24]: p. 24.
