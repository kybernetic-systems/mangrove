---
name: git-commit
description: Commit changes in this repository as atomic commits with gitmoji messages, check every commit, and revise commits during review with fixups. Also stages commits for the user to make themselves. Use it whenever you commit, stage commits for someone else, or change the commits on a branch.
argument-hint: "[what to commit]"
---

Commit the changes on the current branch: $ARGUMENTS

## 1. Plan atomic commits

An atomic commit is one logical change. It passes the checks on its own, and it can be reverted on its own.

1. Read everything that will be committed: `git status`, `git diff` and `git diff --staged`.
2. Group the changes by intent, one group per commit. For example, separate:
   - a feature from an unrelated refactor
   - a bug fix from new behaviour
   - a dependency or configuration change from the code that uses it, when each makes sense alone
   - a typo fix from new content
3. Keep the tests and the documentation for a change in the same commit as the change. In test-driven development, a failing test can be its own commit, with 🧪: mark it as expected to fail with `it.fails`, so the checks still pass, and remove the mark in the commit that makes it pass.
4. Order the commits so each one builds on the ones before it.
5. Stage each commit by path, with `git add <paths>`.

### A file whose changes span several commits

When one file holds changes for more than one commit, stage the file's content as it should be at this commit:

```bash
blob=$(<command that prints the file as it should be> | git hash-object -w --stdin)
git update-index --cacheinfo 100644,"$blob",<path>
```

Use mode `100755` for an executable file. To check the staged tree before committing, check it out in a temporary worktree and run the checks there:

```bash
git worktree add --detach <scratch-dir> HEAD
cd <scratch-dir> && git read-tree "$(git -C <repo> write-tree)" && git checkout-index -a -f
```

Link the repository's `node_modules` into the worktree so the checks can run, and remove the worktree afterwards with `git worktree remove --force <scratch-dir>`.

## 2. Check every commit

Before each commit, run the checks that cover the change. They're listed in the Development section of the root `CLAUDE.md`.

Once the branch has its commits, check each one by replaying the branch with the checks:

```bash
git rebase --exec '<checks>' <base>
```

`<base>` is the branch the pull request targets: `origin/main`, or the branch below in a stack. The commits already sit on top of the base, so git keeps them as they are, with their hashes and signatures, and runs the checks at each one. Commit or stash your other changes first; untracked files can stay.

When a commit fails, git stops there. Fix the problem, amend that commit with `git commit --amend --no-edit`, and continue with `git rebase --continue`.

## 3. Write the message

```text
✨ Add a sample subject in the imperative mood

Say what changed in the imperative mood, wrapped at 72 columns.

Say why in the indicative mood: the problem, the reason, the
trade-off.

References #12
```

### The subject

- Start with one gitmoji as a Unicode character, such as ✨, and a space.
- Write the subject in the imperative mood, so it completes "If applied, this commit will…". For example, `✨ Add a sample subject`.
- Capitalise the first word after the emoji, and end the subject without a period.
- Keep the text after the emoji to 50 characters, and 72 at most.
- Write the subject alone, with the emoji as its only prefix.

### Choosing the gitmoji

Choose the gitmoji for the commit's main intent:

```bash
vpx gitmoji search <word>   # gitmojis matching a keyword, such as "test" or "config"
vpx gitmoji list            # every gitmoji, with its meaning
```

When two gitmojis fit equally well, the commit probably holds two changes. Consider splitting it.

### The body

- Separate the body from the subject with a blank line, and wrap it at 72 columns.
- Say what changed in the imperative mood, such as "Add a check for…".
- Say why in the indicative mood, such as "The lint reported…". Give the problem or the previous behaviour, and the reason for this approach.
- Leave the how to the diff.
- End the message with `References #N`, where `#N` is the issue the work belongs to. It links the issue without closing it.

## 4. Commit

Commit with the message on standard input, then check the result:

```bash
git commit -F - <<'EOF'
<the message>
EOF
git log -1 --format='%h %G? %s'
```

`G` in the second column means the commit is signed with a good signature.

## Staging commits for someone else

The user sometimes makes the commits themselves, so their own key signs them. Then, for each commit in the plan:

1. Stage the commit's changes.
2. Check the staged tree, as in "A file whose changes span several commits".
3. Give the user the commit message.
4. Wait for them to commit, then stage the next commit.

When the user amends an earlier commit, the index changes with it, so stage the current commit again. Compare `git write-tree` with the tree you checked to confirm that the staged content is what you intended.

## Revising commits during review

Rewriting the commits on a pull request's branch is normal here. A review fix belongs in the commit it fixes, so the history keeps one commit per logical change:

1. Stage the fix, and commit it with `git commit --fixup <commit>`, where `<commit>` is the commit it fixes.
2. Fold the fixups into their commits with `git rebase --autosquash <base>`.
3. Check every commit again, as in section 2.
