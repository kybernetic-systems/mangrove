---
description: The wiki uses the four Diátaxis types for documentation, and decision records for choices
date: 2026-11-25
deciders:
  - Aadit Shah
aliases:
  - Diataxis page types
  - Decision records
---

# Use Diátaxis page types and decision records

The wiki's documentation uses the four Diátaxis types (tutorials, how-to guides, reference and explanation), and the project's decisions get records that explanations cite.

## Context

The wiki started with a single page type, the index, and a rule to add types with their first page. Several pages were waiting on types. Between them, the pages on the bot accounts ([#13](https://github.com/kybernetic-systems/mangrove/issues/13)), the git workflow ([#14](https://github.com/kybernetic-systems/mangrove/issues/14)) and issue tracking ([#15](https://github.com/kybernetic-systems/mangrove/issues/15)) need decisions, explanations, how-to guides and references, and the onboarding guide ([#16](https://github.com/kybernetic-systems/mangrove/issues/16)) is a tutorial.

Two things mattered. Readers come with different needs: to learn, to get something done, to look something up, or to understand. And an explanation of why things are the way they are needs something durable to cite. Pull requests and commits record changes, not the choices behind them.

The line between a decision and an explanation can blur. "Why GitHub Issues over Jira" could be either. The plan for this decision is in [#12](https://github.com/kybernetic-systems/mangrove/issues/12).

## Options

1. **[Diátaxis](explanation-diataxis.md) types, plus decision records.**
   - Pros: a tried framework with a clear test for choosing a type. Decisions are immutable records with their options and reasons, and explanations stay current by citing them.
   - Cons: five types to learn before writing a page, and a rule needed for where a decision ends and an explanation begins.
2. **Explanations only, citing pull requests and commits for the reasons.**
   - Pros: one type, and nothing to keep in step.
   - Cons: the reasons scatter across pull requests and commits, which record what changed rather than the options weighed. An explanation edited later loses the reasons it once gave.
3. **Add each type with its first page, as the conventions said.**
   - Pros: no type exists before it's used.
   - Cons: every page in #13, #14 and #15 would argue its type afresh, and the types would grow without a common framework.

## Decision

Option 1. Diátaxis defines the documentation types, and decisions are records. A decision records one choice at a point in time and never changes; an explanation describes how things are now and cites the decisions behind them. So "Why GitHub Issues over Jira" is a decision, and "How we track work" is an explanation that cites it.

A record has no status field: it's merged once the decision is made, and `superseded_by` marks it as replaced. Its front matter records the `date` and the `deciders`, which git can't supply.

Defining the types before their pages doesn't create what Diátaxis warns against, [empty sections waiting for content](explanation-diataxis.md#applying-diátaxis): types are only vocabulary, and indexes group pages by topic rather than by type.

## Consequences

- The conventions define five new types up front, and types can now be added before their first page when a real need arises.
- The lint requires a `date` and `deciders` on every record.
- The `wiki-update`, `wiki-review` and `wiki-query` skills choose, check and read pages by type.
- A page that needs two types becomes two linked pages.
- Indexes group pages by how they relate, since the file name already gives the type.
- #13, #14, #15 and #16 can now write their pages. #15 also cites the Kanban Guide, so it adds a source type of its own.
