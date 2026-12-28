---
name: github-project
description: Work the Mangrove project board: read it, pull the next item within the WIP limits, move items, set priority and dates, finish, abort or reopen items, read their status history, and create, read and close milestones. Use it whenever you look at the board, change an item on it, or work with a milestone.
argument-hint: "[what to do, such as read the board, pull the next item, or abort #12]"
---

Work on the project board: $ARGUMENTS

The board is the organization project **Mangrove**, number 3, in `kybernetic-systems`. It visualizes the flow, and you follow the flow's policies, which are in the [Definition of Workflow](../../../wiki/pages/reference-definition-of-workflow.md). Each step below links to the section that holds its policy.

The commands use `<N>` for an issue's number. `gh` fills in `{owner}` and `{repo}` itself.

## 1. Look up the board

Look up the IDs by name once per session, and use them in the mutations below:

```bash
gh api graphql -F org=kybernetic-systems -F number=3 -f query='
query($org: String!, $number: Int!) {
  organization(login: $org) {
    projectV2(number: $number) {
      id
      field(name: "Status") { ... on ProjectV2SingleSelectField { id options { id name } } }
    }
    issueFields(first: 20) { nodes {
      ... on IssueFieldSingleSelect { id name options { id name } }
      ... on IssueFieldDate { id name } } }
  }
}'
```

This gives the project's ID, the Status field's ID and an option ID for each status, and the IDs of the organization's issue fields: Priority, with an option ID for each priority, Start date and Due date.

## 2. Read the board

```bash
gh api graphql -F org=kybernetic-systems -F number=3 -f query='
query($org: String!, $number: Int!) {
  organization(login: $org) {
    projectV2(number: $number) {
      items(first: 100, query: "is:open is:issue") { nodes {
        id
        status: fieldValueByName(name: "Status") { ... on ProjectV2ItemFieldSingleSelectValue { name } }
        content { ... on Issue {
          number title state
          assignees(first: 10) { nodes { login } }
          issueFieldValues(first: 10) { nodes {
            ... on IssueFieldSingleSelectValue { field { ... on IssueFieldSingleSelect { name } } name }
            ... on IssueFieldDateValue { field { ... on IssueFieldDate { name } } value } } }
          blockedBy(first: 10) { nodes { number state } }
          milestone { title }
        } }
      } }
    }
  }
}' --jq '.data.organization.projectV2.items.nodes[] | "#\(.content.number) [\(.status.name)] \([.content.issueFieldValues.nodes[] | {(.field.name): (.name // .value)}] | add) assignees=\([.content.assignees.nodes[].login] | join(",")) blockedBy=\([.content.blockedBy.nodes[] | select(.state == "OPEN") | .number] | join(",")) milestone=\(.content.milestone.title // "") item=\(.id)"'
```

The query reads only open issues. They come back in the project's position order. The Kanban view sorts each column by priority, so to see a column as the board shows it, sort its items by priority and keep the position order among equal priorities. An item's open blockers are the `blockedBy` issues that are still open. Count the items in each status against the [WIP limits](../../../wiki/pages/reference-definition-of-workflow.md#controlling-work-in-progress).

## 3. Pull the next item

Follow the [pulling policies](../../../wiki/pages/reference-definition-of-workflow.md#pulling):

1. Read the board.
2. Find a status with capacity: Development pulls from Ready for development, and Planning pulls from Backlog.
3. Find the highest priority that has items with no open blockers, and choose among those items the one that should come next. Weigh what the work needs next, such as an item others build on or one in the current version's milestone, as in step 8; what people have said they want, in the conversation or the issues; and the board's order, where the user may have arranged items to show a preference.
4. When the item is assigned to you, move it, as in step 4. Otherwise, ask the user who works on it.
5. Tell the user which item you chose and why.

When no status has capacity, or no item can be pulled, stop and ask the user what to do next.

## 4. Move an item

```bash
gh api graphql -f project=<project id> -f item=<item id> -f field=<Status field id> -f option=<status option id> -f query='
mutation($project: ID!, $item: ID!, $field: ID!, $option: String!) {
  updateProjectV2ItemFieldValue(input: {projectId: $project, itemId: $item, fieldId: $field, value: {singleSelectOptionId: $option}}) {
    projectV2Item { id }
  }
}'
```

- An item's ID is the `item=` in the board's output.
- Moving an item from Planning to Ready for development approves its plan, so the [plan's reviewer](../../../wiki/pages/reference-definition-of-workflow.md#planning) makes that move. When you wrote the plan, ask the reviewer for a review and leave the card in Planning.
- To resolve an item, close its issue, as in step 6, and the board moves it to Resolved with the right close reason.
- The board's [automations](../../../wiki/pages/reference-definition-of-workflow.md#automations) make some moves themselves. Opening a pull request that links an issue moves the issue to Development, whatever its status and the WIP limit. Read the board after opening a pull request or closing an issue, and when an item landed somewhere the flow doesn't allow, tell the user.

To change an item's position within its column:

```bash
gh api graphql -f project=<project id> -f item=<item id> -f after=<item id above it> -f query='
mutation($project: ID!, $item: ID!, $after: ID) {
  updateProjectV2ItemPosition(input: {projectId: $project, itemId: $item, afterId: $after}) { items(first: 1) { nodes { id } } }
}'
```

Leave out `after` to move the item to the top.

## 5. Set priority and dates

Priority, Start date and Due date are organization issue fields, set on the issue rather than on the board item. See [Fields](../../../wiki/pages/reference-definition-of-workflow.md#fields) for what each one means.

```bash
issue=$(gh issue view <N> --json id --jq .id)
gh api graphql -f issue="$issue" -f field=<field id> -f option=<priority option id> -f query='
mutation($issue: ID!, $field: ID!, $option: ID!) {
  setIssueFieldValue(input: {issueId: $issue, issueFields: [{fieldId: $field, singleSelectOptionId: $option}]}) { issue { number } }
}'
```

For a date, send `dateValue: "<YYYY-MM-DD>"` in place of `singleSelectOptionId`. To clear a field, send `delete: true`.

## 6. Finish, abort or reopen

Follow the [policies on finishing, aborting and reopening](../../../wiki/pages/reference-definition-of-workflow.md#finishing-aborting-and-reopening):

- **Finish:** the last pull request's `Resolve #N` closes the issue as completed when it merges. When an issue is finished with no pull request to close it, ask the user before closing it with `gh issue close <N> --reason completed`.
- **Abort:** comment with the reason, then close the issue as not planned:

  ```bash
  gh issue comment <N> --body-file <file>
  gh issue close <N> --reason "not planned"
  ```

  When it has a milestone, remove it with `gh issue edit <N> --remove-milestone`, because a milestone's progress counts every closed issue.

- **Reopen** an issue closed as not planned with `gh issue reopen <N>`, then move it to Backlog. An issue closed as completed stays closed, and its follow-up work gets a new issue.

## 7. Read the status history

Each move is a `ProjectV2ItemStatusChangedEvent` in the issue's timeline, with its time, its actor, and the statuses before and after:

```bash
gh api graphql -F owner='{owner}' -F repo='{repo}' -F number=<N> -f query='
query($owner: String!, $repo: String!, $number: Int!) {
  repository(owner: $owner, name: $repo) {
    issue(number: $number) {
      timelineItems(first: 100, itemTypes: [PROJECT_V2_ITEM_STATUS_CHANGED_EVENT]) {
        nodes { ... on ProjectV2ItemStatusChangedEvent { createdAt actor { login } previousStatus status project { number } } }
      }
    }
  }
}' --jq '.data.repository.issue.timelineItems.nodes[] | select(.project.number == 3) | "\(.createdAt) \(.actor.login): \(.previousStatus) -> \(.status)"'
```

The times are in UTC. The board's automations made the moves whose actor is `github-project-automation`. The events' `wasAutomated` field is false even for those. The filter keeps only this board's moves, since an issue can be on several projects. For every item's history, run this for each issue on the board.

## 8. Work with milestones

Each version is a milestone, as [Milestones](../../../wiki/pages/reference-definition-of-workflow.md#milestones) describes. `gh` fills in `{owner}` and `{repo}`.

- **List** the milestones, with their numbers, states, due dates and progress:

  ```bash
  gh api 'repos/{owner}/{repo}/milestones?state=all' \
    --jq '.[] | "\(.number) \(.title) [\(.state)] due=\(.due_on // "") open=\(.open_issues) closed=\(.closed_issues)"'
  ```

  The current version is the open milestone with the lowest version number.

- **Read a milestone's issues:** `gh issue list --milestone <title> --state all`.
- **Create** one, with its description, after agreeing on both with the user:

  ```bash
  gh api 'repos/{owner}/{repo}/milestones' -f title=<version> -f description=<what the version is for>
  ```

  Add `-f due_on=<YYYY-MM-DD>T00:00:00Z` for a due date, then list the milestones to check the day GitHub shows.

- **Change** its description or due date: `gh api -X PATCH 'repos/{owner}/{repo}/milestones/<number>' -f description=<text>`, or `-f due_on=<YYYY-MM-DD>T00:00:00Z`.
- **Close** it when the version is released, as [#55](https://github.com/kybernetic-systems/mangrove/issues/55) researches, after moving any open issue to the next milestone with `gh issue edit <N> --milestone <title>`, or out of it with `--remove-milestone`: `gh api -X PATCH 'repos/{owner}/{repo}/milestones/<number>' -f state=closed`.
