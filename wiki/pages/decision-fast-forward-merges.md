---
description: Merge each pull request by fast-forwarding main to it with a push, keeping history linear and signed
date: 2026-11-22
deciders:
  - Aadit Shah
aliases:
  - Fast-forward
  - Linear history
  - Rebasing
  - Merging
---

# Merge by fast-forward

Every pull request is rebased onto `main` by its author, and merged by fast-forwarding `main` to it with a push, so history is linear and `main` holds the very commits we signed.

## Context

On 22 November Aadit first chose merge commits, with each pull request rebased onto `main` before merging. Later that day, Aadit weighed them against no merge commits:

- Merge commits show in the graph which commits came from which branch, and record who merged a branch, when and why.
- Without them, stacked pull requests are easier to merge, merging is a fast-forward, stacks needn't be rebased over and over, and history is truly linear.

We [sign every commit](decision-sign-every-commit.md), and the `main` ruleset requires signatures. GitHub has no fast-forward merge method: it offers merge commits, squash merges and rebase merges.

## Options

1. **Merge commits.**
   - Pros: the graph groups each branch's commits, and records who merged it.
   - Cons: history isn't linear, and a stack has to be rebased again as each lower pull request lands.
2. **Squash merges.**
   - Pros: one commit per pull request.
   - Cons: a pull request's commits, and their authors, collapse into one commit.
3. **GitHub's rebase merges.**
   - Pros: linear history from a button.
   - Cons: GitHub recreates the commits and can't sign them as us. With signatures required, it refuses: "Base branch requires signed commits. Rebase merges cannot be automatically signed by GitHub", as [#3](https://github.com/kybernetic-systems/mangrove/pull/3) showed.
4. **Fast-forward by pushing.**
   - Pros: `main` gets exactly the commits we signed, with the same hashes. History is linear, and stacks land one pull request at a time.
   - Cons: there's no button. History doesn't record who merged, though the pull request does.

## Decision

Option 4, the same day, replacing merge commits. Early the next morning, Aadit tried it on [#1](https://github.com/kybernetic-systems/mangrove/pull/1), fast-forwarding `main` locally and pushing it, and GitHub marked the pull request merged and deleted its branch. Nobody was on the ruleset's bypass list.

## Consequences

- The author keeps a pull request up to date by rebasing it onto `main` themselves, and signs the rebased commits.
- The `main` ruleset requires linear history.
- GitHub keeps at least one merge method enabled, so rebase merges stay on, and the button fails on every pull request.
- A stack whose pull requests target each other is merged one level at a time. After each push, GitHub moves the next pull request onto `main`.
- We expected stacks to need no new approval after the bottom pull request lands. Moving a pull request onto `main` dismisses its approval, which [the reviewer merges on approval](decision-reviewer-merges.md) works around. That record also says who merges.
