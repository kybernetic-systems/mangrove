---
description: Passing on authority so each step can keep or narrow what it received, never widen it
aliases:
  - Attenuation
  - Capability attenuation
  - Scoped delegation
  - Narrowing delegation
  - Partial trust delegation
---

# Attenuated delegation

In attenuated delegation, whoever holds some authority can pass on all of it or part of it to someone else, who can pass it on again, and each step can only keep or narrow what it received. The authority at the end of a chain is what every step along it allowed, so checking a chain means checking each link against the one before it. UCAN requires that "Each direct delegation MUST either directly restate or attenuate (diminish) its capabilities",[^ucan-att] and SPKI computes the result by intersecting the authorizations along a chain.[^spki-reduce]

## How sources express it

- **By intersection:** SPKI combines two certificates only when the first allows delegation, and the result's authorization and validity are the intersections of theirs.[^spki-reduce] PolicyMaker accepts a chain only when "all of the filters accept the action string".[^pm-query]
- **By covering:** Meadowcap accepts a delegation only if the previous capability's area "includes new_area",[^meadowcap] in GUARDTs "Replicas can only delegate permissions they already hold",[^guardts-p4] and gittuf's rule files pass on "the same (or a subset) of namespaces".[^gittuf-rules]
- **Along the whole chain:** TUF's clients "MUST check that a target is in one of the trusted paths of all roles in a delegation chain, not just in a trusted path of the role that describes the target file."[^tuf-paths]
- **By level:** Matrix lets a sender give no power level "higher than the sender’s current power level",[^matrix-r10] and Keyhive narrows a chain "down to the minimum of all segments".[^keyhive-att]

## What it assumes

- **Scopes that can be compared,** so a verifier can tell whether one contains another: paths, areas, levels or predicates.
- **A root:** every chain starts somewhere that holds the authority outright, such as the owner of a resource in UCAN, a local ACL in SPKI, a local policy in PolicyMaker, the initiating replica in GUARDTs, or a group's creator in Keyhive.[^ucan-root][^spki-acl][^pm-policy][^guardts-p9][^keyhive-example]

## Where it stops holding

- **Delegation can't be stopped, only narrowed.** SPKI notes that a keyholder who may not delegate can still lend its key or run a signing proxy, so "the attempt to restrict the permission to delegate is ineffective".[^spki-noctl]
- **Depth limits don't curb spread.** SPKI rejected a maximum depth because "there is no control on the width of the delegation tree".[^spki-depth] TUF instead stops a search after "an application-specific maximum number of roles have been visited".[^tuf-search]
- **Several chains.** A holder with several chains to one authority gets the widest of them in Keyhive, and keeps access through another chain after one is revoked in UCAN.[^keyhive-att][^ucan-rev]

## Connections

_None yet._

[^ucan-att]: [UCAN](publication-ucan.md), core spec, "Lifecycle", "Attenuation".

[^ucan-root]: [UCAN](publication-ucan.md), delegation spec, "Token Validation", "Principal Alignment".

[^ucan-rev]: [UCAN](publication-ucan.md), revocation spec, "Semantics", "Scope".

[^spki-reduce]: [SPKI Certificate Theory](publication-spki-certificate-theory.md), Section 6.3, "5-tuple Reduction Rules".

[^spki-acl]: [SPKI Certificate Theory](publication-spki-certificate-theory.md), Section 1.1, "Glossary", ACL.

[^spki-noctl]: [SPKI Certificate Theory](publication-spki-certificate-theory.md), Section 4.1.1, "No control".

[^spki-depth]: [SPKI Certificate Theory](publication-spki-certificate-theory.md), Section 4.1.4, "The choice: boolean".

[^pm-query]: [Decentralized Trust Management](publication-decentralized-trust-management.md), Section 2.3, "Query semantics", p. 169.

[^pm-policy]: [Decentralized Trust Management](publication-decentralized-trust-management.md), Section 2.2, p. 169.

[^meadowcap]: [Meadowcap](publication-meadowcap.md), "Capabilities", "Communal Namespaces" and "Owned Namespaces".

[^guardts-p4]: [GUARDTs](publication-guardts.md), Section 3.1, "Overview", "Path-based capabilities", p. 4.

[^guardts-p9]: [GUARDTs](publication-guardts.md), Section 4.2.1, p. 9.

[^gittuf-rules]: [gittuf design document](publication-gittuf-design.md), "gittuf Policy", "Rule Files".

[^tuf-paths]: [The Update Framework specification](publication-the-update-framework.md), §4.5.

[^tuf-search]: [The Update Framework specification](publication-the-update-framework.md), §5.6, step 7.

[^matrix-r10]: [Matrix room version 12](publication-matrix-room-version-12.md), "Authorisation rules", rule 10.

[^keyhive-att]: [Keyhive lab notebook](publication-keyhive-lab-notebook.md), entry 07, "Attenuation".

[^keyhive-example]: [Keyhive lab notebook](publication-keyhive-lab-notebook.md), entry 07, "A More Involved Example".
