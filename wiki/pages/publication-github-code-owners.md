---
description: GitHub's docs on CODEOWNERS, which names owners by file path to review or approve changes
aliases:
  - About code owners
  - CODEOWNERS
url: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners
authors:
  - GitHub
---

# About code owners

"About code owners", an article in GitHub Docs, describes the CODEOWNERS file, which names the people or teams "responsible for code in a repository" by patterns over file paths.[^summary] Code owners are asked to review pull requests that change their files,[^about] a branch protection rule can require an owner's approval, and any one of a path's owners is enough.[^protection] The file lives in the repository, one for each branch, and the version on a pull request's base branch applies.[^location][^forks] The article is published on docs.github.com, and the copy shows no date or author.

We read a text copy of the web page on 2027-01-02.

## Scope by file path

- "A CODEOWNERS file uses a pattern that follows most of the same rules used in gitignore files", followed by one or more owners.[^syntax]
- "Order is important": the last matching pattern wins.[^example]
- "If any line in your CODEOWNERS file contains invalid syntax, that line will be skipped."[^syntax] Our reading: an error removes ownership rather than blocking changes.

## The policy lives in the repository

- "Each CODEOWNERS file assigns the code owners for a single branch in the repository".[^location]
- "To trigger review requests, pull requests use the version of CODEOWNERS from the base branch of the pull request."[^forks]
- "To protect a repository fully against unauthorized changes, you also need to define an owner for the CODEOWNERS file itself."[^protection]

Our reading: the policy is versioned like the code it governs, covers changes to itself, and the branch being changed decides which version applies, not the branch proposing the change.

## Required approval

"an approval from any of the owners is sufficient to meet this requirement", so for a pattern with two owners, "approvals from both are not required".[^protection]

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** scopes as patterns over file paths, where the last match wins.
- **Endorsements:** one approval from any of a path's owners.
- **Delegation:** the policy as a versioned file in the repository that names an owner for itself, and the receiving branch's version deciding.
- **Assumptions:** GitHub checks the file, and owners need write permission to the repository.

## See also

- [Ask code owners to review without requiring them](decision-optional-code-owner-review.md)
- [Make Claude a code owner of the docs](decision-claude-owns-the-docs.md)

[^summary]: The article's summary, under its title.

[^location]: "CODEOWNERS file location".

[^forks]: "CODEOWNERS and forks".

[^syntax]: "CODEOWNERS syntax".

[^example]: "CODEOWNERS syntax", "Example of a CODEOWNERS file".

[^protection]: "CODEOWNERS and branch protection".

[^about]: "About code owners".
