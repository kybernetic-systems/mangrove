---
description: Set up SSH keys to push and to sign, so every commit you make is signed and verified
aliases:
  - Commit signing
  - SSH signing
  - Signing key
---

# Sign your commits

Every commit that reaches `main` must be signed.[^sign] This guide sets up two SSH keys, one to push with and one to sign with, and turns on signing for every repository. You need a GitHub account, and git set up with your name and an email address on that account.

The examples use placeholders:

- `<email>` is the email address on your GitHub account that your commits use.
- `<signing public key>` is the key part of your `.pub` signing key.

## 1. Create two keys

Create a key to push with, unless you already have one, and a separate key to sign with:[^keys]

```bash
ssh-keygen -t ed25519 -C "<email>" -f ~/.ssh/id_ed25519
ssh-keygen -t ed25519 -C "<email> signing" -f ~/.ssh/id_ed25519_signing
```

Give each a passphrase. Then add the signing key to your SSH agent, so git can sign without asking for the passphrase every time:

```bash
ssh-add ~/.ssh/id_ed25519_signing
```

On macOS, add `--apple-use-keychain`, so the keychain remembers the passphrase.

## 2. Add them to GitHub

Open **Settings → SSH and GPG keys**. Add `~/.ssh/id_ed25519.pub` as an **authentication key**, and `~/.ssh/id_ed25519_signing.pub` as a **signing key**.

## 3. Turn on signing

```bash
git config --global gpg.format ssh
git config --global user.signingKey ~/.ssh/id_ed25519_signing.pub
git config --global commit.gpgSign true
git config --global tag.gpgSign true
```

Git now signs every commit and tag you make, in every repository, with the key in your SSH agent.[^git-config]

## 4. Let git verify signatures

Add a line for yourself to [`.github/allowed_signers`](../../.github/allowed_signers) in a pull request, with your email and your signing key:[^sign]

```text
<email> namespaces="git" ssh-ed25519 <signing public key>
```

In your clone of each repository with an `allowed_signers` file, point git at it:

```bash
git config gpg.ssh.allowedSignersFile .github/allowed_signers
```

## 5. Check it

Make a commit, then run:

```bash
git log --show-signature -1
```

Git reports a good signature once your `allowed_signers` line is in the branch. GitHub checks your pushed commits against the signing keys on your account, and shows them as **Verified**.[^verification]

[^sign]: [Sign every commit](decision-sign-every-commit.md)

[^git-config]: [git-config](https://git-scm.com/docs/git-config): `user.signingKey`, `commit.gpgSign` and `tag.gpgSign`, read 2026-12-08.

[^verification]: [About commit signature verification](https://docs.github.com/en/authentication/managing-commit-signature-verification/about-commit-signature-verification), read 2026-12-08.

[^keys]: [#34](https://github.com/kybernetic-systems/mangrove/issues/34): the keys are kept separate for security, a decision still to be recorded.
