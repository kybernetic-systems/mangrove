---
description: Set up a GitHub bot account for your Claude, from creating it to checking that Claude acts as it
aliases:
  - Bot account setup
  - Machine account
  - Claude identity
---

# Set up a bot account

Give your Claude its own GitHub account, so its commits and pull requests are its own and you can review them.[^per-person] You'll create the account, give it keys, log `gh` in as it, and point Claude Code at it. You need an organization owner for step 2, and your own commits signed, as [Sign your commits](howto-sign-your-commits.md) sets up.

The examples use placeholders:

- `<username>` is your GitHub username, and `<your name>` is your name.
- `<bot email>` is an email address you control for the bot.
- `<home>` is your home folder, such as `/home/<username>` on Linux or `/Users/<username>` on macOS.
- `<signing public key>` is the key part of the bot's `.pub` signing key.

## 1. Create the account

Sign up for a new GitHub account named `<username>-claude`, with `<bot email>`, such as a `+claude` alias of your own address.[^per-person] Verify the email, and turn on two-factor authentication.

Use the account only for Claude. You're responsible for what it does, and GitHub's terms allow one free machine account per person, for automated tasks only.[^tos]

## 2. Add it to the team

Ask an [organization owner](reference-organization-access.md#owners) to add `<username>-claude` to the Software Engineering team, which has Write access to every repository.[^write] Then, signed in as the bot, accept the invitation to the organization.

## 3. Give it two SSH keys

Create one key to push with and one to sign with.[^keys] Claude can't type a passphrase or approve a prompt, so leave the passphrase empty when asked, and keep both keys as plain files rather than in a password manager. A password manager's SSH agent, such as 1Password's, can ask a person to approve each use of a key.[^1password]

Create the keys:

```bash
ssh-keygen -t ed25519 -C "<username>-claude" -f ~/.ssh/id_ed25519_claude
ssh-keygen -t ed25519 -C "<username>-claude signing" -f ~/.ssh/id_ed25519_claude_signing
```

Signed in as the bot, open **Settings → SSH and GPG keys**. Add `~/.ssh/id_ed25519_claude.pub` as an **authentication key**, and `~/.ssh/id_ed25519_claude_signing.pub` as a **signing key**.[^sign]

## 4. Let git verify its signatures

Add a line for the bot to [`.github/allowed_signers`](../../.github/allowed_signers) in a pull request, with the bot's email and its signing key:

```text
<bot email> namespaces="git" ssh-ed25519 <signing public key>
```

Then point your clone at the file, so `git log --show-signature` verifies everyone's commits:

```bash
git config gpg.ssh.allowedSignersFile .github/allowed_signers
```

## 5. Log gh in as the bot

Log in with a separate configuration folder, so your own `gh` stays logged in as you:[^env]

```bash
GH_CONFIG_DIR=~/.config/gh-claude gh auth login --web --git-protocol ssh --skip-ssh-key
```

Sign in as `<username>-claude` in the browser.

## 6. Point Claude Code at the bot

Add this to `~/.claude/settings.json`, merging it with what's there, with absolute paths:[^env][^trailer]

```json
{
	"env": {
		"GIT_AUTHOR_NAME": "<your name>'s Claude",
		"GIT_AUTHOR_EMAIL": "<bot email>",
		"GIT_COMMITTER_NAME": "<your name>'s Claude",
		"GIT_COMMITTER_EMAIL": "<bot email>",
		"GIT_SSH_COMMAND": "ssh -i <home>/.ssh/id_ed25519_claude -o IdentitiesOnly=yes",
		"GH_CONFIG_DIR": "<home>/.config/gh-claude",
		"GIT_CONFIG_COUNT": "4",
		"GIT_CONFIG_KEY_0": "user.signingKey",
		"GIT_CONFIG_VALUE_0": "<home>/.ssh/id_ed25519_claude_signing",
		"GIT_CONFIG_KEY_1": "gpg.format",
		"GIT_CONFIG_VALUE_1": "ssh",
		"GIT_CONFIG_KEY_2": "commit.gpgSign",
		"GIT_CONFIG_VALUE_2": "true",
		"GIT_CONFIG_KEY_3": "tag.gpgSign",
		"GIT_CONFIG_VALUE_3": "true"
	},
	"attribution": { "commit": "", "pr": "" }
}
```

- Set both the author and the committer. Otherwise every commit records you as its committer, and GitHub can't verify the bot's signature.[^env]
- Keep `IdentitiesOnly=yes`. Without it, your SSH agent can offer your own key first, and GitHub takes the push as yours.[^env]
- The empty `attribution` leaves out Claude Code's `Co-Authored-By` trailer and pull request footer.[^trailer]

Restart Claude Code, so it picks up the settings.

## 7. Check it

In a Claude Code session, ask Claude to run these:

```bash
git var GIT_AUTHOR_IDENT
$GIT_SSH_COMMAND -T git@github.com
gh api user --jq .login
```

`git var` shows `<your name>'s Claude`, and both `ssh` and `gh` name `<username>-claude`. Then ask Claude to make an empty commit on a scratch branch, and check its signature with `git log --show-signature -1`. Git verifies it only once your `allowed_signers` line from step 4 is in the branch, so make the scratch branch from that pull request's branch, or wait until it merges.

In your own terminal, the same `git var` and `gh` commands still show you.

[^per-person]: [Give each person a bot account](decision-bot-account-per-person.md)

[^tos]: [GitHub Terms of Service](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service), section B.3, read 2026-12-08.

[^write]: [Give the team the All-repository write role](decision-all-repository-write.md)

[^sign]: [Sign every commit](decision-sign-every-commit.md)

[^env]: [Set the bot's identity through the environment](decision-identity-from-environment.md)

[^keys]: [Keep signing keys separate](decision-separate-signing-keys.md)

[^1password]: [1Password SSH agent security](https://www.1password.dev/ssh/agent/security/), read 2026-12-09.

[^trailer]: [Leave out co-author trailers](decision-no-co-author-trailer.md)
