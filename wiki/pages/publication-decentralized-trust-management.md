---
description: "PolicyMaker: trust management as its own problem, with keys bound to actions under local policy"
aliases:
  - PolicyMaker
  - Trust management
url: https://www.ieee-security.org/TC/SP2020/tot-papers/blaze-1996.pdf
authors:
  - Matt Blaze
  - Joan Feigenbaum
  - Jack Lacy
year: 1996
---

# Decentralized Trust Management

"Decentralized Trust Management", by Matt Blaze, Joan Feigenbaum and Jack Lacy of AT&T Research, argues that deciding whether to trust a signed request is a problem of its own, trust management, and presents PolicyMaker, which binds public keys to predicates saying what each key may do, rather than to names.[^p164-abstract][^p167-approach] Each verifier keeps local policies as the root of its trust, and PolicyMaker answers one question: does some chain of assertions, from a local policy and passing every filter on the way, reach the keys that signed the request?[^p168-framework][^p169-language] It appeared at the 1996 IEEE Symposium on Security and Privacy.

We read the scanned copy the IEEE Technical Committee on Security and Privacy posts for its test-of-time awards, on 2027-01-02. Its second page has no printed number, and we cite it as p. 165.

## Local control

"Each party in the network can decide in each circumstance whether to accept the credentials presented by a second party", which avoids "a globally known, monolithic hierarchy" that works only where "trust can be defined unconditionally from the top down".[^p165-principles] "One user may trust certificates signed directly by CA1 but not those signed by authorities whom CA1 trusts, while another user may trust certificates signed by CA2 if CA1 trusts CA2", and "There is no assumption of a global tree".[^p167-approach]

## Keys bound to actions

An identity certificate answers "who is the holder of this public key?", but an application needs to know "can we trust this public key for this purpose?"[^p166-approach] So "PolicyMaker binds public keys to predicates that describe the actions that they are trusted to sign for, rather than to the names of the keyholders".[^p167-approach]

## Assertions, policies and the query

- "Assertions confer authority on keys." An assertion binds a filter to a set of keys, its authority structure, and its source is "either the local policy in the case of policy assertions or the public key of a third party in the case of signed assertions".[^p168-language]
- Policies "are not signed; instead, because they originate locally, they are unconditionally accepted locally", and are "really just a special case of certificates".[^p169-language]
- The meaning of the action strings filters examine is "determined by the applications that generate and interpret them and are not part of, or even known to, PolicyMaker".[^p168-language]
- Trust only ever grows: "each policy statement or credential can only increase the capabilities granted to others".[^p168-framework]
- A query succeeds when a chain runs from a local policy to the requesting key and "all of the filters accept the action string".[^p169-semantics]

Our reading: no assertion takes trust away, so a verifier distrusts someone by writing nothing for them.

## Delegation and thresholds

- "A local policy may defer to third parties who are trusted to issue credentials for others, and it may use filters that limit the extent to which these third parties are trusted", and "Local policies may set bounds on the number of times trust may be deferred."[^p168-framework]
- An authority structure can be "at least three of the following eight keys", like an access structure "in a secret-sharing scheme".[^p168-language] One example key may sign purchase orders "up to $5000 when the transaction is countersigned by another authorized key".[^p167-approach]

Our reading: authority narrows along a chain because every filter on it must accept.

## Revocation

"PolicyMaker does not itself implement certificate distribution or revocation services". An issuer can require the key of a revocation service beside the certified key, and the service issues certificates with "predicates that are only satisfied by non-revoked keys".[^p171-revocation] Our reading: revocation works by leaving something out, and the paper doesn't discuss actions already accepted from a key later revoked.

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** local, unsigned policies as each verifier's root of trust, and filters over actions the application defines.
- **Endorsements:** authority structures of k of n keys, and countersigned requests.
- **Delegation:** deferring trust through filters, with bounds on how far, and policies in the same form as certificates.
- **Revoking trust:** a revocation service as a required co-signer.
- **Assumptions:** signatures checked outside the system, accurate action descriptions, and monotonic trust.

[^p164-abstract]: Abstract, p. 164.

[^p165-principles]: Section 1, "Introduction", the principles of local control and of separating mechanism from policy, p. 165.

[^p166-approach]: Section 1.2, "The PolicyMaker Approach", p. 166.

[^p167-approach]: Section 1.2, "The PolicyMaker Approach", p. 167.

[^p168-framework]: Section 2.1, "Architectural Framework", p. 168.

[^p168-language]: Section 2.2, "The PolicyMaker Language", p. 168.

[^p169-language]: Section 2.2, "The PolicyMaker Language", p. 169.

[^p169-semantics]: Section 2.3, "Query semantics", p. 169.

[^p171-revocation]: Section 3.2, "A Certificate Revocation Server", p. 171.
