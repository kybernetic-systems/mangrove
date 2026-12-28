---
description: How we track work with GitHub Issues and a Kanban board, and why
---

# Work tracking

Pages about how we track work: how the flow works, and the decisions behind its tools, its method and its flow.

## Pages

### How we work

- [How work flows](explanation-kanban-flow.md) — How work flows from idea to resolution, and why the flow is shaped the way it is
- [Definition of Workflow](reference-definition-of-workflow.md) — How work flows on our board, from work items and statuses to WIP limits, policies and automations
- [The board in GitHub's API](reference-github-projects.md) — How our board is stored in GitHub, what the API can read and change, and how to read status history
- [Planning vocabulary](reference-planning-vocabulary.md) — What we mean by estimate, budget, measure, forecast and commitment

### The method

- [The Kanban Guide](publication-kanban-guide.md) — The Kanban Guide, edition 2025.5, and what we take from it
- [Follow the Kanban Guide](decision-kanban-guide.md) — Follow the Kanban Guide, with upstream Kanban's options and our own extensions
- [Record outcomes with GitHub's close reasons](decision-close-reasons.md) — Record outcomes with GitHub's close reasons, completed or not planned, not a Resolution field
- [Defer time tracking](decision-defer-time-tracking.md) — Don't track the time spent on work items yet; revisit when someone needs the data

### The tools

- [Track work with GitHub Issues and Projects](decision-github-issues-and-projects.md) — Track work with GitHub Issues and an organization project, rather than Jira, Linear or Plane
- [Use GitHub Projects only to visualize the flow](decision-visualize-the-flow.md) — GitHub Projects only visualizes the flow; it doesn't enforce our policies or measure the flow
- [Use the project's status, not GitHub's issue statuses](decision-project-status.md) — The project's Status field is the one source of truth for status, not GitHub's issue statuses
- [Track versions with GitHub milestones](decision-track-versions-with-milestones.md) — Track each version with a GitHub milestone, rather than a parent issue, an epic type or a label
- [Keep GitHub's default labels](decision-default-labels.md) — Keep GitHub's nine default labels, rather than deleting them and creating our own
- [Choose labels independently of other fields](decision-labels-independent-of-type.md) — Choose each issue's labels on their own merits, even when a label repeats the issue's type

### The flow

- [Review inside Planning and Development](decision-board-statuses.md) — Five statuses, with plans reviewed in Planning and pull requests reviewed in Development
- [Limit work in progress to protect the reviewer](decision-wip-limits.md) — One item in Development, and two shared by Planning and Ready for development
- [Measure planning, development and the whole workflow](decision-started-and-finished-points.md) — Planning, development and the whole workflow each have their own started and finished points
- [Choose among the highest-priority items when pulling](decision-choose-among-highest-priority.md) — Pull the highest priority first, and choose among its unblocked items, giving the reason
- [Assign everyone working on an issue](decision-issue-assignees.md) — An issue's assignees are everyone working on it, and who does what is discussed, not recorded

### Pull requests

- [The reviewer merges on approval](decision-reviewer-merges.md) — The reviewer merges each pull request on approval, so a stack is reviewed and merged bottom up
- [Approve again after every push](decision-approval-after-push.md) — Any push after an approval needs a new approval, including a restack of unchanged commits
