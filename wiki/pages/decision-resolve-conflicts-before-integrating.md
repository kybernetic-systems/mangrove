---
description: A person resolves each conflict before their copy integrates it, and the resolution is a patch
date: 2026-12-28
deciders:
  - Aadit Shah
aliases:
  - Merge patch
  - Conflict-free copies
  - Resolution patches
---

# Resolve conflicts before integrating them

When patches conflict, because they're ambiguous or because together they break a constraint, a person, or one of their policies, resolves the conflict before their copy integrates them. The resolution is itself a patch, like a merge commit, which depends on every patch in the conflict, so other copies integrate it with them and don't have to resolve the conflict again.

## Context

As agreed in [#67](https://github.com/kybernetic-systems/mangrove/issues/67), two sets of changes are free of conflict only when there's no ambiguity and the result is valid, and [people resolve conflicts](decision-people-resolve-conflicts.md), by hand or by policy. What wasn't decided is what a copy does with conflicting patches before someone resolves them.

[#61](https://github.com/kybernetic-systems/mangrove/issues/61) researched patch theory, and [Patch theory](explanation-patch-theory.md) records what it found. Pijul keeps conflicts in a repository's state, so every merge succeeds. Darcs counts a conflict as resolved by a patch that depends on every patch in it. SQLite enforces primary keys, `UNIQUE` and `NOT NULL` on every statement, with no way to turn them off.

The first draft of [#76](https://github.com/kybernetic-systems/mangrove/pull/76) proposed keeping conflicts in the state, as Pijul does. On 2026-12-28, Aadit chose to resolve them first: people shouldn't see a broken system, with broken views and forms, while a conflict waits, and SQLite's own constraints should keep working, rather than being left undeclared and replaced by checks of our own, which could cost performance.

## Options

1. **Keep conflicts in the state,** as Pijul does.
   - Pros: integration never waits on a person, copies with the same patches agree, and no change is lost.
   - Cons: views, forms and queries meet cells with several candidates and data that breaks its constraints. SQLite can't store a state that breaks a key, uniqueness or `NOT NULL`, so Mangrove would declare those constraints itself and check them, at a cost in performance. Every cell needs room for several candidates.
2. **Integrate the conflict, but show neither side,** as Darcs does.
   - Pros: integration never waits, and a resolution is a patch.
   - Cons: neither side's change is visible until someone resolves the conflict, so people see values as they were before both changes, with nothing in the data to say they're out of date. It covers ambiguity only: changes that commute but break a constraint together don't cancel out, so they still need holding back or resolving.
3. **Hold conflicting patches back, and let each copy resolve on its own.**
   - Pros: a copy's data is always valid and unambiguous.
   - Cons: every copy resolves the same conflict again, and copies with the same patches can end in different states.
4. **Resolve before integrating, with the resolution as a patch.**
   - Pros: a copy's data is always valid and unambiguous, so views and forms never show a broken state. SQLite enforces constraints as declared. The resolution is shared like any other patch, so copies that take it agree, and nobody resolves the same conflict twice.
   - Cons: conflicting patches, and those that depend on them, wait until someone resolves the conflict. Two people who resolve it separately make resolutions that conflict, which are resolved in turn. A copy that takes both conflicting patches has to take a resolution too. The patch layer still works out a conflicting merge, and the constraints it breaks, outside SQLite's tables, to show the person resolving it.
5. **Resolve automatically, by a rule built into Mangrove** rather than one a person chose, such as keeping the last write.
   - Ruled out by [leaving conflict resolution to people](decision-people-resolve-conflicts.md).

## Decision

Option 4. People never see a broken system, SQLite's constraints keep working as declared, and a resolution travels to other copies like any other patch, as a merge commit does. Option 2 also avoids a broken state, but it shows values that are out of date without saying so, and leaves broken constraints unhandled.

## Consequences

- A copy never holds a conflict: its data always meets its constraints, and each cell has one value. This keeps the expectation in [Build Mangrove's database on SQLite](decision-build-on-sqlite.md) that changes leaving an invalid state are held back.
- Mangrove works out a conflicting merge in its patch layer, to show both sides to the person resolving it, and writes only the resolved result, in one transaction.
- A resolution depends on every patch in its conflict. A copy can take one conflicting patch without the other, or both with a resolution.
- Patches waiting for a resolution are shown as such, and other patches are integrated as usual. A person's policy, or a resolution from someone they trust, can resolve a conflict for them: [#65](https://github.com/kybernetic-systems/mangrove/issues/65) and [#70](https://github.com/kybernetic-systems/mangrove/issues/70).
- Separate resolutions of one conflict conflict with each other, and are resolved like any other conflict.
