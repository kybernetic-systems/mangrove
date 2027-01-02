---
description: The OpenPGP standard's key signatures, trust signatures with depth and scope, and revocations
aliases:
  - RFC 4880
  - OpenPGP
  - Trust signature
  - Designated revoker
url: https://www.rfc-editor.org/rfc/rfc4880
authors:
  - Jon Callas
  - Lutz Donnerhacke
  - Hal Finney
  - David Shaw
  - Rodney Thayer
year: 2007
---

# OpenPGP Message Format

RFC 4880, "OpenPGP Message Format", by Jon Callas, Lutz Donnerhacke, Hal Finney, David Shaw and Rodney Thayer, specifies the packets OpenPGP uses to sign, encrypt and manage keys. For trust, it defines signatures on keys whose weight the receiver judges,[^s5-2-1] trust signatures that make a key an introducer to a given depth within a scope set by a regular expression,[^s5-2-3-13][^s5-2-3-14] and revocations that only the key or a revoker it named can make.[^s11-1] A user's trust in introducers stays in their own keyring.[^s5-10] The IETF published it as a Standards Track RFC in November 2007.

We read the RFC Editor's plain-text copy on 2027-01-02: section 5.2 on signatures and 5.10 on trust packets in full, with sections 3.5, 8, 11.1 and 14.

## The receiver decides

- "Because OpenPGP places final authority for validity upon the receiver of a signature, it may be that one signer's casual act might be more rigorous than some other authority's positive act."[^s5-2-1]
- In a certification, "the signer is testifying to his or her belief that this public key belongs to the user identified by this User ID".[^s11-1]

How to combine certifications into validity is left to implementations, such as [GnuPG's options on trust](publication-gnupg-trust-options.md).

## Trust signatures: depth and scope

- A trust signature's signer "asserts that the key is not only valid but also trustworthy at the specified level". "Level 0 has the same meaning as an ordinary validity signature", and "Generally, a level n trust signature asserts that a key is trusted to issue level n-1 trust signatures."[^s5-2-3-13]
- Its amount runs from 0 to 255: "values less than 120 indicate partial trust and values of 120 or greater indicate complete trust".[^s5-2-3-13]
- A Regular Expression subpacket is "Used in conjunction with trust Signature packets (of level > 0) to limit the scope of trust that is extended."[^s5-2-3-14]
- When a subpacket is "marked critical but is unknown to the evaluating software, the evaluator SHOULD consider the signature to be in error".[^s5-2-3-1]

Our reading: depth drops by one at each step, so the first signer sets how far trust can travel. The scope limits whose names an introducer may vouch for, not what the keys it introduces may sign, and a critical scope makes software that doesn't recognize it treat the signature as in error rather than widen the trust, though software that recognizes it without implementing it isn't bound. The RFC doesn't say how scopes combine along a chain.

## Signatures on signatures

A Third-Party Confirmation signature "is a signature over some other OpenPGP Signature packet(s). It is analogous to a notary seal on the signed data."[^s5-2-1] Our reading: co-signatures can be expressed, but the RFC defines no threshold over them.

## Local and published trust

- The Trust packet "is used only within keyrings and is not normally exported", and records "the user's specifications of which key holders are trustworthy introducers".[^s5-10]
- A non-exportable certification marks "a key as valid within that user's implementation only".[^s5-2-3-11]

## Revocation

- "Revocation signatures are only accepted if they are issued by the key itself, or by a key that is authorized to issue revocations via a Revocation Key subpacket in a self-signature by the top-level key."[^s11-1]
- "A revoked certification is no longer a part of validity calculations."[^s5-2-3-23]
- **The reason decides the past:** "If a key has been revoked because of a compromise, all signatures created by that key are suspect. However, if it was merely superseded or retired, old signatures are still valid."[^s5-2-3-23]
- "Signatures that are not revocable have any later revocation signatures ignored".[^s5-2-3-12]

## Time

A signature's creation time "MUST be present in the hashed area".[^s5-2-3-4] Our reading: every time in OpenPGP is set by the signer, and nothing in the RFC checks it, so anyone holding a key can date a signature before that key's revocation. Treating every signature as suspect after a compromise is the only defence the RFC gives, though it doesn't give back-dating as the reason.

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** the receiver as final authority.
- **Endorsements:** signatures over signatures, with no thresholds.
- **Delegation:** trust signatures whose depth drops at each step, narrowed by regular expressions, with critical scopes that fail closed in software that doesn't know them.
- **Revoking trust:** who may revoke, reasons that decide what happens to old signatures, and creation times the signer sets.
- **Defaults:** trust in introducers kept local.
- **Assumptions:** "It is assumed that the private key portion of a public-private key pair is controlled and secured by the proper party or parties."[^s14]

[^s5-2-1]: Section 5.2.1, "Signature Types".

[^s5-2-3-1]: Section 5.2.3.1, "Signature Subpacket Specification".

[^s5-2-3-4]: Section 5.2.3.4, "Signature Creation Time".

[^s5-2-3-11]: Section 5.2.3.11, "Exportable Certification".

[^s5-2-3-12]: Section 5.2.3.12, "Revocable".

[^s5-2-3-13]: Section 5.2.3.13, "Trust Signature".

[^s5-2-3-14]: Section 5.2.3.14, "Regular Expression".

[^s5-2-3-23]: Section 5.2.3.23, "Reason for Revocation".

[^s5-10]: Section 5.10, "Trust Packet (Tag 12)".

[^s11-1]: Section 11.1, "Transferable Public Keys".

[^s14]: Section 14, "Security Considerations".
