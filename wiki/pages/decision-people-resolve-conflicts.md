---
description: When changes are ambiguous or leave an invalid state, people resolve it, by hand or by policy
date: 2026-12-25
deciders:
  - Aadit Shah
aliases:
  - Conflict resolution
  - CRDT
---

# Leave conflict resolution to people

When two sets of changes conflict, a person decides how to resolve the conflict, either by hand or through policies they've defined. Mangrove brings every conflict to a person or to one of their policies.

## Context

Each copy of Mangrove's data can include a different set of patches, so copies have to be integrated. Two sets of changes are free of conflict only when there's no ambiguity, because they commute, and the result passes every validation.

The traditional solution is a conflict-free replicated data type (CRDT). Aadit dislikes the name, because it hides ambiguity: when there's a conflict, there may be more than one way to resolve it, and a CRDT that picks one automatically may pick a resolution the person didn't intend. The discussion is recorded in [#67](https://github.com/kybernetic-systems/mangrove/issues/67).

## Options

1. **Resolve conflicts automatically,** as many CRDTs do.
   - Pros: copies converge without anyone's attention.
   - Cons: it hides the ambiguity, and the resolution it picks may not be the one the person intended. An invalid state can't be repaired in the way the person would have chosen.
2. **Leave the resolution to people,** by hand or through policies they define.
   - Pros: the result is the one the person intended. Policies can still handle common cases automatically.
   - Cons: it needs people's attention, and a clear way to show a conflict to people who aren't programmers.

## Decision

Option 2. Conflict resolution is always the person's decision, whether they make it each time or write it down once as a policy.

## Consequences

- Mangrove has to detect both kinds of conflict, ambiguity and invalid states, and show them to people. [#61](https://github.com/kybernetic-systems/mangrove/issues/61) researches how.
- Policies for integrating other people's patches, and their defaults, are researched in [#65](https://github.com/kybernetic-systems/mangrove/issues/65).
- A database that resolves conflicts automatically would have to leave them to people instead before Mangrove could build on it. [#62](https://github.com/kybernetic-systems/mangrove/issues/62) compares the options with this in mind.
