---
description: Keep GitHub's nine default labels, rather than deleting them and creating our own
date: 2026-11-24
deciders:
  - Aadit Shah
aliases:
  - Labels
---

# Keep GitHub's default labels

The repository keeps GitHub's nine default labels, and new labels are added when a need arises.

## Context

The repository had GitHub's default labels: `bug`, `documentation`, `duplicate`, `enhancement`, `good first issue`, `help wanted`, `invalid`, `question` and `wontfix`. No issue used them yet. Several overlap with things the project already models: issue types cover `bug` and `enhancement`, and [close reasons](decision-close-reasons.md) cover `duplicate` and `wontfix`.

What mattered is that people outside the organization read our issues too. The default labels are the names they recognise, and GitHub uses `good first issue` and `help wanted` to point new contributors to issues.

The plan to record this decision is in [#15](https://github.com/kybernetic-systems/mangrove/issues/15).

## Options

1. **Delete all nine, and create labels when a real need appears.**
   - Pros: no label repeats an issue type or a close reason.
   - Cons: outsiders lose the names they know, and `good first issue` and `help wanted` would have to be recreated with exactly those names.
2. **Keep the defaults.**
   - Pros: outsiders recognise them, and they cost nothing.
   - Cons: some repeat what issue types and close reasons already say.

## Decision

Option 2. Labels are for everyone who reads the issues, including people outside the organization, and the defaults are the labels they know.

## Consequences

- Some labels repeat an issue's type or close reason. [Choose labels independently](decision-labels-independent-of-type.md) records how we choose them.
- New labels, such as labels for areas of the code, are added when they're needed.
