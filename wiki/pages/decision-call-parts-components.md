---
description: The tables, views, forms, workflows and interfaces that make up a system are its components
date: 2026-12-25
deciders:
  - Aadit Shah
aliases:
  - Components
  - Subsystems
---

# Call the parts of a system components

The parts of a Mangrove system, such as its tables, views, forms, workflows and interfaces, are called components.

## Context

In Mangrove, people build systems. A system is self-contained, and it builds on other systems through their interfaces, so a system is made only of its own parts.

While Aadit and Claude worked out Mangrove's vocabulary, these parts were first called subsystems. Claude pointed out that the word suggests a system inside another system, which isn't how systems are put together. The vocabulary that was agreed is in [#67](https://github.com/kybernetic-systems/mangrove/issues/67).

## Options

1. **Subsystem.**
   - Pros: the word Aadit used first, and a common one in systems engineering.
   - Cons: it suggests a system within a system.
2. **Component.**
   - Pros: a familiar word for a part of a larger whole, which says nothing about the part being a system.
   - Cons: Mangrove's front end is written in React, whose building blocks are also called components.
3. **Part.**
   - Pros: the plainest word.
   - Cons: too general to work as a term, in conversation or in code.

## Decision

Option 2. Aadit chose "component" once "subsystem" turned out to suggest the wrong structure.

## Consequences

- The wiki calls the parts of a system components, as [Mangrove's vocabulary](reference-product-vocabulary.md) defines them.
- Code that models a system's components may need a more specific name than `Component`, to stay distinct from React's components.
