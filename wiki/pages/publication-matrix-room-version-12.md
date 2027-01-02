---
description: Matrix room version 12's authorisation rules and state resolution for concurrent power changes
aliases:
  - Room Version 12
  - Matrix power levels
  - Matrix authorisation rules
  - Matrix state resolution
url: https://spec.matrix.org/latest/rooms/v12/
---

# Matrix room version 12

The Matrix specification's page on room version 12 gives the rules every server in a room uses to check each event, and the algorithm servers use to merge concurrent room states into one. Authority is a number, the power level, recorded as an event in the room's own history. Each event cites the earlier events that authorise it, and an event that cites a rejected one is rejected too. When changes to power or membership are concurrent, they're ordered with the most powerful senders first and checked again one by one, so a change whose sender has lost the power to make it drops out. This version changes state resolution and gives room creators "infinite power level".[^intro] It's published on spec.matrix.org as the `latest` version of the page. The copy gives no date or spec version, and its only version marker is "Added in v1.20", on one field.[^pdu]

We read a text copy of the page on 2027-01-02.

## Events and what authorises them

Every event lists its `auth_events`: "Event IDs for the authorisation events that would allow this event to be in the room". It also lists its `prev_events`, the latest events its server knew of, and an `origin_server_ts`, a "Timestamp in milliseconds on origin homeserver when this event was created".[^pdu] Signatures are made by servers, not by users: "Events must be signed by the server denoted by the sender property."[^auth]

Five kinds of state event affect authorisation: the room's creation, memberships, join rules, power levels and third-party invites.[^auth] A room's ID is the ID of its creation event, and an event is rejected unless its room ID names "an accepted (not rejected) m.room.create event".[^r2]

## Who may change what

- **Power levels scope authority by event type.** An event is rejected when "the event type’s required power level is greater than the sender’s power level".[^r8] State keys that start with `@` belong to one user, and an event whose such key doesn't match its sender is rejected.[^r8] Invites, kicks and bans each have a level of their own, and a kick or a ban also needs the target's level to be "less than the sender’s power level".[^r5] Levels nobody has set take defaults: "Power levels are inferred from defaults when not explicitly supplied."[^auth]
- **Members only.** Apart from joining, knocking and answering invites, a sender whose "current membership state is not join" is rejected.[^r6]
- **Delegation is capped at the delegator's level.** A sender who changes the power levels can't give any level "higher than the sender’s current power level", and can't change or remove another user's entry whose "current value is greater than or equal to the sender’s current power level". Senders can change their own entry.[^r10]
- **Room creators sit above everyone.** The creators are the creation event's sender and any `additional_creators` listed in it.[^client] They "have infinitely high power level and cannot be specified in the m.room.power_levels event, nor can they be changed after the room is created".[^client] A power levels event that lists a creator among its users is rejected.[^r10]
- **Co-signatures for some joins.** In a restricted room, a join can name a user who vouches for it. The join is rejected unless it's "validly signed by the homeserver of the user ID denoted by the key", and unless that user can invite and has joined the room.[^r5] A third-party invite is allowed when a signature in it "matches any public key in the m.room.third_party_invite event".[^r5]
- **Redactions are checked twice.** The auth rules treat a redaction like any other event, and "the redact level is not considered by the auth rules".[^auth] A receiving server applies a redaction only when its sender has the redact level, or has the same domain as the original event's sender, and until then it waits for the other event.[^redact]

## Checking an event's dependencies

An event is rejected when any of its `auth_events` "were themselves rejected under the checks performed on receipt of a PDU", or when they aren't the ones the server specification's selection algorithm picks.[^r3] So a rejection spreads to every event that cites the rejected event as its authority.

The spec separates two kinds of rejection. An event can fail against its own auth chain, or against "the state at the event". Events of the second kind are "handled as usual" by state resolution, while events of the first kind "should not appear in state".[^rejected] The reason given is convergence. Servers can disagree about whether an event was rejected, for example when "a third server gives an incorrect version of the state" to a server joining through it, and servers that diverge can end up "disagreeing on who is in the room".[^rejected] The spec argues that this isn't dangerous: servers "cannot arbitrarily make up state", because events still have to pass against their auth chain, and "Ignoring rejected events would therefore not eliminate any potential attack vectors."[^rejected]

## Resolving concurrent changes

The state before an event is the resolution of the states after each of its `prev_events`, and the algorithm is "largely the same as the algorithm found in room version 2", which the copy doesn't include.[^sr]

- **Which events conflict.** State entries that all the states share make up the unconflicted state map, and the rest the conflicted state set. The full conflicted set adds the events on auth paths between conflicted events, and the events that are in some states' auth chains but not in all of them.[^defs]
- **Power events go first.** Power events are changes to power levels or join rules, and kicks and bans: "events that might remove someone’s ability to do something in the room".[^defs] They're sorted by the reverse topological power ordering, which follows the auth graph and breaks ties by the sender's power, greatest first, then by `origin_server_ts`, then by event ID.[^ordering]
- **Then they're checked again, one by one.** Iterative auth checks apply each event to the state being built if it's allowed by the authorisation rules, and otherwise "the event is ignored".[^iac] Version 12 starts this step "from an empty state map".[^algo]
- **The other events** are ordered by how early in the power levels history they're based, as the mainline ordering measures it, then by timestamp and event ID, and checked against the partly resolved state.[^mainline][^algo]
- **Finally,** unconflicted entries replace whatever is under the same key.[^algo]

Our reading: a demotion or a ban races with the demoted person's concurrent changes. The more powerful sender's event is sorted first, so the other person's change fails its check and drops out. Timestamps only break ties between senders of equal power, or between events with the same mainline position, so back-dating decides nothing against a more powerful sender.

## Keys and time

A signing key has to be valid at least until the event's `origin_server_ts`. Servers treat a key as valid until "the lesser of valid_until_ts and 7 days into the future", to avoid a key that's valid for a long time "without a way for the homeserver owner to revoke it".[^keys]

## What the copy leaves to other parts of the spec

The copy refers elsewhere for room version 2's state resolution[^sr] and what version 11 sets,[^intro] the server specification's auth event selection algorithm and its checks on receipt of an event,[^r3] how events are signed,[^pdu] and the default power levels.[^auth] It doesn't say what happens to message events, which don't change state, when their sender loses power at the same time.

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** thresholds of power by event type, and state keys owned by one user.
- **Endorsements:** co-signed restricted joins and third-party invites, with no thresholds of several signers.
- **Delegation:** power levels are data in the room's own history, and can be handed on only up to the giver's own level.
- **Building on others' changes:** a rejection spreads to the events that cite it, and rejection by auth chain is kept apart from rejection by the state at the event.
- **Revoking trust:** concurrent demotions are resolved by ordering the most powerful senders first, and a key's validity is capped at seven days.
- **Defaults:** creators have infinite power, and levels nobody set take defaults.
- **Assumptions:** the whole room shares one rule set, users trust their servers, and timestamps only break ties. Every server checks events for itself, but all apply the same rules to one shared state, where in Mangrove each peer has its own policy.

[^intro]: The opening paragraph, under "Room Version 12".

[^client]: "Client considerations", "Event format".

[^pdu]: "Server implementation components", "Event format", the Persistent Data Unit table.

[^auth]: "Authorisation rules", the paragraphs before the numbered rules.

[^r2]: "Authorisation rules", rules 1.2 and 2.

[^r3]: "Authorisation rules", rule 3.

[^r5]: "Authorisation rules", rule 5, on membership.

[^r6]: "Authorisation rules", rule 6.

[^r8]: "Authorisation rules", rules 8 and 9.

[^r10]: "Authorisation rules", rule 10, on power levels.

[^redact]: "Unchanged from v11", "Handling redactions".

[^rejected]: "State resolution", "Rejected events".

[^sr]: "State resolution", its opening list and the paragraphs before "Definitions".

[^defs]: "State resolution", "Definitions".

[^ordering]: "Definitions", "Reverse topological power ordering".

[^mainline]: "Definitions", "Mainline ordering".

[^iac]: "Definitions", "Iterative auth checks".

[^algo]: "State resolution", "Algorithm", steps 1 to 5.

[^keys]: "Unchanged from v11", "Signing key validity period".
