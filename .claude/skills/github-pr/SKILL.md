---
name: github-pr
description: Open, update, review and merge pull requests in this repository, from draft to fast-forward merge, including review threads and stacked pull requests. Use it whenever you open a pull request, answer or give a review, rebase a pull request, or merge one.
argument-hint: "[what to do, such as open a pull request for #12, or review #34]"
---

Work on a pull request: $ARGUMENTS

Every pull request has an author and a reviewer, and you take one side:

- **The author** opened it. Follow "As the author".
- **The reviewer** is anyone but the author whose review is requested. Follow "As the reviewer".

The policies behind these steps are in the Definition of Workflow's [pull request policies](../../../wiki/pages/reference-definition-of-workflow.md#pull-requests). Commits, checking them, and folding review fixes into them are in the `git-commit` skill.

The commands use `<n>` for the pull request's number, `<N>` for its issue's number, and `<reviewer>` for the reviewer's GitHub login, agreed for the issue. `gh` fills in `{owner}` and `{repo}` itself.

## As the author

### 1. Branch

Every pull request belongs to an issue. Branch from `origin/main`:

```bash
git fetch origin
git switch -c <branch> origin/main
```

When the work depends on a pull request that hasn't merged yet, branch from that pull request's branch instead. That makes a stack: each pull request targets the branch of the one below it.

### 2. Commit

Commit with the `git-commit` skill. Each commit's message ends with `References #N`.

### 3. Open the pull request as a draft

```bash
git push -u origin <branch>
gh pr create --draft --base <base> --title "<title>" --body-file <file> --label <label>
```

- **The base** is `main`, or the branch below in a stack.
- **The title** has the form of a commit subject: one gitmoji, then the change in the imperative mood. It sums up the whole pull request.
- **The body** follows `.github/pull_request_template.md`. Its first line is `Resolve #N` on the pull request that finishes the issue, and `References #N` on any other. Then one paragraph on what changes and why, followed by the template's sections.
- **The labels** come from `gh label list`, chosen on their own merits. Create one with `gh label create` when none fits.

### 4. Ask for a review

Mark a pull request ready only when it's ready to merge, because the reviewer merges it as soon as they approve it. Until then, keep it a draft.

1. Check every commit, as the `git-commit` skill describes.
2. Wait for every check to pass: `gh pr checks <n> --watch`. Then read the list: a cancelled check doesn't make the command fail, so run any cancelled check again.
3. Mark it ready, and request the review:

   ```bash
   gh pr ready <n>
   gh pr edit <n> --add-reviewer <reviewer>
   ```

### 5. Answer the review

1. List the review threads:

   ```bash
   gh api graphql -F owner='{owner}' -F repo='{repo}' -F number=<n> -f query='
   query($owner: String!, $repo: String!, $number: Int!) {
     repository(owner: $owner, name: $repo) {
       pullRequest(number: $number) {
         reviewThreads(first: 100) {
           nodes { id isResolved path line
             comments(first: 50) { nodes { author { login } body } } }
         }
       }
     }
   }'
   ```

2. Fix each unresolved thread with a fixup commit, fold the fixups into their commits and check every commit, as the `git-commit` skill describes in "Revising commits during review".
3. Push with `git push --force-with-lease`.
4. Reply to each thread with what changed and the commit that now holds the fix. The reviewer resolves the thread.

   ```bash
   gh api graphql -f id=<thread id> -f body='<reply>' -f query='
   mutation($id: ID!, $body: String!) {
     addPullRequestReviewThreadReply(input: {pullRequestReviewThreadId: $id, body: $body}) {
       comment { url }
     }
   }'
   ```

   Answer a comment outside any thread with `gh pr comment <n> --body-file <file>`.

5. Request the review again: `gh pr edit <n> --add-reviewer <reviewer>`.

### 6. Rebase

Rebase when `main` moves on before the pull request merges. In a stack, rebase from its top branch, so every branch in it moves together:

```bash
git fetch origin
git switch <top branch>
git rebase --update-refs origin/main
git push --force-with-lease origin <each branch that moved>
```

Fold review fixes in a stack from its top branch too, with `git rebase --autosquash --update-refs origin/main`, so the branches above the fixed one move with it.

Any push after an approval needs a new approval, so request the review again on every pull request whose branch moved and that had been approved. The author always does the rebase: the ruleset requires the latest push to be approved by someone other than whoever pushed it.

## As the reviewer

### 1. Choose the pull request

List the pull requests that request your review:

```bash
gh pr list --search "review-requested:@me"
```

Review the ones someone else opened. In a stack, start with the pull request whose base is `main`, and review the next one only after merging it. When a pull request merges, GitHub moves the next one onto `main`, and that dismisses any approval it already had.

### 2. Read it

1. Read the issue and its plan: `gh issue view <N>`.
2. Read the description, then each commit on its own, since each is one logical change:

   ```bash
   gh pr view <n>
   git fetch origin pull/<n>/head
   git log -p --reverse origin/main..FETCH_HEAD
   ```

3. Confirm that every required check is listed as passed: `gh pr checks <n> --required`. A cancelled check doesn't make the command fail.
4. When it changes the wiki, run the `wiki-review` skill on the changed pages.

### 3. Submit the review

With comments on lines, send the review as JSON. `event` is `APPROVE`, `REQUEST_CHANGES` or `COMMENT`:

```bash
gh api repos/{owner}/{repo}/pulls/<n>/reviews --input - <<'EOF'
{
  "event": "REQUEST_CHANGES",
  "body": "<summary>",
  "comments": [
    { "path": "<file>", "line": <line>, "side": "RIGHT", "body": "<comment>" }
  ]
}
EOF
```

Without comments on lines, use `gh pr review <n> --approve`, `--request-changes` or `--comment`, with `--body-file <file>`.

### 4. Resolve threads

When the author replies with a fix, read the commit that holds it. When the fix addresses the comment, resolve the thread. Otherwise reply in the thread with what's still missing.

```bash
gh api graphql -f id=<thread id> -f query='
mutation($id: ID!) {
  resolveReviewThread(input: {threadId: $id}) { thread { isResolved } }
}'
```

### 5. Approve and merge

Merge as soon as you approve, by pushing the approved commit to `main`:

```bash
gh pr review <n> --approve
gh pr view <n> --json headRefOid --jq .headRefOid
git fetch origin pull/<n>/head
git push origin <headRefOid>:refs/heads/main
```

GitHub then marks the pull request merged, deletes its branch, closes the issue its `Resolve #N` names, and moves the next pull request in a stack onto `main`.

When GitHub refuses the push, its message gives the reason:

- **Checks still running:** wait with `gh pr checks <n> --required --watch`, then push again.
- **Unresolved threads:** resolve the ones whose fixes are in, and wait for the author on the rest.
- **The branch is behind `main`:** ask the author to rebase. Approve again after their push, then merge.

Then review the next pull request in the stack.
