---
description: gittuf's design for verifiable write policies on Git refs and files, with thresholds and delegation
aliases:
  - gittuf
  - Reference State Log
url: https://github.com/gittuf/gittuf/blob/main/docs/design-document.md
year: 2026
---

# gittuf design document

gittuf's design document describes "a security layer for Git repositories", with which "any developer who can pull from a Git repository can independently verify that the repository's security policies were followed".[^intro] The policy lives in the repository itself: a root of trust, plus rule files that give protected refs and file paths to thresholds of people, delegated from one rule file to another.[^policy][^rules] A signed, hash-chained Reference State Log (RSL) records every ref update and every policy change in one linear order, and each change is checked against the policy in force at its place in that log.[^rsl][^verify] The document covers write access only.[^intro] It's kept in the gittuf repository's `docs/` folder, and names no authors.

We read the copy marked "Last Modified: Mar 30, 2026", on 2027-01-02.

## Policy: who may change which refs and files

- **People, not commit metadata.** gittuf "does not rely on Git commit metadata (e.g., author email, committer email) to identify the actor who created it, as that may be trivially spoofed".[^actors]
- **Root of trust.** The first root keys "must be distributed using out-of-band mechanisms or rely on trust-on-first-use (TOFU)", and a new version of the root "must be signed by a threshold of root keys trusted in the previous version".[^root]
- **Scopes are patterns over refs and files.** A rule gives patterns, such as `git:refs/heads/main` or `file:ios/*`, to a threshold of people, such as two of Alice, Bob and Carol.[^example] Rules on refs are checked against the signer of the RSL entry that moves the ref, and rules on files against the key that signed each commit touching the path.[^verify]
- **Policies only restrict.** "policies are written only to express restrictions". When no rule matches, "an implicit `allow-rule` is applied, allowing verification to succeed".[^rules]
- **One policy per repository,** whose root keys belong to "the repository owners".[^root] Our reading: every verifier checks against the same policy.

## Thresholds and approvals

- **Thresholds.** The root and every rule file must be signed by a threshold of keys, and "a principal must only be counted once even if they sign multiple times using different keys".[^signers]
- **Detached approvals.** Extra signatures come from "detached authorizations", signed attestations stored in the repository, whose one type so far exists "to represent code review approvals".[^attest]
- **An approval binds the result.** An approval names a ref and the states it moves from and to, and for a branch, "`ToTargetID` pre-computes the Git merge tree resulting from the change being approved".[^attest]
- **How approvals are counted:** the verifier counts an approval's signatures toward the threshold, "ignoring any signatures from the same key as the one used to sign the entry".[^verify]

## Delegation

- "A threshold of trusted actors for any delegation (or rule) can extend this trust to other actors by signing a new rule file with the same name as the delegation", adding "the actors who must be trusted for the same (or a subset) of namespaces".[^rules]
- "All other rule files derive their trust directly or indirectly from the primary rule file through delegations."[^rules]
- The verifier follows a delegation only when the delegating rule's patterns match what's being checked.[^signers] Our reading: the chain narrows authority, and the copy gives no limit on its depth.
- **Policy is data:** rule files are versioned in the repository, and a policy change is recorded in the RSL, "indicating the policy state to use for subsequent changes in the repository".[^policy-changes]

## The Reference State Log

- "Each entry contains the ref being updated, the new location it points to, and a hash of the parent RSL entry. The entry is signed by the actor making the change to the ref."[^rsl]
- **One linear order:** "entries in the RSL must be made serially",[^fetch] though "a privileged attacker may be able to cause the RSL to branch".[^rsl]
- **Annotations** can "mark those entries as revoked", the only way to undo one, "Since the RSL history cannot be overwritten".[^rsl]

## Verification when the policy changes

- "verifying the validity of changes is relative. Verification of a new state depends on comparing it against some prior, verified state."[^verify]
- The verifier walks back to the latest policy entry, then forward through later entries, and a new policy is checked against the policy before it.[^verify]
- The document says "The gittuf implementation does not implement precisely this workflow".[^verify]

## Building on others' changes, and recovery

- In the document's example, only Alice or Bob "may merge Clara's changes from other unprotected branches into the main branch".[^usage] Our reading: on a protected ref, a trusted person's entry vouches for the commits it brings in, whoever wrote them.
- After an invalid entry, "Any intermediate entries between the original invalid entry and the fix for the reference in question are also considered to be invalid."[^recovery]
- gittuf prefers a revert to a rewind, because "This ensures that a client can always fast-forward to a fix rather than rewind."[^recovery]

## Revoking a key

When a key is compromised, "gittuf policies that grant permissions to the key must be updated to revoke the key", and if malicious changes are found, "those changes must be reverted and the corresponding RSL entries signed with the compromised key must be skipped".[^compromised]

Our reading: revocation takes effect from the revoking entry's place in the log, and earlier entries stay valid unless marked skipped. Position in the hash chain decides what came before, not a clock.

## Threat model and assumptions

- The threat model assumes "a forge is used to manage a Git repository on a centralized synchronization point", and any party, including "the forge itself, may be compromised and act in an arbitrarily malicious way".[^threat]
- The RSL "may contain entries for references a client does not have, making verification of those entries unfeasible".[^fetch]

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** scopes as patterns over refs and files, allowed by default, in one shared policy.
- **Endorsements:** thresholds, and detached approvals bound to the resulting tree.
- **Delegation:** rule files that pass on the same or fewer namespaces, with the policy versioned in the log it governs.
- **Building on others' changes:** merging for others, and invalid entries spreading to later ones.
- **Revoking trust:** revocation as a policy update, with skip annotations, and the log's order in place of timestamps.
- **Assumptions:** a linear log at a synchronization point, and one policy per repository.

[^intro]: "Introduction".

[^actors]: "Definitions", "Actors and Authentication".

[^policy]: "gittuf Design" and "gittuf Policy".

[^root]: "gittuf Policy", "Root of Trust".

[^rules]: "gittuf Policy", "Rule Files".

[^example]: "gittuf Policy", "Example gittuf Policy".

[^rsl]: "Tracking Repository Activity", "Reference State Log (RSL)", and "RSL Annotation Entries".

[^attest]: "Tracking Repository Activity", "Attestations for Authorization Records".

[^policy-changes]: "gittuf Workflows", "Policy Initialization and Changes".

[^fetch]: "Syncing gittuf References", "RSLFetch: Receiving Remote RSL Changes".

[^signers]: "Verification Workflow", "Identifying Authorized Signers for Protected Namespaces".

[^verify]: "Verification Workflow", "Verifying Changes Made".

[^recovery]: "Recovery", "Recovery Mechanisms".

[^compromised]: "Recovery Scenarios", "An Authorized Key is Compromised".

[^threat]: "Threat Model".

[^usage]: "Example of Using gittuf".
