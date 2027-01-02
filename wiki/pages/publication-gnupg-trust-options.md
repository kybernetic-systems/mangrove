---
description: GnuPG's options for the web of trust, TOFU, certification levels, chain depth and revokers
aliases:
  - GnuPG trust models
  - Web of trust
  - Trust on first use
  - TOFU
url: https://www.gnupg.org/documentation/manuals/gnupg/GPG-Configuration-Options.html
---

# GnuPG's options on trust

Two sections of the GnuPG manual, §4.2.1 on how to change gpg's configuration and §4.2.6 on its [esoteric options](https://www.gnupg.org/documentation/manuals/gnupg/GPG-Esoteric-Options.html), set how GnuPG decides which keys are valid: which trust model it follows, how many fully or marginally trusted introducers make a key valid, how long a chain of certifications may be, and whether it trusts keys on first use.[^trust-model][^completes][^marginals][^depth] Each user's GnuPG works validity out for itself, from a trust database in a local file.[^trustdb] The copies give no date, version or authors.

We read copies of both pages on 2027-01-02.

## Trust models

`--trust-model` chooses how validity is worked out:[^trust-model]

- **pgp:** "the Web of Trust combined with trust signatures as used in PGP 5.x and later", and "the default trust model when creating a new trust database".
- **direct:** "Key validity is set directly by the user and not calculated via the Web of Trust".
- **always:** skips validation, but "still does not allow the use of expired, revoked, or disabled keys".
- **tofu** and **tofu+pgp:** trust on first use, alone or combined with the web of trust.

Owner trust values "indicate how you trust the owner of the key to sign other keys".[^trust-model] Our reading: GnuPG keeps two kinds of trust apart. Validity says whether a key belongs to the person it names, and owner trust says whether you trust that person to vouch for other keys.

## How the web of trust makes a key valid

- `--completes-needed` is the "Number of completely trusted users to introduce a new key signer (defaults to 1)",[^completes] and `--marginals-needed` the same for marginally trusted users, defaulting to 3.[^marginals]
- `--max-cert-depth` is the "Maximum depth of a certification chain (default is 5)".[^depth]
- A key signature claims a level of checking from 0 to 3, and what the levels mean is the signer's call: "it is up to you to decide just what "casual" and "extensive" mean to you".[^cert-level] `--min-cert-level` "Defaults to 2, which disregards level 1 signatures".[^min-cert-level]
- `--trusted-key` treats a key "as trustworthy as one of your own secret keys".[^trusted-key]

Our reading: by default one fully trusted introducer, or three marginally trusted ones, make a key valid, within five steps of the user's own keys. The pages give the numbers, not the algorithm that combines them.

## Trust on first use

- "the first time a key is seen, it is memorized", and if another key shows up with the same email address, "both keys are marked as suspect".[^tofu]
- "TOFU offers significantly weaker security guarantees. In particular, TOFU only helps ensure consistency".[^tofu]
- It exists because "anecdotal evidence suggests that even security-conscious users rarely take the time to do this thoroughly and instead rely on an ad-hoc TOFU process".[^tofu]
- tofu+pgp takes the maximum of the two models' trust levels, in the order "unknown < undefined < marginal < fully < ultimate < expired < never".[^tofu-pgp] Our reading: "never" sits above every positive level, so a "never" from either model overrides positive trust from the other.

## Local trust, defaults and revokers

- "When creating a new key the ownertrust of the new key is set to ultimate", unless `--no-auto-trust-new-key` is given.[^new-key]
- `--add-desig-revoker` names a key that may revoke newly created keys, and "Designated revokers are marked on the key as non-revocable."[^desig-revoker]
- `--auto-key-retrieve`, which fetches missing keys to check signatures, is off by default.[^auto-retrieve] Keyserver searches can include revoked keys, but "most keyservers do not have cryptographic verification of key revocations".[^include-revoked]
- `--assert-signer` makes gpg exit 0 "if and only if a signature has been encountered, is valid, and the key matches one of the fingerprints given by this option".[^assert-signer]

Our reading: fetching a key makes it available, not valid.

## Time

"GnuPG normally checks that the timestamps associated with keys and signatures have plausible values. However, sometimes a signature seems to be older than the key due to clock problems."[^time-conflict] Our reading: GnuPG judges timestamps against the verifier's own clock.

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** a trust model each user picks and works out locally.
- **Endorsements:** thresholds of fully and marginally trusted introducers.
- **Delegation:** owner trust in introducers, kept apart from validity, with a limit on chain depth.
- **Revoking trust:** designated revokers, and "never" overriding positive trust.
- **Defaults:** one full or three marginal introducers, depth 5, ultimate trust in your own new keys, and no automatic fetching.
- **Assumptions:** each verifier's own clock, and users who actually sign keys.

[^trust-model]: §4.2.1, "How to change the configuration", `--trust-model`.

[^completes]: §4.2.1, "How to change the configuration", `--completes-needed`.

[^marginals]: §4.2.1, "How to change the configuration", `--marginals-needed`.

[^depth]: §4.2.1, "How to change the configuration", `--max-cert-depth`.

[^cert-level]: §4.2.1, "How to change the configuration", `--default-cert-level`.

[^min-cert-level]: §4.2.1, "How to change the configuration", `--min-cert-level`.

[^trusted-key]: §4.2.1, "How to change the configuration", `--trusted-key`.

[^tofu]: §4.2.1, "How to change the configuration", `--trust-model`, "tofu".

[^tofu-pgp]: §4.2.1, "How to change the configuration", `--trust-model`, "tofu+pgp".

[^trustdb]: §4.2.1, "How to change the configuration", `--trustdb-name`.

[^new-key]: §4.2.6, "Doing things one usually doesn't want to do", `--no-auto-trust-new-key`.

[^desig-revoker]: §4.2.1, "How to change the configuration", `--add-desig-revoker`.

[^auto-retrieve]: §4.2.1, "How to change the configuration", `--auto-key-retrieve`.

[^include-revoked]: §4.2.1, "How to change the configuration", `--keyserver-options`, `include-revoked`.

[^assert-signer]: §4.2.1, "How to change the configuration", `--assert-signer`.

[^time-conflict]: §4.2.6, "Doing things one usually doesn't want to do", `--ignore-time-conflict`.
