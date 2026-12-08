---
description: Go from a new machine to your first merged pull request, by adding your signing keys
aliases:
  - Get started
  - Onboarding
  - First pull request
---

# Make your first contribution

Set up your machine and your Claude, and make your first change: adding your signing keys to the repository. When your pull request merges, your commits and your Claude's verify on everyone's machine.

You need a computer running Linux or macOS, a GitHub account, and an organization owner to invite you.

The commands use placeholders:

- `<username>` is your GitHub username, and `<your name>` is your name.
- `<email>` is the email address on your GitHub account, and `<bot email>` is the one you'll give your bot.
- `<issue>` is the number of your onboarding issue, and `<reviewer>` is the GitHub username of the person who gave it to you.

## 1. Join the organization

Ask an [organization owner](reference-organization-access.md#owners) to invite your GitHub account to `kybernetic-systems` and add it to the Software Engineering team.[^write] Accept the invitation from the email GitHub sends you.

Ask them for your onboarding issue too. Every pull request belongs to an issue, and they'll review yours.[^issue] The issue moves across the board like any other: it's planned, waits for capacity, and is pulled into Development.[^flow] Steps 2 to 6 don't need it, so do them while it moves.

## 2. Install the tools

1. Install Tauri's system dependencies and Rust, following only the **System Dependencies** and **Rust** sections of Tauri's prerequisites for your system.[^tauri]
2. Install the GitHub CLI, following its [installation instructions](https://github.com/cli/cli#installation).[^gh]
3. Install Vite+ and Claude Code:[^vp][^claude]

   ```bash
   curl -fsSL https://vite.plus | bash
   curl -fsSL https://claude.ai/install.sh | bash
   ```

Open a new terminal, so it finds the new commands. Then tell git who you are, and log in to GitHub as yourself:

```bash
git config --global user.name "<your name>"
git config --global user.email "<email>"
gh auth login --web --git-protocol ssh --skip-ssh-key
```

## 3. Sign your commits

Follow steps 1 to 3 of [Sign your commits](howto-sign-your-commits.md). Leave steps 4 and 5 for now: adding your line to `allowed_signers` is your first change.

## 4. Set up your Claude

Follow steps 1, 2, 3, 5 and 6 of [Set up a bot account](howto-set-up-a-bot-account.md). Leave step 4: your bot's line goes in the same change as yours. You'll do step 7 at the end.

## 5. Get the code

```bash
git clone git@github.com:kybernetic-systems/mangrove.git
cd mangrove
vp install
vp hooks enable
(cd src-tauri && rustup toolchain install)
```

`vp hooks enable` turns on the gitmoji picker for `git commit` in this clone.[^hooks] `rustup toolchain install` installs the Rust version Mangrove pins.[^toolchain]

Run the app:

```bash
vpx tauri dev
```

A Mangrove window opens. Close it, then check that the checks pass:

```bash
vp check
vp test
```

## 6. Make your change

Make a branch:

```bash
git switch -c <username>-signing-keys origin/main
```

Open `.github/allowed_signers`, and add two lines at the end, one for you and one for your bot:

```text
<email> namespaces="git" ssh-ed25519 <your signing public key>
<bot email> namespaces="git" ssh-ed25519 <your bot's signing public key>
```

Each key is the middle part of its `.pub` file: `~/.ssh/id_ed25519_signing.pub` for you, and `~/.ssh/id_ed25519_claude_signing.pub` for your bot. Then point git at the file, and commit:

```bash
git config gpg.ssh.allowedSignersFile .github/allowed_signers
git add .github/allowed_signers
git commit
```

The picker asks three things:[^messages]

1. **The gitmoji:** choose 🔧, for a configuration file.
2. **The title:** `Add <your name>'s signing keys`.
3. **The message:** `Let git and GitHub verify my commits and my bot's.`

Then git opens your editor. Add a blank line and `References #<issue>` at the end, save, and close it.[^keywords]

Check your signature:

```bash
git log --show-signature -1
```

Git reports a good signature from `<email>`.

## 7. Open a pull request

Open it once your onboarding issue is in Development. Opening a pull request that resolves an issue moves the issue to Development, whatever the limit, so opening it earlier jumps the queue.[^automations]

```bash
git push -u origin <username>-signing-keys
gh pr create --draft --title "🔧 Add <your name>'s signing keys" \
  --body "Resolve #<issue>

Adds my signing key and my bot's to allowed_signers, so git and GitHub can verify our commits."
```

Wait for the checks to pass:[^merge]

```bash
gh pr checks --watch
```

Read the list when it finishes: a cancelled check doesn't make the command fail. Run any cancelled check again from its page on GitHub.[^merge]

Then mark it ready, and ask for a review:

```bash
gh pr ready
gh pr edit --add-reviewer <reviewer>
```

Your reviewer reads your change, approves it, and merges it.[^roles] GitHub closes your onboarding issue, and the board moves it to Resolved.[^keywords][^automations]

## 8. Check it all works

Bring your clone up to date:

```bash
git switch main
git pull
```

Do step 5 of [Sign your commits](howto-sign-your-commits.md), then step 7 of [Set up a bot account](howto-set-up-a-bot-account.md). Your commits and your Claude's both verify.

## See also

- [How changes reach main](explanation-git-workflow.md)
- [How work flows](explanation-kanban-flow.md)

[^flow]: [Definition of Workflow: Policies](reference-definition-of-workflow.md#policies)

[^write]: [Give the team the All-repository write role](decision-all-repository-write.md)

[^issue]: [Definition of Workflow: Pull requests](reference-definition-of-workflow.md#pull-requests)

[^tauri]: [Prerequisites](https://v2.tauri.app/start/prerequisites/), Tauri, read 2026-12-08.

[^gh]: [GitHub CLI](https://cli.github.com/), read 2026-12-08.

[^vp]: [Getting Started](https://viteplus.dev/guide/), Vite+, read 2026-12-08.

[^claude]: [Advanced setup](https://code.claude.com/docs/en/setup), Claude Code, read 2026-12-08.

[^hooks]: [Make git hooks opt-in](decision-opt-in-git-hooks.md)

[^toolchain]: [`src-tauri/rust-toolchain.toml`](../../src-tauri/rust-toolchain.toml)

[^messages]: [Write a gitmoji, a subject and a body](decision-commit-messages.md)

[^keywords]: [Link issues with References and Resolve](decision-issue-keywords.md)

[^merge]: [Merge a pull request](howto-merge-a-pull-request.md)

[^roles]: [The reviewer merges on approval](decision-reviewer-merges.md)

[^automations]: [Definition of Workflow: Automations](reference-definition-of-workflow.md#automations)
