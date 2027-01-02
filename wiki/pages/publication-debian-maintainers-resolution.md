---
description: Debian's 2007 resolution letting non-developers upload packages that opt in, via a keyring
aliases:
  - Debian Maintainers
  - DM-Upload-Allowed
url: https://www.debian.org/vote/2007/vote_003
authors:
  - Debian
year: 2007
---

# General Resolution: Endorse the concept of Debian Maintainers

"General Resolution: Endorse the concept of Debian Maintainers" is a vote of the Debian project that set up a second tier of uploaders, "Debian Maintainers with limited access".[^text] A maintainer's key joins a new keyring once a developer has signed it and at least one developer advocates for them, and the archive then accepts their uploads only for packages whose latest version opts in and lists them.[^inclusion][^archive] A developer who keeps advocating people who have to be removed can lose the right to advocate.[^advocates] It was voted on in July and August 2007, and passed.[^outcome]

We read a text copy of the web page on 2027-01-02.

## Who gets upload rights

An applicant joins the keyring when they accept Debian's social contract and policies, provide "a valid gpg key, signed by a Debian developer (and preferably connected to the web of trust by multiple paths)", and "at least one Debian developer (preferably more) is willing to advocate the applicant's inclusion".[^inclusion] Advocacy "should only come after seeing the individual working effectively within Debian, both technically and socially", and is posted publicly.[^advocates]

Our reading: both endorsements vouch for a person, not for any one change.

## Rights scoped to packages

The archive accepts an upload signed by a key in the keyring only if, among other conditions, "none of the uploaded packages are NEW", "none of the packages are being taken over from other source packages", and "the most recent version of the package uploaded to unstable or experimental includes the field DM-Upload-Allowed: yes in the source section of its control file" and "lists the uploader in the Maintainer: or Uploaders: fields (ie, non-developer maintainers cannot NMU or hijack packages)".[^archive]

Our reading: the keyring makes someone eligible, and each package says in its own latest version who may change it, so the scope is data kept in the thing being changed. Maintainers can't upload on someone else's behalf, so they can't pass their rights on.

## Removal and accountability

- Someone is removed when "the individual has not annually reconfirmed their interest", when "multiple Debian developers have requested the individual's removal for good reason", or when the account managers ask.[^removal]
- "If a developer repeatedly advocates individuals who cause problems and need to be removed, the Debian Maintainer Keyring team may stop accepting advocacy from that developer."[^advocates]

The resolution doesn't say what happens to uploads made before a removal.[^removal] Our reading: trust lapses unless renewed, and getting in takes one advocate, while removal on others' request takes several developers or the account managers; removal also follows when a maintainer doesn't reconfirm each year.[^removal]

## The keyring

The keyring is maintained by a team, "packaged for Debian and regularly uploaded to unstable".[^keyring] Our reading: the list of trusted keys is itself versioned and distributed through the archive it governs.

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** eligibility from a keyring, and each package's latest version stating who may change it.
- **Endorsements:** key signatures and advocacy that vouch for a person, with advocates accountable for whom they endorse.
- **Delegation:** rights that can't be passed on, and a trust list distributed as a package.
- **Revoking trust:** annual reconfirmation, and removal on request by several developers.
- **Defaults:** a new maintainer can upload nothing until a package opts them in.
- **Assumptions:** one archive that checks every upload, and a latest version of each package.

[^text]: "Text", the resolution's opening sentence.

[^inclusion]: "Text", the policy for inclusion in the keyring.

[^advocates]: "Text", the policy for developers who advocate.

[^archive]: "Text", the policy for the archive.

[^removal]: "Text", the policy for removals.

[^keyring]: "Text", on the keyring and its team.

[^outcome]: "Time Line" and "Outcome".
