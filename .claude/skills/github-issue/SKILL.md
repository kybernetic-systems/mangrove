---
name: github-issue
description: Create a well-formed issue in this repository, with its type, template sections, labels, assignees, priority, relationships and milestone, and check that it landed in Backlog. Use it whenever you create an issue.
argument-hint: "[what the issue is about, such as a bug in the wiki lint, or a task to record a decision]"
---

Create an issue: $ARGUMENTS

An issue is a work item on the Mangrove board. What makes one well-formed is in the Definition of Workflow's [work items](../../../wiki/pages/reference-definition-of-workflow.md#work-items), [labels](../../../wiki/pages/reference-definition-of-workflow.md#labels), [assignees](../../../wiki/pages/reference-definition-of-workflow.md#assignees), [milestones](../../../wiki/pages/reference-definition-of-workflow.md#milestones) and [fields](../../../wiki/pages/reference-definition-of-workflow.md#fields) sections.

## 1. Agree on it with the user

Agree with the user that the issue should exist, and on:

- **The type:** Task, Story or Bug, as each template's `about` line in `.github/ISSUE_TEMPLATE/` describes.
- **The assignees:** everyone who'll work on it.
- **The priority:** Urgent, High, Medium or Low.
- **Its relationships:** a parent issue, the issues that block it, and the issues it blocks.
- **The milestone:** the version that can't be released without it, if any, as [Milestones](../../../wiki/pages/reference-definition-of-workflow.md#milestones) describes. List them with `gh api 'repos/{owner}/{repo}/milestones' --jq '.[].title'`.

## 2. Write it

- **The title:** for a Task or a Story, the work in the imperative mood, such as "Add a sample report". For a Bug, what goes wrong, such as "The sample report shows the wrong total".
- **The body:** the `##` sections of the type's template in `.github/ISSUE_TEMPLATE/`, in order, each one filled in, with the template's comments replaced by content. Scope is a list, and acceptance criteria are a checklist of things that can be checked when the last pull request opens.
- **The labels:** read `gh label list`, and choose every label that fits on its own merits, even when it repeats the type. When none fits, create one with `gh label create <name> --description <description>`.

Write the body to a file.

## 3. Create it

```bash
gh issue create --title "<title>" --body-file <file> --type <type> --label <label> --assignee <login> \
  --parent <number> --blocked-by <numbers> --blocking <numbers> --milestone <title>
```

Give `--label` and `--assignee` once for each value, and only the relationship and milestone flags that apply.

## 4. Set the priority

Priority is an organization issue field, which `gh issue create` can't set. Set it with the `github-project` skill's "Set priority and dates" step.

## 5. Check it

```bash
gh issue view <N> --json issueType,labels,assignees,parent,blockedBy,milestone,projectItems \
  --jq '{type: .issueType.name, labels: [.labels[].name], assignees: [.assignees[].login], parent: .parent.number, blockedBy: [.blockedBy.nodes[].number], milestone: .milestone.title, projects: [.projectItems[].title]}'
```

The board's automation adds every new issue to Backlog. Confirm with the `github-project` skill's "Read the board" step that the issue is there with its priority. When it's missing, add it with `gh project item-add 3 --owner kybernetic-systems --url <issue url>`, then move it to Backlog.

Then give the user the issue's link.
