---
description: Keeping the rules on who may change what as data in the same history as the changes they govern
aliases:
  - Policy as data
  - Governance as replicated state
  - In-band policy
  - Self-governing policy
---

# Policy as replicated data

The rules that say who may change what can themselves be data, signed, replicated and versioned in the same history as the changes they govern. Each change is then checked against the policy in force at its place in that history, and a change to the policy is checked against the policy before it. Peers don't need a server to hold the policy, and everyone who has the history can check it: gittuf's policy lets "any developer who can pull from a Git repository" verify "that the repository's security policies were followed".[^gittuf-intro]

## Where it's used

- **Replicated databases:** Wobber and others store policy as signed claims in ordinary replicated items,[^wobber] ACGreGate keeps policies in the same replicated store as the data they protect,[^acg] and Rault's thesis replicates the policy as a CRDT beside the document.[^rault]
- **Groups and rooms:** Matrix records power levels as state events in the room's own history,[^matrix] ECAC puts policies in the same log as everything else,[^ecac] and localfirst/auth records membership and roles as "signed and hash-chained actions".[^lfauth]
- **Repositories:** gittuf's root of trust and rule files live in the repository,[^gittuf-policy] Radicle's identity document names a repository's delegates and their threshold,[^radicle] and TUF chains root versions, each signed by a threshold of the keys in the one before.[^tuf]
- **Forges and distributions:** GitHub uses "the version of CODEOWNERS from the base branch of the pull request",[^codeowners] and a Debian Maintainer may upload a package only if its most recent version "includes the field DM-Upload-Allowed: yes".[^debian]
- **Governance documents:** Brocco's dual-CRDT design keeps trust rules in a Trust CRDT whose changes, under majority endorsement, need the approval of "the trustees defined by that same configuration".[^dual]

- **Version control, proposed:** Monotone's developers proposed keeping trust rules on a policy branch whose own rules decide its heads, and found that the obvious fixed point lets one of two equal admins take over.[^mtn-rfc] By our reading of a later message, it was still a proposal in 2007.[^mtn-shipped]

## What it assumes

- **A root the policy starts from,** such as gittuf's first root keys, which "must be distributed using out-of-band mechanisms or rely on trust-on-first-use (TOFU)",[^gittuf-root] or TUF's, which the client "MUST ship with".[^tuf-root]
- **An order, or a rule for concurrent policy changes.** gittuf's log is meant to be linear, though a privileged attacker may fork it;[^gittuf-sync] ACGreGate intersects concurrent changes,[^acg-p7] and Rault's thesis resolves them per site and right.[^rault-conflict]

## Where it stops holding

- **Concurrent policy changes** need a rule of their own, and [mutual revocation](problem-mutual-revocation.md) is the case no rule settles fairly from the history alone.
- **Old authorities can fork the policy.** Brocco notes that "historical trustee sets retain the ability to produce alternative governance histories".[^dual-forks]

## Connections

- **Builds on** [Hash-linked history](concept-hash-linked-history.md): Our reading: where the history is hash-linked, as in gittuf, Matrix, ECAC and localfirst/auth, putting policy changes in it beside data changes fixes which policy each change was made under. Other systems get the order they need in other ways.

[^gittuf-intro]: [gittuf design document](publication-gittuf-design.md), "Introduction".

[^gittuf-policy]: [gittuf design document](publication-gittuf-design.md), "gittuf Design" and "gittuf Policy".

[^gittuf-root]: [gittuf design document](publication-gittuf-design.md), "gittuf Policy", "Root of Trust".

[^wobber]: [Policy-based Access Control for Weakly Consistent Replication](publication-policy-based-access-control-for-weakly-consistent-replication.md), Section 3.4.1, "External representation", and Section 3.5, p. 7.

[^acg]: [ACGreGate](publication-acgregate.md), Section 3.1, p. 6, and Section 3.1, "Conflict Resolution", p. 7.

[^acg-p7]: [ACGreGate](publication-acgregate.md), Section 3.1, "Conflict Resolution", and Section 3.2, p. 7.

[^rault]: [Access control mechanisms for collaborative systems without central authority](publication-access-control-without-central-authority.md), Section 1.2, "Contributions", p. 7, and Chapter 3, p. 29.

[^rault-conflict]: [Access control mechanisms for collaborative systems without central authority](publication-access-control-without-central-authority.md), Section 3.4.1, p. 39.

[^matrix]: [Matrix room version 12](publication-matrix-room-version-12.md), "Authorisation rules", the paragraphs before the numbered rules, and rule 10.

[^ecac]: [To the Best of Knowledge and Belief](publication-eventually-consistent-access-control.md), Section 2, "Matrix Fundamentals", p. 3, and Section 4.2, p. 7.

[^lfauth]: [localfirst/auth](publication-localfirst-auth.md), "How it works".

[^radicle]: [Radicle Protocol Guide](publication-radicle-protocol-guide.md), "Repositories", "Identity Document".

[^tuf]: [The Update Framework specification](publication-the-update-framework.md), §5.3, "Update the root role", step 4, and §6.1, "Key management and migration".

[^codeowners]: [About code owners](publication-github-code-owners.md), "CODEOWNERS and forks".

[^debian]: [General Resolution: Endorse the concept of Debian Maintainers](publication-debian-maintainers-resolution.md), "Text", the policy for the archive.

[^dual]: [A Dual-CRDT Architecture for Decentralized Trust Governance and Evolution](publication-dual-crdt-trust-governance.md), Section 5.2, "Governance Approval", p. 8.

[^dual-forks]: [A Dual-CRDT Architecture for Decentralized Trust Governance and Evolution](publication-dual-crdt-trust-governance.md), Section 6.3, "Governance History Forks", p. 11.

[^tuf-root]: [The Update Framework specification](publication-the-update-framework.md), §2.1.1, "Root role".

[^gittuf-sync]: [gittuf design document](publication-gittuf-design.md), "Tracking Repository Activity", "Reference State Log (RSL)", and "Syncing gittuf References".

[^mtn-rfc]: [Monotone's versioned policy RFC](publication-monotone-versioned-policy-rfc.md), msg00140, "The problem".

[^mtn-shipped]: [Monotone's versioned policy RFC](publication-monotone-versioned-policy-rfc.md), "Whether it shipped", msg00151.
