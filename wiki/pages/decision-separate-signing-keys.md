---
description: Everyone, people and bots, has one SSH key to authenticate with and a separate one to sign with
date: 2026-11-22
deciders:
  - Aadit Shah
aliases:
  - Signing keys
  - Authentication keys
  - SSH keys
---

# Keep signing keys separate

Everyone, people and bot accounts alike, has two SSH keys: one to authenticate with GitHub, and a separate one to sign commits and tags.

## Context

On 22 November we decided to [sign every commit](decision-sign-every-commit.md) with an SSH key. That record considered SSH signing as one key uploaded to GitHub twice, for authentication and for signing. The same day, Aadit created a signing key of his own, separate from the authentication key he'd used since September, and the bot account's two keys were created that evening the same way. Aadit gave the reason on 8 December: security ([#34](https://github.com/kybernetic-systems/mangrove/issues/34)).

## Options

1. **One key for both.**
   - Pros: one key to create, protect and rotate.
   - Cons: whoever can push can also sign, and revoking the key for one purpose revokes it for both.
2. **A key for each.**
   - Pros: a key that's exposed or misused does one job, not two, and each can be rotated or revoked on its own.
   - Cons: two keys to create, upload and keep track of.

## Decision

Option 2, for security.

## Consequences

- Setting up signing creates a second key, and `allowed_signers` lists the signing key.
- [Sign your commits](howto-sign-your-commits.md) and [Set up a bot account](howto-set-up-a-bot-account.md) create both keys.
