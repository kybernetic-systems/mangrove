---
description: Choose each issue's labels on their own merits, even when a label repeats the issue's type
date: 2026-12-02
deciders:
  - Aadit Shah
---

# Choose labels independently of other fields

Each issue's labels are chosen on their own merits, independently of its type and other fields, even when that makes a label redundant.

## Context

We [keep GitHub's default labels](decision-default-labels.md), and some of them overlap with issue types, such as `bug` and the Bug type. While planning the `github-issue` skill ([#11](https://github.com/kybernetic-systems/mangrove/issues/11)), the question was whether a label that repeats the type should be left off. The plan to record this decision is in [#15](https://github.com/kybernetic-systems/mangrove/issues/15).

## Options

1. **Leave off a label that repeats another field.**
   - Pros: no redundancy.
   - Cons: whether an issue gets a label depends on its other fields, so filtering by label misses issues. Every rule for choosing labels needs exceptions.
2. **Choose labels independently, even when redundant.**
   - Pros: a label means the same on every issue, and filtering by it finds them all.
   - Cons: some issues say the same thing twice, such as the Bug type and the `bug` label.

## Decision

Option 2. Each property of an issue is chosen on its own, so a label is reliable even when it's redundant.

## Consequences

- A bug gets the `bug` label as well as the Bug type.
- The `github-issue` skill ([#11](https://github.com/kybernetic-systems/mangrove/issues/11)) chooses labels this way.
