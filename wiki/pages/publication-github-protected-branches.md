---
description: GitHub's docs on protecting branches with required approvals, signed commits and bypass lists
aliases:
  - About protected branches
  - Branch protection rules
  - Stale review dismissal
url: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
authors:
  - GitHub
---

# About protected branches

"About protected branches", an article in GitHub Docs, describes the rules a GitHub repository can set on a branch before anyone pushes to it or merges into it: a number of approving reviews, approval by code owners, approvals that lapse when the change moves on, approval of the latest push by someone other than whoever pushed it, signed commits and passing status checks. It also says who may bypass them.[^rules][^reviews] The article is published on docs.github.com, and the copy shows no date or author.

We read a text copy of the web page on 2027-01-02.

## Which branches, and who is exempt

- A rule covers "a specific branch, all branches, or any branch that matches a name pattern you specify with fnmatch syntax", and "Only a single branch protection rule can apply at a time".[^rules]
- By default the restrictions "don't apply to people with admin permissions to the repository", unless a setting applies them to admins too.[^rules][^bypass]

## Required reviews

- A repository can "require that all pull requests receive a specific number of approving reviews before someone merges the pull request into a protected branch".[^reviews]
- When a person with admin permissions requests changes, "then that person must approve the pull request before the pull request can be merged".[^reviews]
- With code owners' review required, "any pull request that affects code with a code owner must be approved by that code owner before the pull request can be merged into the protected branch".[^reviews]

## What an approval covers

- "GitHub records the state of the diff at the point when a pull request is approved. This state represents the set of changes that the reviewer approved."[^reviews]
- With stale approvals dismissed, and with the merge rules set, "approving reviews will be dismissed as stale if the merge base introduces new changes after the review was submitted".[^reviews]
- With stale approvals dismissed, a new push, or a change "because a related pull request is merged into the target branch", dismisses the approval, and "the pull request cannot be merged until someone approves the work again".[^reviews]
- Optionally, "the most recent reviewable push must be approved by someone other than the person who pushed it". The article weighs this against pull requests being "hijacked", "where unapproved content is added to approved pull requests", and advises that, if hijacking is a concern, "it is safer to dismiss stale reviews".[^reviews]

Our reading: an approval is bound to the state it saw, and lapses when that state changes.

## Signed commits

- With signing required, "contributors and bots can only push commits that have been signed and verified to the branch".[^signed]
- GitHub "checks the commits introduced by this test merge, including commits from the head branch", so "unsigned commits on the head branch can block a squash merge, even though GitHub would sign the final squash commit".[^signed]

Our reading: GitHub's own merge of a pull request doesn't let a signer vouch for someone else's unsigned commit; to merge locally, "you must sign the resulting commit before pushing it".[^signed]

## Status checks

"Any person or integration with write permissions to a repository can set the state of any status check in the repository", but a required check can name the app expected to set it, and "If the status is set by any other person or integration, merging won't be allowed."[^checks]

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** rules scoped by branch-name pattern.
- **Endorsements:** a required number of approvals, an admin's veto, approvals bound to what they saw, approval of the latest push by someone else, and checks accepted only from a named source.
- **Building on others' changes:** every commit a merge brings in has to be signed.
- **Assumptions:** one repository on a server that checks every rule, with permissions granted to accounts. Nothing here covers copies that accept changes on their own terms.

## See also

- [The main ruleset](reference-main-ruleset.md)

[^rules]: "About branch protection rules".

[^reviews]: "Require pull request reviews before merging".

[^checks]: "Require status checks before merging".

[^signed]: "Require signed commits".

[^bypass]: "Do not allow bypassing the above settings".
