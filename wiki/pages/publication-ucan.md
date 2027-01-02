---
description: The UCAN Working Group's specs for delegable, attenuated, revocable capability certificates
aliases:
  - User Controlled Authorization Network
  - UCAN Delegation
  - UCAN Revocation
  - Powerline
url: https://github.com/ucan-wg/spec
authors:
  - Brooklyn Zelenka
  - Irakli Gozalishvili
  - Daniel Holmgren
  - Philipp Krüger
  - Hugo Dias
---

# UCAN

UCAN is a "user-originated, distributed authorization scheme" built from signed certificates that name keys.[^core-abstract] Whoever controls a resource is the root of trust for it, and each delegation can only restate or narrow what it received. A delegation's policy is a small language of predicates over the arguments of an eventual request, and a chain is valid only while every link is inside its time bounds. Anyone who issued a link in a chain can revoke a later delegation in it, and revocations form a grow-only set, gossiped and checked when a request is validated.[^core-attenuation][^dlg-policy][^dlg-time][^rev-scope][^rev-semantics] The UCAN Working Group publishes three documents on GitHub: the core spec and the delegation spec, each "Version 1.0.0", and the revocation spec, "v1.0.0-rc.1", none of them dated.[^versions]

We read Markdown copies of the [core](https://github.com/ucan-wg/spec), [delegation](https://github.com/ucan-wg/delegation) and [revocation](https://github.com/ucan-wg/revocation) specs on 2027-01-02.

## Capabilities and where authority starts

A capability is "the association of an ability to a subject: `subject x command x policy`".[^core-capability] A resource can be fine-grained: "It can be anything from a row in a database, a user account, storage quota, email address, etc."[^core-resource] Every chain leads back to the subject: "This alignment MUST form a chain back to the Subject for each resource."[^dlg-alignment] "There is no Authorization Server (AS) that sits between requestors and resources."[^core-ioc]

## Attenuation and how far delegation goes

"Each direct delegation MUST either directly restate or attenuate (diminish) its capabilities."[^core-attenuation] Commands are paths, and "shorter Commands prove longer paths".[^core-segments]

There's no limit on depth: a delegate "can further sub-delegate their authority to others without alerting their delegator", and "UCANs do not offer confinement (as that would require all processes to be online)".[^core-security]

A Powerline delegation passes on everything later delegated to its issuer, most commonly for one user's several devices, "without needing to share keys or set up a threshold scheme".[^dlg-powerline]

## The policy language

A policy is an array of predicates, "implicitly treated as a logical `and`", which "MUST constrain the `args` field" of the request that eventually uses the delegation.[^dlg-policy] It has comparisons, glob matching, the connectives `and`, `or` and `not`, and quantifiers over lists.[^dlg-policy] It fails closed: "If a selector cannot be resolved (there is no value at that path), the associated statement MUST return false, and MUST NOT throw an exception."[^dlg-validation] Conditions about the world, such as the day of the week, are "out of scope of the UCAN Policy language".[^dlg-semantic]

Our reading: the language constrains what a change does, not who else approved it. The three documents say nothing about co-signatures or thresholds.

## Validation and time

Validation "MUST occur" when a request is executed.[^core-execution-time] A chain can pass every check and still be wrong: "a structurally and cryptographically valid UCAN chain can be semantically invalid".[^core-security] "Proofs in a chain MAY have different validity periods, but MUST all be valid at execution-time."[^dlg-time] Clocks are trusted only roughly: "A buffer of ±60 seconds is RECOMMENDED."[^core-time-bounds]

Our reading: time bounds are checked against the validator's own clock when it validates, and the documents don't say which time a replica should use for a change made earlier that reaches it later.

## Revocation

- **Who may revoke:** "An Issuer of a particular Delegation in a proof chain MAY revoke that Delegation", "even transitively in the delegation chain".[^rev-scope] The right to revoke can be delegated to someone outside the chain.[^rev-delegating]
- **Another route survives:** "If an Agent is able to construct a valid proof chain without relying on the revoked proof, they still have access to the capability."[^rev-scope]
- **Permanent and forward-looking:** "Revocations MUST be immutable and irreversible."[^rev-semantics] A revocation "cannot undo irreversible mutations (such as sending an email), but MAY limit misuse going forward."[^rev-intro]
- **Distributed as a set:** recipients "SHOULD treat them as a monotonically-growing set".[^rev-semantics] For an eventually consistent resource, "a CRDT-based file system SHOULD maintain the revocation store directly at a well-known path".[^rev-locality]
- **Weak consistency:** revocation "MAY operate in fully eventually consistent contexts, with single sources of truth, or among nodes participating in consensus", and sending a revocation to a single source of truth "enables confirmation in bounded time".[^rev-consistency] Because "a malicious user can otherwise delay revealing that they have a capability", agents are recommended to accept revocations "for resources that the agent controls" that arrive before the delegation they target.[^rev-consistency]
- **Spurious revocations:** "issuing spurious Revocations and requiring them to be stored is a potential DoS vector", so executors may ask for a delegation path that includes the revoker.[^rev-path]

The revocation spec uses other field names than the other two documents, such as `do` and `nnc`, and writes its command as `ucan/revoke`, where the core spec requires commands to begin with a slash.[^rev-invoking][^core-segments] Our reading: the revocation spec predates the others' latest revisions.

## Replicated data

For replicated data, UCAN "MAY be modelled by lifting the requirement that the Executor be the Subject". A replica applies a change and keeps a log of the requests and their proofs, so "provenance of authority is made transparent".[^core-ssi] Our reading: the documents don't say what a replica does with changes it merged when a delegation behind them is later revoked. Since "Aside from revocation, capability validation is idempotent", replicas that have seen different revocations can judge the same change differently.[^core-memo]

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** a scope as a command path plus predicates over a change's arguments, failing closed.
- **Delegation:** chains rooted in the resource's owner, narrowing at every step, with no limit on depth.
- **Endorsements:** by their absence.
- **Building on others' changes:** a change stays valid while any unbroken chain supports it.
- **Revoking trust:** who may revoke, revocations as a grow-only gossiped set, and no reach back to past effects.
- **Assumptions:** clocks within about a minute, and a root owned by the resource, where in Mangrove each peer chooses whom it trusts.

[^versions]: Each document's title, "Version", "Editors" and "Authors".

[^core-abstract]: Core spec, "Abstract" and "Introduction".

[^core-capability]: Core spec, "Lifecycle", "Capability".

[^core-resource]: Core spec, "Roles", "Subject", "Resource".

[^core-security]: Core spec, "Security Considerations".

[^core-ioc]: Core spec, "Inversion of Control".

[^core-attenuation]: Core spec, "Lifecycle", "Attenuation".

[^core-segments]: Core spec, "Command", "Segment Structure".

[^core-execution-time]: Core spec, "Lifecycle", "Time", "Execution-Time".

[^core-time-bounds]: Core spec, "Lifecycle", "Time Bounds".

[^core-memo]: Core spec, "Implementation Recommendations", "Memoized Validation".

[^core-ssi]: Core spec, "Implementation Recommendations", "Beyond Single System Image".

[^dlg-powerline]: Delegation spec, "Capability", "Subject", "Powerline".

[^dlg-policy]: Delegation spec, "Policy".

[^dlg-validation]: Delegation spec, "Policy", "Validation".

[^dlg-semantic]: Delegation spec, "Policy", "Semantic Conditions".

[^dlg-time]: Delegation spec, "Token Validation", "Time Bounds".

[^dlg-alignment]: Delegation spec, "Token Validation", "Principal Alignment".

[^rev-intro]: Revocation spec, "Introduction".

[^rev-semantics]: Revocation spec, "Semantics".

[^rev-scope]: Revocation spec, "Semantics", "Scope".

[^rev-consistency]: Revocation spec, "Semantics", "Consistency Model".

[^rev-locality]: Revocation spec, "Store", "Locality".

[^rev-delegating]: Revocation spec, "Delegating Revocation".

[^rev-invoking]: Revocation spec, "Invoking Revocation".

[^rev-path]: Revocation spec, "Invoking Revocation", "Path Witness".
