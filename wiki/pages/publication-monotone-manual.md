---
description: Monotone's manual on signed certs and per-user hooks that decide which signers to trust for what
aliases:
  - Monotone
  - mtn
  - Monotone documentation
url: https://www.monotone.ca/docs/
---

# Monotone manual

The manual of Monotone, a distributed version control system, describes how every statement about a revision, such as its branch, author, date or test result, is a signed certificate. Each user configures, in local hooks, which signers they trust for which kinds of statement. So the same database gives each user "a different filtered view of valid revisions".[^trust-hooks] Review works through the same mechanism: requiring two trusted signatures on a branch certificate is "one way of requiring that the revision has been approved by an extra" reviewer.[^trust-hooks] The manual is published on Monotone's site, and the copy we read states no date.

We read the sections "Certificates", "Reserved Certs", "Trust Evaluation Hooks", "Netsync Permission Hooks", "Branches" and "Quality Assurance", from the HTML manual in Debian's monotone-doc 1.1-9 package, on 2027-01-02. The section on `mtn approve` was only a redirect in that copy.

## Certificates

A certificate, or cert, joins a revision's ID, a name for the kind of statement, a value, the key of the person making it, and a signature. The signature gives "a way to verify that a particular person made a particular statement about a revision".[^certs] Everything beyond files, manifests and revisions is kept as certs, including "branch membership, authorship, test results". Monotone's decisions about storing, sending or extracting revisions are "often based on certs it has seen, and the trustworthiness you assign to those certs".[^certs] A cert names its revision by "an ID, indicating which revision you are making a statement about".[^certs]

Public keys are exchanged "over a trusted medium, in person, or via a trusted third party". The manual leaves more advanced key exchange out of scope.[^certs] Names that don't begin with `x-` are reserved for Monotone, and communities can define their own certs under `x-`.[^reserved]

The date is a cert like any other: "an ISO date string indicating the time at which a revision was committed".[^reserved] Our reading: a date is a claim signed by whoever made the cert, and nothing in these sections checks it.

## Trust is local and scoped by kind of statement

The trust hooks let a user "configure which signers will be trusted to make which kinds of assertions using certs", because "not all developers should have the same privileges, or be trusted for the same purposes", and some signers are robots "with very specific purposes".[^trust-hooks] Each user, or even each workspace, can implement them in its own way.[^trust-hooks] Our reading: a scope here is the cert's name, such as `branch` or `testresult`, plus its value, such as which branch. It isn't the content a revision changes.

The hook `get_revision_cert_trust` is given all the signers of a cert, with the revision's ID and the cert's name and value. It "Returns true if you trust the assertion name=value on a given revision id, given a valid signature from all the keys in signers".[^trust-hooks] It is "only called when a cert has at least one good signature from a known key", and it can "evaluate the set of signers, as a group".[^qa]

By default the hook returns true. That means "every key which is defined in your database is trusted", which the manual calls "a weak trust setting".[^trust-hooks]

## Endorsement by co-signing

The manual gives an example hook that trusts a cert signed by at least one of three named keys. The exception is a `branch` cert, which "must be signed by two or more trusted keys". The manual presents this as the way an extra reviewer's `approve` counts.[^trust-hooks] Quality assurance "permit[s] users to ignore" revisions that fail their criteria.[^qa] It works by restricting the subgraph each command sees. Restricting which branch certs are trusted lets a user "require that specific code reviewers have approved of each edge in the subgraph you focus on".[^qa]

Test results are endorsements too. "Typically you will make a separate signing key for each test you intend to run on revisions".[^reserved] The hook `accept_testresult_change` decides whether `update` may move to a revision. By default it refuses when a listed test's key is "present in both old_results and new_results, with the value true in old_results and false in new_results".[^trust-hooks]

## Branches are sets of trusted certs

A branch is "all revisions with a common branch name in their branch certs".[^branches] It is a subgraph "containing only the nodes carrying a particular branch cert".[^qa] Its heads are the revisions with no children, and Monotone merges them automatically.[^branches] Branches can't be renamed, "because that would be modifying history". Names are kept globally unique by prefixing a reversed domain name that the user controls.[^branch-names]

A `suspend` cert takes a revision out of a branch's heads. But "Suspended revisions can still have children, and those children are in no way affected by the suspend cert on their parent".[^reserved] Our reading: the status a cert gives a revision isn't inherited by the revisions built on it.

## Storing is separate from trusting

A netsync server decides who may read each branch, using glob patterns with `allow` and `deny` lines.[^netsync] Write access can't be granted per branch: "There is presently no way to selectively grant write access to different branches via netsync". Instead, "Contributions in the database from different authors can be selectively trusted using the Trust Evaluation Hooks instead."[^netsync] By default, write access goes to the keys listed in a file, where `*` means "anyone whose public key we already have". Anonymous clients are "unconditionally denied write access".[^netsync]

The hooks are local configuration. A long-running server "will need to be restarted in order to reload the hook definitions".[^netsync] Our reading: policies aren't exchanged or versioned as data in these sections.

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** local hooks that trust signers per kind of statement, over one shared history.
- **Endorsements:** co-signed certs and thresholds, with approval as a second signature on the branch cert.
- **Building on others' changes:** a cert on a parent doesn't affect its children.
- **Defaults:** trust every known key.
- **Assumptions:** keys exchanged out of band, and authority over names drawn from DNS.
- **Agreeing under different policies:** peers can hold the same revisions and certs while trusting different subsets of them.

[^certs]: Section 1.4, "Certificates".

[^reserved]: Section 3.12, "Reserved Certs", the entries for `date`, `suspend` and `testresult`, and its opening paragraphs.

[^trust-hooks]: Section 6.1.6, "Trust Evaluation Hooks", `get_revision_cert_trust` and `accept_testresult_change`.

[^qa]: Section 3.8, "Quality Assurance".

[^branches]: Section 1.7, "Branches", and 1.7.1, "Heads and merging".

[^branch-names]: Section 1.7.2, "Branch Names".

[^netsync]: Section 6.1.4, "Netsync Permission Hooks".
