---
description: Gerrit's docs on review labels, vote ranges, label inheritance and votes kept on new patch sets
aliases:
  - Review Labels
  - config-labels
  - Sticky votes
  - copyCondition
  - Change kinds
url: https://gerrit-review.googlesource.com/Documentation/config-labels.html
---

# Gerrit Code Review: Review Labels

"Review Labels", a page in Gerrit Code Review's documentation, explains how reviewers vote on a change. A reviewer gives a score on each label a project configures, such as Code-Review and Verified. Access controls decide which scores each user may give. Projects inherit labels from their parents, and a label can be limited to certain branches. A label's copy condition decides whether a vote carries over to a new patch set of the change, according to how the new patch set differs from the old one, for example a rebase that needed no conflict resolution.[^intro][^inherit][^copy] The page is `Documentation/config-labels.txt` in Gerrit's repository, published as part of Gerrit's documentation. The copy shows no date or author.[^footer]

We read the AsciiDoc source from the master branch on 2027-01-02.

## Labels, scores and who may give them

- Reviewers "score each change with values for each label configured for the project". The scores a user may give are set by the access controls.[^intro] The page's example gives three groups three ranges on one label: Administrators -3 to +3, Project Owners -2 to +2 and Registered Users -1 to +1.[^default-example]
- Code-Review "may have any meaning the project desires". The Android Open Source Project first used it to mean "'I read the code and it seems reasonably correct'".[^cr] A +1 means "Looks good to me, but someone else must approve": it comes from a reviewer who can't give +2. A +2 is for "those who have final say over how the project will develop".[^cr]
- A -2 stays in force on later patch sets: it "is valid across all patch sets in the same change, i.e. the reviewer must actively change his/her review to something else before the change is submittable". So "-2 on any patch set can block a submit, while +2 on the latest patch set can enable it".[^cr]
- Verified was first used to mean "'compiles, passes basic unit tests'", and "Some CI tools expect to use the Verified label to vote on a change after running".[^verified]
- After a change is submitted, a user may vote on it again only if "the new vote is at least as high as the old vote by that user". The page gives the reason: "This avoids creating the false impression that a post-submit vote can change the past and affect submission somehow."[^postsubmit]

## What makes a change submittable

- "By default a submit-requirement is created that requires at least one MAX vote on this label and no MIN votes to enable submission", for Code-Review.[^cr] The page's requirement for Verified is `submittableIf = label:Verified=MAX AND -label:Verified=MIN`, with `applicableIf = -branch:refs/meta/config`.[^verified]
- Label functions, the older way of making votes block or enable submission, are deprecated. The default function, `MaxWithBlock`, works like this: "The lowest possible negative value, if present, blocks a submit, while the highest possible positive value is required to enable submit."[^function]
- An uploader's own vote can be made not to count. `ignoreSelfApproval`, now deprecated, means "the label may be voted on by the uploader of the latest patch set, but their approval does not make a change submittable". Its replacement is a submit requirement that counts only votes from someone other than the uploader (`user=non_uploader`).[^self]
- A `PatchSetLock` label stops a change from moving while it's being checked: "no new patchsets can be created and rebase and abandon are blocked". Several accounts can hold a lock on the same change at once.[^function]

## Inheritance and scope

- "Labels are inherited from parent projects. A child project may add, override, or remove labels defined in its parents." An override replaces the whole definition: "all properties from the parent definition must be redefined in the child".[^inherit] A parent can forbid overrides. With `canOverride` false, "Any configuration for this label in child projects will be ignored". It defaults to true.[^canoverride]
- The default labels are defined in the root project, All-Projects.[^custom]
- "By default a given project's label applicable scope is all changes on all branches of this project and its child projects." A label's `branch` setting can limit it to certain branch patterns. If a user is granted a label permission on a branch the label doesn't apply to, "this permission is then ignored".[^branch]

## Votes on a new patch set

- When someone uploads a new patch set, each vote is checked against its label's copy condition. "If the query matches, the approval is copied from one patch set to the next."[^copy] Votes that aren't copied are called outdated. The voter is added to the change's attention set, "as they need to re-review the change and renew their vote".[^sticky]
- A vote given on an older patch set is copied forward if it meets the copy condition and no later patch set has a vote that overrides it. If the vote on the older patch set is removed, or changed to a value that can't be copied, "existing copies of that approval on follow-up patch sets are removed".[^sticky]
- Change kinds describe how the new patch set differs from the old one:[^changekind]
  - `NO_CHANGE`: "only the patch set SHA-1 is different".
  - `NO_CODE_CHANGE`: "only the commit message may be different; the change hasn't even been rebased". It suits "labels that only depend on the code", and it is the default copy condition for Verified.
  - `TRIVIAL_REBASE`: the commit message and "the same diff (including context lines)" are unchanged. This happens when "the change was rebased onto a different parent and that rebase did not require git to perform any conflict resolution". It is the default for Code-Review.
  - `TRIVIAL_REBASE_WITH_MESSAGE_UPDATE`: the same as `TRIVIAL_REBASE`, except that the commit message may change.
  - `MERGE_FIRST_PARENT_UPDATE`: for a merge commit whose "target branch moved on but the feature branch(es) being merged into the target branch did not change".
  - `REWORK` matches every change kind, the same as `is:ANY`.
- Other predicates can copy a vote by its score (`is:MIN`, `is:MAX`, `is:POSITIVE`, `is:NEGATIVE`), by who gave it ("Matches votes granted by a user who is a member of" a group), by who uploaded the new patch set ("Matches all votes if the new patch set was uploaded by a member of" a group), or because the new patch set "has the same list of files as the previous patch-set".[^predicates] The page's example condition begins `is:MIN OR`, which copies a lowest-score vote to every new patch set.[^copy-example]
- The page asks for groups to be named by UUID rather than by name. If a group is renamed, "another group with different members can take over the group name, so that exemptions which have been granted by this predicate apply to the other group. This is a security concern."[^groupid]

Our reading: how long a vote lasts depends on what it vouches for. A review of the code survives a rebase that left the diff as it was. A test result survives only a change to the commit message, because a new parent could change what the tests see. A veto carries forward no matter what changed.

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** scores limited by user group, labels limited by branch pattern, and submit requirements written as queries over votes.
- **Endorsements:** required labels, at least one top score and no lowest score, a veto that lasts across revisions, an uploader's own vote not counting, and votes after submission that can only go up.
- **Delegation:** projects inherit labels from their parents, children can override them, and a parent can lock a label against overrides.
- **Approvals and rebases:** whether a vote survives its change being rebased onto a new parent, decided by comparing diffs.
- **Revoking trust:** removing a vote also removes its copies on later patch sets, and naming groups by something other than a stable ID is a risk.
- **Defaults:** the labels and submit requirement All-Projects starts with, and the default copy conditions.
- **Assumptions:** one server, one current patch set per change, and group membership looked up when a patch set is uploaded.

[^intro]: The opening section, before "Sticky Votes".

[^sticky]: "Sticky Votes".

[^cr]: "Label: Code-Review".

[^verified]: "Label: Verified".

[^custom]: "Customized Labels".

[^inherit]: "Customized Labels", "Inheritance".

[^function]: "`label.Label-Name.function (deprecated)`", including "MaxWithBlock" and "PatchSetLock".

[^postsubmit]: "`label.Label-Name.allowPostSubmit`".

[^copy]: "`label.Label-Name.copyCondition`".

[^changekind]: "`label.Label-Name.copyCondition`", "changekind:{NO_CHANGE,NO_CODE_CHANGE,MERGE_FIRST_PARENT_UPDATE,REWORK,TRIVIAL_REBASE,TRIVIAL_REBASE_WITH_MESSAGE_UPDATE}".

[^predicates]: "`label.Label-Name.copyCondition`", "is:{MIN,MAX,POSITIVE,NEGATIVE,ANY}", "approverin", "uploaderin" and "has:unchanged-files".

[^copy-example]: "`label.Label-Name.copyCondition`", "Example".

[^groupid]: "`label.Label-Name.copyCondition`", "Group ID".

[^canoverride]: "`label.Label-Name.canOverride`".

[^branch]: "`label.Label-Name.branch`", including its note.

[^self]: "`label.Label-Name.ignoreSelfApproval (deprecated)`".

[^default-example]: "Default Value Example".

[^footer]: The closing "GERRIT" section, which says the page is part of Gerrit Code Review.
