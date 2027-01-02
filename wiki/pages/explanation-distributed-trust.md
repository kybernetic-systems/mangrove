---
description: How each copy chooses whose patches to accept, with no copy in charge
aliases:
  - Trust
  - Authorization
  - Access control
  - Web of trust
---

# How Mangrove decides whom to trust

No copy of a system is in charge. Every copy is equal technically, each person chooses whom they trust, and their policy decides which patches their copy accepts. Where one copy does become the one that counts, as a team leader's or an organization's, that's because people agree it should, not because the technology makes it so.[^agreed]

## Why there's no canonical copy

Mangrove authenticates people with key pairs.[^issue] One way to authorize them would be a canonical copy that approves every patch before it spreads to the other peers. That forces a client-server model onto a peer-to-peer network. With two people, Alice and Bob, it works if Alice holds the canonical copy. Add Charlie, and Alice becomes a hub: Bob and Charlie can't work together without her.[^issue] Mangrove's devices are equal, and people work together over a peer-to-peer network that covers client-server as a special case,[^mangrove] so a hub at the centre would undo that.

So trust is distributed, as it is in a group of people in real life.[^issue]

## Each copy chooses

Each peer chooses whom it trusts, and its policy decides which patches it accepts. For example, Alice trusts Bob and distrusts Charlie, Bob trusts Alice and Charlie, and Charlie trusts Alice and Bob:[^agreed]

- If Charlie broadcasts a patch, Bob accepts it, but Alice doesn't.
- If Bob builds on Charlie's patch, Alice may reject Bob's patch too, because she distrusts Charlie. Or she may accept Charlie's patch along with it, because she trusts Bob.

Both are valid policies.[^agreed] So copies can hold different patches, as they already can when each person decides which patches their copy includes.[^history]

## Authority comes from people

An organization's norms can make one copy canonical. A team leader with authority, or with access to resources others lack, gives team members a reason to get their patches into the leader's copy, so they follow the leader's trust rules.[^agreed] Taxes give a currency value by creating demand for it, and open source works the same way: anyone can fork a project, but to get a patch accepted, you follow the project's contribution guidelines.[^agreed]

## Trust is scoped

Trust is scoped to what's being changed. Alice might trust Charlie to change some things and not others.[^agreed] Which scopes there are, such as tables, rows or columns, is researched in [#64](https://github.com/kybernetic-systems/mangrove/issues/64).

## Read access

Someone who isn't allowed to read some information never receives it, so peers can hold different information. Once a peer has some information, nothing stops it from sharing it with others, which is a limit of every information system.[^agreed] Keeping the information secure is its owner's responsibility.[^owners] How a peer receives only what it may read is researched in [#92](https://github.com/kybernetic-systems/mangrove/issues/92), and how data a peer can't read is validated and written in [#93](https://github.com/kybernetic-systems/mangrove/issues/93).

## Still open

- How a peer's policy is expressed, whether patches carry endorsements, how trust is delegated, what revoking trust does, and what policy a new copy starts with: [Trust in peer-to-peer systems](reference-trust-in-peer-to-peer-systems.md) compares how other systems answer, and recommends a design for Aadit to decide on.
- Which policy integrates a trusted person's patches, by hand or automatically, and its default: [#65](https://github.com/kybernetic-systems/mangrove/issues/65).
- How identities are created, rotated and revoked: [#66](https://github.com/kybernetic-systems/mangrove/issues/66).

## See also

- [Local trust policy](concept-local-trust-policy.md)
- [Convergence under different trust policies](problem-convergence-under-different-trust-policies.md)
- [Changes built on distrusted changes](problem-changes-built-on-distrusted-changes.md)
- [Revoking trust](problem-revoking-trust.md)

[^agreed]: [#70](https://github.com/kybernetic-systems/mangrove/issues/70), "What was agreed".

[^issue]: [#70](https://github.com/kybernetic-systems/mangrove/issues/70), "Context".

[^mangrove]: [What Mangrove is](explanation-mangrove.md)

[^history]: [How Mangrove keeps history](explanation-history-and-conflicts.md)

[^owners]: [Make owners responsible for their information's security](decision-owners-secure-their-information.md)
