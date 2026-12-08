---
description: Everyone signs every commit with an SSH key, and the main ruleset rejects unsigned commits
date: 2026-11-22
deciders:
  - Aadit Shah
aliases:
  - Commit signing
  - Signed commits
  - SSH signing
---

# Sign every commit

Everyone signs every commit with an SSH signing key, people and their bot accounts alike, and the `main` ruleset rejects unsigned commits.

## Context

Claude commits through a bot account of its own, so a person can review its work and tell it apart from their own ([#13](https://github.com/kybernetic-systems/mangrove/issues/13)). The repository is public. A commit's author is whatever the committer's git configuration says, so without a signature, any commit could claim to come from either account.

Aadit already pushed with an SSH key.

## Options

1. **Sign nothing.**
   - Pros: no keys to set up.
   - Cons: no commit's author can be trusted, which defeats a separate bot account.
2. **Sign only the bot's commits.**
   - Pros: Claude's commits are verified.
   - Cons: a person's commits can still be forged, so which work is a person's stays unverified.
3. **Everyone signs, with GPG keys.**
   - Pros: the oldest kind of signature GitHub verifies.
   - Cons: a second kind of key to manage, next to the SSH keys we push with.
4. **Everyone signs, with SSH keys.**
   - Pros: the same kind of key we push with, and both git and GitHub verify it.
   - Cons: each key is uploaded to GitHub twice, once for authentication and once for signing.

## Decision

Option 4. Git signs every commit and tag, and the `main` ruleset requires signed commits, so an unsigned commit can't reach `main`.

## Consequences

- The repository lists each signer's email and public key in [`.github/allowed_signers`](../../.github/allowed_signers), added in [#2](https://github.com/kybernetic-systems/mangrove/pull/2), so git can verify signatures locally. A new person adds their keys to it.
- Commits have to reach `main` with their signatures, which rules out GitHub's own rebase merges. [Merge by fast-forward](decision-fast-forward-merges.md) records how we merge instead.
- When Aadit wants a commit signed with their own key, Claude stages it and Aadit commits it.
- Setting up a signing key is part of setting up a bot account ([#13](https://github.com/kybernetic-systems/mangrove/issues/13)).
