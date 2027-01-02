---
description: Rivest's argument that verifiers, not issuers, should decide how fresh certificates must be
aliases:
  - Can We Eliminate Certificate Revocation Lists?
  - Recency requirements
  - Suicide note
  - Certificate of health
url: https://doi.org/10.1007/BFb0055482
authors:
  - Ronald L. Rivest
year: 1998
---

# Can We Eliminate Certificate Revocation Lists?

"Can We Eliminate Certificate Revocation Lists?", by Ronald L. Rivest, argues that the party accepting a signed message, not the certificate's issuer, should decide how recent the evidence must be. On that view, periodically issued revocation lists are the wrong tool. It proposes building certificate infrastructure out of positive statements only: certificates issued again when needed, and, for stolen keys, a dated "certificate of health" from a bureau that collects notes in which keys declare themselves compromised.[^abs][^s2][^s6] It was published in Financial Cryptography 1998, Lecture Notes in Computer Science, pp. 178–183.[^venue]

We read a six-page copy typeset in LaTeX's LLNCS style, with no printed page numbers, on 2027-01-02, from its page images, since its text layer doesn't decode. The footnotes therefore cite sections.

## Who sets freshness

A certificate "typically specifies the issuer, the subject, an issue date, and an expiration date". The acceptor's decision "presumably depends on which key signed it, and the properties that have been associated with that key."[^s1] A revocation list names the unexpired certificates that have been revoked and says when the next list will come, and the acceptor "has to download the most recent CRL from each relevant CA".[^s1]

The paper's main point is that "Recency requirements must be set by the acceptor, not by the certificate issuer (CA)", because "the acceptor is the one who is running the risk if his decision is wrong, not the CA." A badge reader at a sensitive door may want evidence of employment that is at most a day old, and "Weekly-issued CRL's can't meet his requirements". The paper concludes that "Periodically-issued CRL's are wrong, because they are inconsistent with Proposition 1."[^s2]

It also objects to revocation lists because they are negative statements, and sets out to see "the extent to which a certificate infrastructure can be built entirely around positive statements."[^s2]

## The signer brings the evidence

"The signer can (and should) supply all the evidence the acceptor needs, including recency information." The paper justifies this by "economy, rather than security". An acceptor that only asks for fresher evidence can be stateless, and "A stateless server design is less vulnerable to denial-of-service attacks." The one exception is an acceptor that wants an absolute check of recency, "for which he can do an on-line check himself."[^s3]

The simplest evidence of recency "is just a (more-) recently-issued certificate". The issuer need not be online: a two-level scheme, which the paper credits to Micali, can be used to allow "an on-line agent to re-validate certificates previously issued by an off-line CA". A signer who can't get fresh evidence simply fails the check: if the acceptor "demands a certificate that is at most a day old, then a recently-fired Alice won't be able to provide one."[^s4]

## Three phases of a certificate

The usual guarantee, good until expiry "Unless, of course, you hear that it has been revoked", is "Not a very useful statement". Rivest gives SPKI/SDSI's guarantee as "This certificate is good until the expiration date. Period." He calls this better for the acceptor, but notes that an issuer "might be tempted to have validity periods that are too long".[^s5]

He proposes a certificate with three phases, "(1) guaranteed, (2) probable, and (3) expired". The issuer vouches for the guaranteed phase and expects the probable one to hold. An acceptor may accept a certificate in its probable phase "if there is little at risk", or else have the signer fetch one still in its guaranteed phase. The paper offers the benefits only as a conjecture.[^s5]

## Key compromise apart

"Ordinary certificates should not be revoked merely because the key is compromised." Instead, the signer presents separate evidence that the key has not been compromised.[^s6]

- **Suicide note:** a key is declared compromised by a note "signed by that key declaring it to be compromised, or dead", as PGP does. A keyholder can keep one in a safe place in case the key is lost, and "if a key gets published on the Internet, anyone can sign such a suicide note."[^s6]
- **Who else may declare it:** the paper asks "who should be allowed to declare a key as compromised or lost, and on what basis?" One answer is a service that holds an escrowed suicide note, which discourages sharing the key. A better one is "A weaker form of delegation": the signer authorizes the service to report bad health, so the source of the report is known.[^s6]
- **Suicide bureaus:** they "form an association that certifies its members", share a reliable network, and broadcast any suicide note forwarded to them. A bureau issues a certificate of health saying that, since the key was registered, "no evidence has been received that the key has been lost or compromised", and the acceptor "can demand a more recent health certificate, if he wishes."[^s6]

The conclusion is that "one can do without CRL's". Signer and acceptor may negotiate how recent the evidence must be, and then "it is the signer's responsibility to get more recent replacements."[^s7]

## What it assumes

- Certificates carry dates, an issue date and an expiration date, which the acceptor judges for recency.[^s1][^s2] Our reading: the paper doesn't say whose clock the acceptor uses, and judging recency needs one.
- Issuers, or online agents acting for them, are willing to issue certificates again, though "the issuer may not be willing to re-issue certificates arbitrarily".[^s4][^s5]
- Suicide bureaus form a trusted, well-connected association with which keys are registered.[^s6]

Our reading: every decision is about one message at the moment it's accepted. The paper doesn't discuss signatures judged long after they were made, what becomes of messages already accepted, or back-dated messages.

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** the acceptor, who bears the risk, sets how fresh its evidence must be.
- **Delegation:** a narrow grant that lets a service report a key as compromised.
- **Revoking trust:** positive statements that lapse instead of negative lists that must arrive, separate handling of stolen keys, and keys that declare themselves dead.
- **Assumptions:** dated statements, the acceptor's clock, and issuers who are available to issue again.

[^abs]: Abstract.

[^venue]: The DOI's record at Crossref, https://api.crossref.org/works/10.1007/BFb0055482, read 2027-01-02.

[^s1]: Section 1, "Introduction".

[^s2]: Section 2, "The acceptor should set recency requirements", Proposition 1 and Corollary 1.

[^s3]: Section 3, "The signer should supply all relevant evidence", Proposition 2.

[^s4]: Section 4, "New certificates are the best evidence", Proposition 3.

[^s5]: Section 5, "Certificate guarantees".

[^s6]: Section 6, "Key Compromise is Different".

[^s7]: Section 7, "Conclusions".
