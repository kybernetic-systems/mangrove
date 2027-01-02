---
description: SPKI's theory of authorization certificates, delegation chains, k-of-n subjects and revocation
aliases:
  - RFC 2693
  - SPKI
  - SPKI/SDSI
  - 5-tuple reduction
  - Threshold subject
url: https://www.rfc-editor.org/rfc/rfc2693
authors:
  - Carl Ellison
  - Bill Frantz
  - Butler Lampson
  - Ron Rivest
  - Brian Thomas
  - Tatu Ylonen
year: 1999
---

# SPKI Certificate Theory

"SPKI Certificate Theory", RFC 2693, by Carl Ellison, Bill Frantz, Butler Lampson, Ron Rivest, Brian Thomas and Tatu Ylonen, argues that a certificate's job is to say what a key may do, not whose name it carries. It computes an authorization from a chain of certificates, each passing on all or part of its issuer's authority, so that the scope and the validity period narrow along the chain.[^abstract][^s3][^s1-1][^s6-3] It also covers subjects that need k of n keys to agree, and revocation designed so that the outcome of every check is deterministic.[^s1-1][^s5-1] It was published as an Experimental RFC in September 1999.[^header]

We read a plain-text copy of the RFC on 2027-01-02.

## Authorization, not identity

Applications decide about keyholders on some fact other than a name: "If a name functions at all for security purposes, it is as an index into some database (or human memory) of that other information."[^s2-4] So an SPKI certificate maps an authorization straight to a key, and a name is needed only for logs or for finding someone afterwards, since "a subversion of this mapping does not permit the attacker to defeat the access control."[^s3-3] A public key already serves as a globally unique identifier for its keyholder.[^s2-7]

## ACLs, certificates and 5-tuples

Power starts at an ACL, a list of entries that the owner of the resource holds locally. An ACL entry has no issuer and isn't signed, because "the ACL is the source of that power", while a certificate "communicates power from its issuer to its subject".[^s1-1] An ACL entry "is never communicated and therefore does not need to be standardized."[^s3-4]

Every credential is translated into a 5-tuple of issuer, subject, delegation flag, authorization and validity dates.[^s6-1] Two 5-tuples combine into one:

    <I1,S1,D1,A1,V1> + <I2,S2,D2,A2,V2>  yields  <I1,S2,D2,AIntersect(A1,A2),VIntersect(V1,V2)>

This works only when "S1 = I2", "D1 = TRUE", and both intersections succeed.[^s6-3] The prover supplies the certificates in order: "All reduction operations are in the order provided by the prover."[^s6-3-4] A verifier can also publish the result of a reduction as a certificate it signs itself, a Certificate Result Certificate.[^s6-6]

## Delegation

An authorization certificate lets someone pass an authority on "without bothering the owner of the resource(s) involved."[^s4] The working group considered no control, a boolean or a maximum depth, and chose the boolean: a subject may exercise what it's granted and, "if delegation is TRUE, may also delegate that permission or some subset of it to others."[^s4-1-4]

- **Against a maximum depth:** "One can always need to go one more level down", and a depth limit doesn't curb spread, because "there is no control on the width of the delegation tree".[^s4-1-4]
- **For no control:** a keyholder who can't delegate can lend out its private key or run a signing proxy, so "the attempt to restrict the permission to delegate is ineffective".[^s4-1-1] The group kept the flag anyway.[^s4-1-4]
- **Control is spread out:** in the RFC's firewall example, the firewall's ACL holds one entry, and control over the certificates below it "(via their issuance and revocation) is distributed and need not show up in that one firewall".[^s4-3]

## How scope narrows

An authorization is a list whose meaning the application defines. "Two authorizations intersect by matching, element for element", so "additional elements of a list must restrict the permission granted." Special forms stand for sets, prefixes and ranges, and with them "AIntersect() is normal set intersection".[^s6-3-1] Validity periods narrow the same way, from the later start to the earlier end.[^s6-3-2]

A certificate doesn't say how separate permissions combine. When a verifier needs several together, it reduces a chain for each: "The fact that these three kinds of permission are treated as if ANDed is derived from the logic of the code that interprets the permissions and is not expressed in the certificate."[^s6-5-7]

## Threshold subjects

A subject can be k of n other subjects: "K of those subordinate Subjects must agree (by delegating their shares along to the same object or key) for that power to be passed along."[^s1-1] In the reduction, K of the subordinate chains must reach the same subject, and "those K tuples are validity-, authorization- and delegation- intersected to yield the single tuple".[^s6-3-3] A subject can also be "the hash of an object".[^s6-1]

The RFC's main use of thresholds is to keep root keys fault-tolerant in ACLs. Its example grants normal authorizations to 3 of 7 keys and the right to edit the ACL to 5 of 7, so the keys can "elect new members to that set and retire old members", and it observes that "An ACL needs to be access-controlled itself."[^s7-7]

## Validity and revocation

- **Wandering revocation lists are ruled out.** A list that spreads until it meets the certificate makes the result "at least timing dependent", and "an adversary can prevent revocation of a given certificate by preventing the delivery of new CRLs." SPKI rules such lists out, so "Every authorization computation is deterministic".[^s5-1]
- **Timed revocation lists** are allowed: the certificate names who signs its list, each list carries validity dates, and "one may not issue a new CRL to take effect before the expiration of the CRL currently deployed." The list becomes "a completion of the certificate, rather than a message to the world announcing a change of mind."[^s5-2]
- **How long a revocation takes** is chosen by asking "How long are you willing to let the world believe and act on a statement you know to be false?"[^s5-4]
- **A key is never declared bad:** "one does not declare a key to be bad but rather stops empowering it and instead empowers some other key".[^s7]

The RFC records Rivest's objection without adopting it: the verifier takes the risk, so "the decision is the verifier's in the end".[^s5-7-2]

## What it assumes

- 5-tuples are "assumed to be held in trusted memory so that it doesn't need a digital signature for integrity."[^s6-1]
- Intersecting validity periods assumes "daytimes are expressed in a monotonic form".[^s6-3-2]
- Revocation lists and revalidations come from "some entity that is on-line".[^s7-6]

Our reading: the RFC judges an authorization when an access is attempted, against the verifier's clock. It doesn't discuss signed statements checked long after they were made, what happens to actions taken under a certificate later revoked, or back-dated statements.

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** a local ACL as the root of each verifier's trust, and authorizations that narrow by intersection.
- **Endorsements:** k-of-n threshold subjects.
- **Delegation:** the delegation flag, narrowing along a chain, and the rights to edit an ACL.
- **Revoking trust:** deterministic, timed revocation, and replacing a key by no longer empowering it.
- **Assumptions:** the verifier's clock, a trusted verifier, and online checks.

[^header]: The RFC's header.

[^abstract]: Abstract.

[^s1-1]: Section 1.1, "Glossary", the entries for ACL, CERTIFICATE and THRESHOLD SUBJECT.

[^s2-4]: Section 2.4, "Rethinking Global Names".

[^s2-7]: Section 2.7, "Sources of Global Identifiers".

[^s3]: Section 3, "Authorization".

[^s3-3]: Section 3.3, "SPKI Certificates".

[^s3-4]: Section 3.4, "ACL Entries".

[^s4]: Section 4, "Delegation".

[^s4-1-1]: Section 4.1.1, "No control".

[^s4-1-4]: Section 4.1.4, "The choice: boolean".

[^s4-3]: Section 4.3, "Delegation of Authorization vs. ACLs".

[^s5-1]: Section 5.1, "Anti-matter CRLs".

[^s5-2]: Section 5.2, "Timed CRLs".

[^s5-4]: Section 5.4, "Setting the Validity Interval".

[^s5-7-2]: Section 5.7.2, "Rivest's Reversal of the CRL Logic".

[^s6-1]: Section 6.1, "5-tuple Defined".

[^s6-3]: Section 6.3, "5-tuple Reduction Rules".

[^s6-3-1]: Section 6.3.1, "AIntersect".

[^s6-3-2]: Section 6.3.2, "VIntersect".

[^s6-3-3]: Section 6.3.3, "Threshold Subjects".

[^s6-3-4]: Section 6.3.4, "Certificate Path Discovery".

[^s6-5-7]: Section 6.5.7, "SSL".

[^s6-6]: Section 6.6, "Certificate Result Certificates".

[^s7]: Section 7, "Key Management".

[^s7-6]: Section 7.6, "Key Revocation Service".

[^s7-7]: Section 7.7, "Threshold ACL Subjects".
