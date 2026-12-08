---
description: Who owns the kybernetic-systems organization, the team's access, and each repository's ruleset
aliases:
  - Organization access
  - Owners
  - Software Engineering team
  - Repository rulesets
---

# Organization access

The `kybernetic-systems` organization on GitHub has one owner, one team, and a ruleset protecting the default branch of each repository. The team, people and bots alike, has Write access to every repository through its organization role.

Each section gives the commands that show its facts, so the page can be checked against GitHub. They work for any member of the organization, except where noted.

## Owners

| Owner        |
| ------------ |
| `aaditmshah` |

The organization has one owner.[^owners]

```bash
gh api 'orgs/kybernetic-systems/members?role=admin' --jq '.[].login'
```

## Teams

| Team                 | Slug                   | Members                           | Organization role    |
| -------------------- | ---------------------- | --------------------------------- | -------------------- |
| Software Engineering | `software-engineering` | `aaditmshah`, `aaditmshah-claude` | All-repository write |

- **Members:** each person, and their bot account if they have one.[^team][^per-person][^enforce]
- **All-repository write** grants write access to all repositories in the organization.[^role][^github-roles]

```bash
gh api orgs/kybernetic-systems/teams --jq '.[] | "\(.name) (\(.slug))"'
gh api orgs/kybernetic-systems/teams/software-engineering/members --jq '.[].login'
```

The team's access comes from its organization role, so the team's own repository permission shows only `pull`, and its list of repositories is empty.[^team] Only owners can list a team's organization roles, through `orgs/kybernetic-systems/organization-roles/<role id>/teams`, with a token that has the `admin:org` scope.[^roles-api]

## Repositories

| Repository           | Ruleset                   | Enforcement | Branches       | Bypass list |
| -------------------- | ------------------------- | ----------- | -------------- | ----------- |
| `mangrove`           | Default Branch Protection | Active      | Default branch | Empty       |
| `kybernetic.systems` | Default Branch Protection | Active      | Default branch | Empty       |

Both repositories' default branch is `main`.[^rulesets] [The main ruleset](reference-main-ruleset.md) describes `mangrove`'s rules. `kybernetic.systems`'s ruleset has the same name but its own required checks, and isn't described here.

A repository without a ruleset has no protection on `main`: every member of the team can push to it directly.[^role]

```bash
for repo in $(gh repo list kybernetic-systems --limit 1000 --json name --jq '.[].name'); do
  for id in $(gh api "repos/kybernetic-systems/$repo/rulesets" --jq '.[].id'); do
    gh api "repos/kybernetic-systems/$repo/rulesets/$id" \
      --jq "\"$repo: \(.name) (\(.enforcement)), branches \(.conditions.ref_name.include | join(\", \")), bypass \(.bypass_actors // [] | length)\""
  done
done
```

[^owners]: The owners command above, run on 2026-12-09.

[^team]: The teams and members commands above, and `gh api orgs/kybernetic-systems/teams` and `gh api orgs/kybernetic-systems/teams/software-engineering/repos`, run on 2026-12-09.

[^per-person]: [Give each person a bot account](decision-bot-account-per-person.md)

[^enforce]: [Enforce the rules on GitHub](decision-enforce-on-github.md)

[^role]: [Give the team the All-repository write role](decision-all-repository-write.md)

[^github-roles]: [Permissions of predefined organization roles](https://docs.github.com/en/organizations/managing-peoples-access-to-your-organization-with-roles/permissions-of-predefined-organization-roles), read 2026-12-09.

[^roles-api]: [REST API endpoints for organization roles](https://docs.github.com/en/rest/orgs/organization-roles), read 2026-12-09.

[^rulesets]: The rulesets loop above, and `gh repo view --json defaultBranchRef` for each repository, run on 2026-12-09.
