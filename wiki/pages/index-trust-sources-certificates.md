---
description: Sources on certificates, webs of trust, signed repositories and how projects accept patches
---

# Sources on certificates, repositories and projects

This index lists the sources read for trust in peer-to-peer systems that come from certificates and keys, signed repositories, and open-source projects, grouped by field.

## Pages

### Certificates and trust management

- [SPKI Certificate Theory](publication-spki-certificate-theory.md) — SPKI's theory of authorization certificates, delegation chains, k-of-n subjects and revocation
- [Decentralized Trust Management](publication-decentralized-trust-management.md) — PolicyMaker: trust management as its own problem, with keys bound to actions under local policy
- [Design of a Role-based Trust-management Framework](publication-role-based-trust-management.md) — RT: role-based trust management with linked roles, intersections and thresholds as Datalog
- [Postulates for Revocation Schemes](publication-postulates-for-revocation-schemes.md) — Cramer and Casini's postulates for revoking delegated rights, and a framework that meets all four
- [Nonmonotonic Trust Management for P2P Applications](publication-nonmonotonic-trust-management.md) — RT⊖: role-based trust management with negation-in-context, under the well-founded semantics
- [Can We Eliminate Certificate Revocation Lists?](publication-can-we-eliminate-certificate-revocation-lists.md) — Rivest's argument that verifiers, not issuers, should decide how fresh certificates must be

### Webs of trust

- [OpenPGP Message Format](publication-openpgp-message-format.md) — The OpenPGP standard's key signatures, trust signatures with depth and scope, and revocations
- [GnuPG's options on trust](publication-gnupg-trust-options.md) — GnuPG's options for the web of trust, TOFU, certification levels, chain depth and revokers
- [Attack-resistant trust metrics for public key certification](publication-attack-resistant-trust-metrics.md) — Trust metrics over certificate graphs, the bound on attacks, and a max-flow metric that meets it

### Signed repositories and updates

- [gittuf design document](publication-gittuf-design.md) — gittuf's design for verifiable write policies on Git refs and files, with thresholds and delegation
- [The Update Framework specification](publication-the-update-framework.md) — The TUF spec, with roles, key thresholds, scoped delegations, chained root rotation and freshness
- [Radicle Protocol Guide](publication-radicle-protocol-guide.md) — How Radicle replicates and verifies Git repositories, with delegates, thresholds and seeding
- [Monotone manual](publication-monotone-manual.md) — Monotone's manual on signed certs and per-user hooks that decide which signers to trust for what
- [Monotone's versioned policy RFC](publication-monotone-versioned-policy-rfc.md) — A 2006 Monotone thread on versioning trust rules in a policy branch that decides its own heads

### Open-source projects

- [About protected branches](publication-github-protected-branches.md) — GitHub's docs on protecting branches with required approvals, signed commits and bypass lists
- [About code owners](publication-github-code-owners.md) — GitHub's docs on CODEOWNERS, which names owners by file path to review or approve changes
- [Gerrit Code Review: Review Labels](publication-gerrit-review-labels.md) — Gerrit's docs on review labels, vote ranges, label inheritance and votes kept on new patch sets
- [Submitting patches to the Linux kernel](publication-linux-submitting-patches.md) — The Linux kernel's guide to submitting patches, with sign-offs, endorsement tags and maintainers
- [General Resolution: Endorse the concept of Debian Maintainers](publication-debian-maintainers-resolution.md) — Debian's 2007 resolution letting non-developers upload packages that opt in, via a keyring
