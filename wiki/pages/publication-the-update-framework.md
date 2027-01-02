---
description: The TUF spec, with roles, key thresholds, scoped delegations, chained root rotation and freshness
aliases:
  - TUF
url: https://theupdateframework.github.io/specification/latest/
---

# The Update Framework specification

The Update Framework (TUF) specification describes how a client can trust the files a software repository gives it, even if mirrors or the network are hostile or fewer signing keys than a threshold have been stolen.[^s1-1][^s1-5-2][^s2-2] It splits authority into roles, each with its own keys and a threshold of signatures.[^s2-1] A role can delegate trust for some of its files, named by path patterns, and the delegate can pass it on.[^s2-1-2] A new root of trust is accepted only if both the old keys and the new ones sign it,[^s5-3-4] and version numbers and expiry dates guard against rollback and stale metadata.[^s1-5-2] It's published as the "latest" specification, of major version 1, and names no authors.[^s1-5-4]

We read a text copy of the page on 2027-01-02.

## Roles and thresholds

"All roles can use one or more keys and require a threshold of signatures" from the role's keys.[^s2-1] A threshold counts keys, not signatures: "each KEY MUST only contribute one SIGNATURE".[^s5-3-4]

## Delegation

- "Partial trust delegation is when the delegated role is only trusted for some of the target files that the delegating role is trusted for", and delegated roles can delegate again.[^s2-1-2]
- **Scope narrows along a chain:** "Clients MUST check that a target is in one of the trusted paths of all roles in a delegation chain, not just in a trusted path of the role that describes the target file."[^s4-5]
- **Priority:** where two delegations cover the same path, "the first delegation is trusted over the second one".[^s4-5]
- **Terminating delegations:** "A terminating delegation for a package causes any further statements about a package that are not made by the delegated party or its descendants to be ignored."[^s4-5]
- **Depth:** the client skips a role it has already visited, "so that cycles in the delegation graph are avoided", and stops once "an application-specific maximum number of roles have been visited".[^s5-6]
- **Revoking a delegation:** "Any delegation can be revoked at any time: the delegating role needs only to sign new metadata that no longer contains that delegation."[^s2-1-2]

Delegations are part of the signed, versioned targets metadata.[^s4-5] Our reading: the trust policy is data the repository publishes and versions.

## Rotating keys

A new root is signed "with both the new and old root keys", and every version is kept, so a client that is several versions behind can "re-trace the chain of trust across multiple root key updates".[^s6-1] Version N+1 must be signed by a threshold of the keys in version N and in N+1.[^s5-3-4] If a threshold of root keys is compromised, "safely recovering from it is nearly impossible".[^s2-1-1]

## Freshness and time

- "Clients MUST NOT replace a metadata file with a version number less than the one currently trusted", and "Clients MUST NOT trust an expired file."[^s4-3]
- Expiry is how TUF defends against an "indefinite freeze attack", in which an attacker keeps answering with "the same, outdated metadata".[^s1-5-2] The timestamp role's file is "frequently re-signed to limit the amount of time a client can be kept unaware of interference with obtaining updates".[^s4-6]
- The client records the time when an update starts and checks every expiry against it.[^s5-1] Clocks are an open question: "many users seem to have incorrect clocks."[^s7-1]

Our reading: statements are ordered by version numbers, one sequence per file, and the clock only checks expiry.

## Where trust starts

"The client-side of the framework MUST ship with trusted root keys for each configured repository."[^s2-1-1] "A multi-repository setup is a multi-root system", and the application weighs files from different repositories.[^s3]

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** scopes as path patterns, and delegations ordered by priority.
- **Endorsements:** a threshold of keys for each role.
- **Delegation:** scopes that narrow along a chain, terminating delegations, and a limit on the search.
- **Revoking trust:** revoking a delegation by publishing new metadata, and rotating keys through a chain of roots.
- **Assumptions:** one root per repository and one sequence of versions per file.

[^s1-1]: §1.1, "Scope".

[^s1-5-2]: §1.5.2, "Goals to protect against specific attacks".

[^s1-5-4]: §1.5.4, "TUF Augmentation Proposal (TAP) support".

[^s2-1]: §2.1, "Roles and PKI".

[^s2-1-1]: §2.1.1, "Root role".

[^s2-1-2]: §2.1.2, "Targets role".

[^s2-2]: §2.2, "Threat model and analysis".

[^s3]: §3, "The repository".

[^s4-3]: §4.3, "File formats: root.json".

[^s4-5]: §4.5, "File formats: targets.json and delegated target roles".

[^s5-1]: §5.1, "Record fixed update start time".

[^s5-3-4]: §5.3, "Update the root role", step 4.

[^s5-6]: §5.6, "Update the targets role", step 7.

[^s6-1]: §6.1, "Key management and migration".

[^s7-1]: §7.1, "Support for bogus clocks".

[^s4-6]: §4.6, "File formats: timestamp.json".
