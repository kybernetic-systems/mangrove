---
description: SQL is Mangrove's main language, and a language of our own would be a business decision
date: 2026-12-25
deciders:
  - Aadit Shah
aliases:
  - Query language
---

# Use SQL as Mangrove's main language

SQL is the main language for defining, changing and querying data in Mangrove. A language of Mangrove's own, inspired by SQL, would be made only as a business decision, after weighing its pros and cons.

## Context

At heart, Mangrove is a version-controlled relational database. People who know Excel build simple systems with Mangrove's interface, and complex systems are built by programmers, or by AI through an MCP server. All of them need a language underneath, to define tables, change data and query it. Claude asked whether that language is SQL, or something of Mangrove's own that fits patches better. The answer is recorded in [#67](https://github.com/kybernetic-systems/mangrove/issues/67).

## Options

1. **SQL.**
   - Pros: the standard language of relational databases, which programmers and AI models already know. SQLite and Dolt, two of the databases compared in [#62](https://github.com/kybernetic-systems/mangrove/issues/62), speak it.
   - Cons: it wasn't designed for patches or version control, so some of Mangrove's ideas may fit it awkwardly.
2. **A new language inspired by SQL.**
   - Pros: it could be designed around patches, history and conflicts.
   - Cons: everyone would have to learn it, and we'd have to design, build and maintain it.

## Decision

Option 1, for now. Aadit doesn't rule out option 2 if the need arises, but making a new language is a business decision, to be made by weighing its pros and cons.

## Consequences

- The comparison of databases in [#62](https://github.com/kybernetic-systems/mangrove/issues/62) checks how much of SQL each option supports.
- If the business case for a language of Mangrove's own is made, a new record decides on it and supersedes this one.
- [How Mangrove keeps history](explanation-history-and-conflicts.md) explains how statements that change the database become patches.
