---
description: Owners, not Mangrove, are responsible for the security of the information they own
date: 2026-12-25
deciders:
  - Aadit Shah
aliases:
  - Information security
  - ISMS
  - Revoking access
---

# Make owners responsible for their information's security

The owner of data or a system is responsible for its security, including what someone keeps after losing access, backups, and keeping admin access. Mangrove provides the means to share and govern information, and owners run their own information security management.

## Context

Everyone keeps their own copy of what's shared with them. Once data is on someone else's device, Mangrove can't take it back. Claude asked how much the terms a copy came with are worth, and what should happen when someone loses access. The answer is recorded in [#67](https://github.com/kybernetic-systems/mangrove/issues/67).

## Options

1. **Mangrove enforces the terms a copy came with,** even on other people's devices.
   - Pros: owners could rely on Mangrove to protect their information.
   - Cons: a device's owner controls what runs on it, so the terms can't be guaranteed there. Mangrove would be answerable for information it doesn't control.
2. **Owners are responsible,** through an information security management system of their own, which they may have certified, for example to ISO/IEC 27001.
   - Pros: responsibility lies with whoever controls the information.
   - Cons: an owner who loses every copy, or every device with admin access, loses the data or control of it, and Mangrove can't recover either.

## Decision

Option 2. Owners control their own information systems, so managing their information, and its security, is their responsibility.

## Consequences

- When someone loses access, making sure they have no continued access to old data and receive no new data is the owner's responsibility, through their own information security management. It isn't Mangrove's concern.
- Owners keep their own backups, and make sure admin access isn't lost with one person's devices.
- Kybernetic Systems could offer, for a fee, to set up a company's information management and information security management systems, without becoming responsible for the company's information.
- How fine-grained access is, and how identities are revoked, are researched in [#64](https://github.com/kybernetic-systems/mangrove/issues/64) and [#66](https://github.com/kybernetic-systems/mangrove/issues/66).
