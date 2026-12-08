---
description: Commits and pull requests from a bot account carry no co-author trailer or generated-with footer
date: 2026-11-22
deciders:
  - Aadit Shah
aliases:
  - Co-Authored-By
  - Attribution
---

# Leave out co-author trailers

Commits and pull requests from a bot account carry no `Co-Authored-By` trailer and no "Generated with" footer, because the bot account is already their author.

## Context

Claude Code adds a `Co-Authored-By: Claude` trailer to the commits it makes, and a footer to the pull requests it opens, unless its `attribution` setting says otherwise. Claude commits through a bot account of its own ([#13](https://github.com/kybernetic-systems/mangrove/issues/13)).

## Options

1. **Keep the trailer and the footer.**
   - Pros: every commit Claude helped with says so, whichever account made it.
   - Cons: on a bot's commit, it repeats what the author already says.
2. **Leave them out.**
   - Pros: the author says who wrote the commit, in one place.
   - Cons: when a person commits Claude's work from their own account, nothing marks it. That's the person's choice.

## Decision

Option 2. A commit from a bot account is assumed to be written by the bot.

## Consequences

- Claude Code's `attribution` setting is empty for commits and pull requests, in each person's user settings. Setting it is part of setting up a bot account ([#13](https://github.com/kybernetic-systems/mangrove/issues/13)).
