---
description: Accepting a change or key only when k of a named set of people sign or approve it
aliases:
  - k-of-n approval
  - Threshold signatures
  - Quorum approval
  - Required reviews
  - Multisignature
  - Threshold subject
---

# Threshold endorsement

With a threshold endorsement, a change, a key or a new policy counts only when at least k of a named set of n people have signed or approved it, so, when k is at least two, no single person or stolen key can make it count alone. SPKI puts it as "K of those subordinate Subjects must agree",[^spki-s1] and TUF as "All roles can use one or more keys and require a threshold of signatures".[^tuf-s2] It turns up in certificate theory, software update systems, version control and open-source projects.

## Where it's used

- **Certificates and policies:** SPKI's threshold subjects,[^spki-s1] PolicyMaker's authority structures such as "at least three of the following eight keys",[^pm] and RT's role products, since "using intersections alone cannot express the policy that A says that an entity has attribute R if two different entities having attribute R1 says so".[^rt]
- **Software and repositories:** TUF thresholds for every role,[^tuf-s2] gittuf's rules that give protected refs and files to a threshold of people,[^gittuf-example] and Radicle, where a commit that a threshold of delegates have pushed "is recognized as the authoritative, canonical state of the repository".[^radicle]
- **Forges and projects:** GitHub can "require that all pull requests receive a specific number of approving reviews",[^gh-reviews] and for code owners "an approval from any of the owners is sufficient".[^gh-owners]
- **Version control:** Monotone's example trust hook requires a branch cert to be "signed by two or more trusted keys", which is how an extra reviewer's approval counts.[^monotone]
- **Keys:** GnuPG's defaults need one completely trusted or three marginally trusted users "to introduce a new key signer".[^gnupg-c][^gnupg-m]
- **Replicated governance:** Brocco's dual-CRDT design accepts deltas with one endorsement, "a majority of the currently trusted identities", or "all currently trusted identities".[^dual]

## What it assumes

- **Each signer counts once.** TUF counts each key once: "each KEY MUST only contribute one SIGNATURE".[^tuf-s5] gittuf goes further and counts each person once: "a principal must only be counted once even if they sign multiple times using different keys".[^gittuf-signers]
- **A known set to count from,** such as a role's keys, a repository's delegates, or the currently trusted identities.[^dual]
- **Signers who are independent.** Levien and Aiken measure a trust metric by whether there are "really multiple independent sources of certification".[^levien]

## Where it stops holding

- **When the approved thing changes.** An approval counts for the change that was approved, and forges can dismiss it when the change moves on, as [approval bound to the reviewed state](concept-approval-bound-to-reviewed-state.md) describes.
- **When one person holds several identities.** A threshold of keys is only as strong as the rule that counts each person once.[^gittuf-signers]

## Not yet read

- **Torres-Arias and others' in-toto** (USENIX Security 2019), in which a signed layout says who may perform each step of a supply chain, and a step can require a threshold of signed records naming artifact hashes. A review on 2027-01-02 named it as endorsement by hash within a role's scope. Set aside because the reading reached its limit.

## Connections

- **Has been combined with** [Attenuated delegation](concept-attenuated-delegation.md): SPKI intersects the K chains that meet a threshold, "validity-, authorization- and delegation- intersected to yield the single tuple", so a threshold grants only what every counted chain allows.[^spki-s6]

[^spki-s1]: [SPKI Certificate Theory](publication-spki-certificate-theory.md), Section 1.1, "Glossary", the entries for ACL, CERTIFICATE and THRESHOLD SUBJECT.

[^spki-s6]: [SPKI Certificate Theory](publication-spki-certificate-theory.md), Section 6.3.3, "Threshold Subjects".

[^tuf-s2]: [The Update Framework specification](publication-the-update-framework.md), §2.1, "Roles and PKI".

[^tuf-s5]: [The Update Framework specification](publication-the-update-framework.md), §5.3, "Update the root role", step 4.

[^pm]: [Decentralized Trust Management](publication-decentralized-trust-management.md), Section 2.2, "The PolicyMaker Language", p. 168.

[^rt]: [Design of a Role-based Trust-management Framework](publication-role-based-trust-management.md), Section 5, p. 10.

[^gittuf-example]: [gittuf design document](publication-gittuf-design.md), "gittuf Policy", "Example gittuf Policy".

[^gittuf-signers]: [gittuf design document](publication-gittuf-design.md), "Verification Workflow", "Identifying Authorized Signers for Protected Namespaces".

[^radicle]: [Radicle Protocol Guide](publication-radicle-protocol-guide.md), "Trust through Self-Certification", "Canonical Branches".

[^gh-reviews]: [About protected branches](publication-github-protected-branches.md), "Require pull request reviews before merging".

[^gh-owners]: [About code owners](publication-github-code-owners.md), "CODEOWNERS and branch protection".

[^gnupg-c]: [GnuPG's options on trust](publication-gnupg-trust-options.md), §4.2.1, "How to change the configuration", `--completes-needed`.

[^gnupg-m]: [GnuPG's options on trust](publication-gnupg-trust-options.md), §4.2.1, "How to change the configuration", `--marginals-needed`.

[^dual]: [A Dual-CRDT Architecture for Decentralized Trust Governance and Evolution](publication-dual-crdt-trust-governance.md), Section 4.2, "Endorsement Modes", p. 5.

[^levien]: [Attack-resistant trust metrics for public key certification](publication-attack-resistant-trust-metrics.md), Section 1, "Introduction", with Figure 1.

[^monotone]: [Monotone manual](publication-monotone-manual.md), Section 6.1.6, "Trust Evaluation Hooks".
