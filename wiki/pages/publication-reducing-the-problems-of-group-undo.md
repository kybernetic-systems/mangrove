---
description: Ressel and Gunzenhäuser's group undo, which transforms a user's inverse past others' later work
aliases:
  - Reducing the problems of group undo
  - Local group undo
  - Global group undo
  - adOPTed
url: https://doi.org/10.1145/320297.320312
authors:
  - Matthias Ressel
  - Rul Gunzenhäuser
year: 1999
---

# Reducing the problems of group undo

"Reducing the problems of group undo", by Matthias Ressel and Rul Gunzenhäuser, lets each user of a shared editor undo their own latest commands, even after other users have changed the document since. It takes the inverse of the command as if it were issued straight after the command, then transforms it past everyone's later commands, so it undoes what the user meant in the document as it is now. Two new operators, mirror and fold, keep each undone command and its undo from affecting anyone else's work. It was published in the proceedings of GROUP '99, the ACM conference on supporting group work, pp. 131–139.

We read the copy Aadit supplied on 2026-12-29. Page numbers are the printed ones.

## The problems of group undo

- **Whose step is undone.** "Global group undo" undoes the last step anyone took, and "local group undo" undoes the last step the local user took.[^p131] Global undo "always leads to a former application state". Local undo, in most cases, doesn't.[^p131]
- **The inverse alone does the wrong thing.** X inserts S into M, giving MS, and Y then inserts A between them, giving MAS. The inverse of X's insert deletes the character at position 2, which is now Y's A. The right command deletes position 3 and leaves MA, "an application state not occurring before, but the one expected".[^p131][^p132] So "returning to a previous application state cannot represent a criterion for local group undo to be considered correct".[^p132]
- **Order matters.** Starting from ab, X deletes a, then Y deletes b, and both undo. Users would expect ab, but many schemes give ba.[^p132] The authors call this the Order Puzzle.
- **Concurrent identical changes.** X and Y both delete the same character b at the same time. Deleting it once is enough, so each user's delete becomes a no-op on the other's copy. When Y undoes, b should stay deleted, because X deleted it too.[^p135]
- **Oscillation.** Two users insert the same missing word, see it twice, both undo, and both insert it again. The authors leave this to a social protocol, such as who's the writer and who corrects spelling, and in their tests "occurrences of oscillation were very rare".[^p137]

## What correct undo means

- **Five requirements:** correctness, simplicity, efficiency, generality and awareness.[^p132]
- **Correctness:** "The effect of an undo request may not depend on other users' requests." In particular, it doesn't depend on when the user asks, as long as they've issued nothing else since. And each user can return to any earlier state by undoing everything they did after it.[^p132] Later they call two conditions necessary: undoing a command, or a set of commands, has "no overall effect on the application state", and the moment of the undo doesn't change its result.[^p137]
- **Simplicity:** in the most general scheme, anyone could undo any command, and would have to say which. "Typically, however, most users will undo only their own commands", the latest first.[^p132]
- **Efficiency:** undoing a command has to be related to every command after it, so it costs time linear in the number of later commands. When the later commands add up to no change, it should take constant time.[^p132]
- **Generality:** "Users should be able to trust the system that all their actions can be reversed." Undo applies to every command, including an undo, which makes redo.[^p132]
- **Awareness:** "Once a command is part of the interaction history, it should not be removed." An undo is added to the history, so people can review what others did. "If in doubt, whether to keep information or not, it is better to keep it."[^p132][^p133]
- **Why undo matters more in groups:** "users are especially afraid of destroying artifacts created by other participants", and undo helps them overcome that.[^p131] Undo is "basically a user intention": reversing a slip, backing out of a mistake found later, returning to an earlier state, or exploring alternatives.[^p131]

## How it reduces them

- **Transformation.** The editor, Joint Emacs, uses the adOPTed algorithm: each copy runs local commands at once and transforms commands from others so they keep their intended effect. All copies converge, causal order is kept, and each command's intention is preserved.[^p133][^p137]
- **Mirror.** Since an undo mustn't depend on others' commands, the authors assume it was issued straight after the command it undoes. They place the inverse there, and transform it past the later commands to get the command to run now.[^p134]
- **Fold.** A command and its undo form a "do-undo-pair", which should have no effect on other users' commands. Folding copies another user's command from before the pair to after it, so the pair cancels out for everyone else.[^p135] This solves the Order Puzzle and the concurrent deletes.[^p135][^p136]
- **Cost.** Undo takes one mirror, plus at most one transformation for each command others issued since. Do-undo-pairs among them are skipped. So it costs constant time when everything since is undone, and linear time when nothing is.[^p137]
- **Users noticed nothing.** "Users do not notice the underlying group undo scheme at all, they just behave and feel as if they were using the undo function of a single-user application."[^p137]

## Limits

- **Undo needs a transformation for every pair of commands.** "Is undo always available? The answer to this question is 'Yes, if...'". Rules exist for inserting and deleting text, and the authors expect them to carry over to any linear data with inserts and deletes.[^p137][^p138] For text, they show that undo works for every command, "no matter whether it is overlapping with another one or not".[^p137][^p138]
- **Only chronological undo.** Each user undoes their own commands latest first. "We don't claim we have a solution for implementing selective undo." Giving every command its own dimension would solve it in theory, but isn't feasible. A smaller option gives each user ten dimensions, to undo any of their last ten commands.[^p137]

## Other approaches, as the authors describe them

- **GINA's direct undo** undoes a command only if the state still matches what the command left. A red square can be uncoloured only while it's still red. "In this way undo is easily implemented, but is not always available."[^p138]
- **DistEdit,** Prakash and Knister's editor, reorders a linear history to move the command to the end. Its transformations are undefined for commands on regions that touch or overlap, it costs time quadratic in the length of the history, and it doesn't solve the Order Puzzle.[^p138]
- **Abowd and Dix** keep placeholders for deleted characters, so undo can reinsert them in order. The list of placeholders has to be updated with every later command, even if it's never used.[^p138]

Our reading: Mangrove's patches change rows and cells, not positions in a text. A row is identified by a key made when it's inserted,[^uuid] so an inverse needs no shifting, so the problem of Example 1 doesn't arise. The concurrent-deletes case does: two patches that delete the same row, where one is undone. Abowd and Dix's placeholders resemble keeping deleted rows marked deleted, and GINA's test resembles SQLite checking old values when it applies a changeset.

## Where we use it

[Inverting patches](reference-inverting-patches.md) uses it for undoing your own last change rather than anyone's, for transforming an inverse past later work, and for undoing one of two identical concurrent changes.

[^p131]: Introduction, and "Problems of local group undo", p. 131.

[^p132]: "Problems of local group undo" and "Requirements", p. 132.

[^p133]: "Requirements" and "Transformation-based approach", p. 133.

[^p134]: "Transformation-based local group undo", "Single-step local group undo", p. 134.

[^p135]: "Transformation-based local group undo", "Folding operator", p. 135.

[^p136]: "Transformation-based local group undo", p. 136.

[^p137]: "Complexity", "Evaluation" and "Discussion", p. 137.

[^p138]: "Discussion", p. 138.

[^uuid]: [Identify rows by a UUIDv7 key](decision-identify-rows-by-uuidv7.md)
