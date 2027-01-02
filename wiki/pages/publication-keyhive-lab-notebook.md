---
description: Ink & Switch's notebook on Keyhive, local-first access control built on convergent capabilities
aliases:
  - Keyhive
  - Convergent capabilities
  - Keyline
  - Certflow diagrams
  - Rain diagrams
url: https://www.inkandswitch.com/keyhive/notebook/
authors:
  - Alex Good
  - John Mumm
  - Brooklyn Zelenka
---

# Keyhive lab notebook

Ink & Switch's Keyhive lab notebook designs access control for local-first software without a central authorization server. Authority is a set of signed certificates, each passing one of four powers from one public key to another, narrowing along a chain. Which power a key holds depends only on which certificates exist, not on the order they arrived in. A revocation is one more signed certificate, which invalidates an earlier one and everything that relied on it, edits included. The entries we read leave open how two admins who revoke each other at the same time are resolved. The notebook is a series of dated entries on Ink & Switch's site; we rely mostly on 01, "Welcome to the Keyhive", of 2024 Sept 5; 07, "Certflow Diagrams", of 2026 Oct 31; and 08, "Rain Diagrams", of 2026 Nov 11.[^index] The entries name no authors, and the index lists Alex Good, John Mumm and Brooklyn Zelenka under the project.[^index]

We read text copies of the index and of entries 01, 07 and 08 on 2027-01-02, without their diagrams and sandboxes. From the other entries, which the index holds, we take only what bears on revocation, capabilities and groups.

## Convergent capabilities

Every document is identified by a public key, and delegates control over itself to other public keys, which can stand for "other documents, users, groups, or anything else".[^e01-concap] Certificate capabilities, such as SPKI/SDSI and UCAN, tolerate partitions, and Keyhive's convergent capabilities "contain CRDT state". The notebook calls the statelessness of certificate capabilities "a half-truth", because revoking a certificate "requires some external state".[^e01-concap]

In convergent capabilities, "authority lives in a signed statement from one principal to another, and that certificate can only confer up to the authority available earlier in the flow."[^e07-intro] "Every certificate is signed by an issuer and points to an audience, granting it authority over a subject."[^e07-reading]

## Powers and attenuation

A delegation carries one of four powers: Admin; Edit, "Add signed changes"; Read, "Hold the key and decrypt the document"; and Relay, "Fetch and store ciphertext".[^e07-attenuation] The powers are nested, and a certificate that claims more than its issuer holds "is attenuated down to the minimum of all segments". A principal gets "the narrowest pipe per path (though if you have multiple paths you would select the most powerful one)".[^e07-attenuation]

## Groups

"Groups are built on top of convergent capabilities", as "a thin design pattern" that models a user's devices and teams.[^e01-groups] One of Keyhive's layers is a group management CRDT: "Self-certifying, concurrent group management complete with coordination-free revocation".[^e01-layers] Authority passes through groups: if a team has Edit on a document, and Alice is an admin of the team, the Edit she gives Bob "comes from the Doc, through the Team, and on through Alice’s membership".[^e08-transitive] In entry 07's example, the group's creator holds Admin over it.[^e07-example]

## Revocation

"Revocation is a signed statement just like delegation, and similarly it needs authority and provenance."[^e07-revocation] Whoever is upstream on a chain can cut it further down: Alice revokes Carol's certificate to Dan "two hops downstream. Alice didn’t sign that certificate, but Dan’s access runs through Alice, so Alice can cut it." Then "everything downstream that depended on the certificate fades out, unless another route still backs it."[^e07-revocation]

Revocation is "retrocausal": "Authority is a function of the set of certificates, not the order they arrived in, and we need to account for concurrent and backdated changes." A revocation points back at the certificate it targets and invalidates it "along with everything that relied on it". "Revoking never deletes anything: it adds one more signed statement, so the set of certificates only grows".[^e08-revocation] Since "Authority only cares which certificates exist", a certificate can move anywhere between what it relies on and what relies on it, "and the outcome never changes".[^e08-try]

## Changes made by someone who is revoked

An edit is an invocation, "a principal using its authority on the subject (say, editing a document)".[^e08-notation] Entry 08's sandbox invites the reader to give Bob Edit, have him edit the document, "then revoke that certificate and watch the edit go void."[^e08-try]

Our reading: an edit counts only while the chain behind it stands, so revoking the chain voids the edit wherever it sits in the history. Two passages point the other way: entry 08 speaks of "regions of time (for example, up to the point at which someone is revoked)",[^e08-example] and entry 00 says some of a re-added person's "updates are not materialized based on where they’re ordered in the document history".[^e00] So the entries we read don't settle whether edits made causally before a revocation survive it.

Revoking someone doesn't take back what they could already read: "if someone has the data and the symmetric key, then they have the ability to read that data."[^e01-pull]

## What the entries leave open

Entry 01 asks "What should happen to honest operations that causally depend on content that’s later discovered to be malicious?", how to handle operations from an agent revoked concurrently, given that "“back-dating” operations is always possible", and what should happen when a document's only two admins "concurrently revoke each other".[^e01-opening] It leaves them "for a future post", which none of entries 00 to 09 is.[^e01-concap][^index]

Entry 01 names consensus as the answer to back-dating, agreeing "on which operations happened up to a certain point, and drop all concurrent changes that arrive later", and rejects it as "fairly counter to the local-first ethos", a last resort.[^e01-opening]

## Assumptions

- **No central authority:** "Reliance on a central authority" is outside its design goals.[^e01-antigoals]
- **A causal order, not a total one:** "a certificate always comes after the delegation that gave its issuer the power to sign it."[^e08-try]
- **No trusted clocks:** back-dating is "always possible".[^e01-opening]
- **One rule for everyone:** the notebook moves beyond "a purely pull-based model where users manually decide which changes to accept", which suits personal projects, because in a large organization it shouldn't be up to each person "to separately and manually infer who to trust".[^e01-audience] Our reading: every peer works out the same authority from the same certificates, with no policy of its own.
- **Identity is out of scope,** left to a layer above.[^e01-antigoals]

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** a scope as a subject and one of four powers, under a rule every peer shares.
- **Delegation:** chains narrowed to their weakest link, groups, and delegations as data peers exchange.
- **Building on others' changes:** revoking a certificate invalidates everything that relied on it.
- **Revoking trust:** revocation that reaches back, with an outcome independent of order.
- **Defaults:** a group's creator holds Admin over it.
- **Assumptions:** a causal order, no consensus and no trusted clocks.

[^index]: The notebook's index, its header and its list of entries with their dates.

[^e00]: The index, entry 00, "Keyhive Background", "Least Surprise".

[^e01-opening]: Entry 01, its opening paragraphs.

[^e01-audience]: Entry 01, "Audience & Application".

[^e01-antigoals]: Entry 01, "Antigoals".

[^e01-layers]: Entry 01, "Layers".

[^e01-concap]: Entry 01, "Convergent Capabilities".

[^e01-groups]: Entry 01, "Transitive Groups".

[^e01-pull]: Entry 01, "Pull Control".

[^e07-intro]: Entry 07, its opening paragraphs.

[^e07-reading]: Entry 07, "Reading Certflow Diagrams".

[^e07-attenuation]: Entry 07, "Attenuation".

[^e07-example]: Entry 07, "A More Involved Example".

[^e07-revocation]: Entry 07, "Revocation".

[^e08-notation]: Entry 08, "Notation".

[^e08-example]: Entry 08, "A More Involved Example".

[^e08-transitive]: Entry 08, "Transitive Authority".

[^e08-revocation]: Entry 08, "Revocation".

[^e08-try]: Entry 08, "Try It Yourself".
