---
description: The README of localfirst/auth, which keeps team membership and roles on a signed, hash-chained log
aliases:
  - "@localfirst/auth"
  - taco-js
url: https://github.com/local-first-web/auth
---

# localfirst/auth

The README of localfirst/auth describes a TypeScript library for "decentralized authentication and authorization" of teams, "using a secure chain of cryptographic signatures".[^intro] Changes to a team's members and roles are signed actions, each linked to the one before by its hash. Every member keeps the whole chain and checks it independently, and every authorization leads back to a root action made by the team's founder.[^how] New members join with a single-use invitation secret.[^invite] The README gives no date or authors, and says the project "is no longer maintained".[^status]

We read the README from GitHub on 2027-01-02.

## The signature chain

- The team lives in "a conflict-free replicated state container based on a signature chain".[^how]
- "All changes to the team's membership and permissions are recorded on the signature chain as a sequence of signed and hash-chained actions."[^how]
- Each member "can validate other members' actions independently", and "All authorizations can be traced back to the root action, created by the team's founding member".[^how]
- "At any point in time we calculate the team's current state from it, which includes each member's public keys, as well as their status and roles."[^how]

## Roles and invitations

- Roles have names and are created on the chain, such as `team.addRole('managers')`, and data can be encrypted for a role.[^role][^how]
- "The invitation key is a single-use secret that only Alice and Bob will ever know", sent "via a side channel she already trusts".[^invite]
- "anyone can validate his proof of invitation to admit him to the team", and "it doesn't have to be an admin".[^accept] The scheme is "proposed as a more secure alternative to TOFU", trust on first use.[^prior]
- "When roles are changed, members leave, or devices are lost or replaced, keys are rotated and associated data re-encrypted."[^how]

## What the README leaves out

The README calls its state container "conflict-free", but doesn't say how concurrent changes to membership or roles are resolved, such as two admins removing each other, or whether a removed member's earlier or concurrent actions stay valid.[^how] It doesn't say which roles may do what, or mention timestamps, endorsements, thresholds or scopes finer than a role.[^whole] It points to a separate document on its internals.[^how]

Our reading: the library governs who is in a team and which keys they hold, and leaves to the application which changes to its data a member accepts.

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies as data:** membership and roles are signed, hash-chained, replicated data, rooted in the founder's action.
- **Defaults:** a team starts from its founder, and new members join by invitation rather than trust on first use.
- **Assumptions:** one chain for each team, which every member replicates in full and from which all compute one state.

[^status]: The note at the top of the README.

[^intro]: The introduction, before "Why".

[^how]: "How it works".

[^invite]: "Examples", "Alice invites Bob".

[^accept]: "Examples", "Bob accepts the invitation".

[^role]: "Examples", "Alice defines a role and adds Bob", and "Alice encrypts a message for managers".

[^prior]: "Prior art".

[^whole]: The whole README, checked section by section.
