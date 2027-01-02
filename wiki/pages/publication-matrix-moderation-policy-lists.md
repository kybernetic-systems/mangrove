---
description: Matrix's module for sharing lists of ban rules that each subscriber interprets as it sees fit
aliases:
  - Moderation policy lists
  - Moderation policy rooms
  - m.policy.rule
  - Matrix ban lists
url: https://spec.matrix.org/latest/client-server-api/#moderation-policy-lists
---

# Matrix moderation policy lists

The Matrix Client-Server API specification's module "Moderation policy lists" defines a way to publish lists of negative rules about users, rooms and servers. Others can subscribe to these lists and act on them. The specification sets only the format. A list is a set of state events in a room. Each rule names an entity by a glob pattern, gives a reason and recommends an action, and `m.ban` is the only action defined. What a subscriber does with a rule, how it subscribes, and how it weighs the list against its own decisions are all left to implementations: "the entity making the decisions on filtering is best positioned to interpret the rules how it sees fit".[^intro] The module is published on spec.matrix.org as part of the `latest` Client-Server API. The copy gives no date or authors, and its only version marker is "Added in v1.20", on the policy room type.[^rooms]

We read a text copy of the module, extracted from that page, on 2027-01-02.

## Neutrality: the format without the meaning

The protocol's stated position is neutrality: "it should not be deciding what content is undesirable for any particular entity". Instead it leaves users, room moderators and server admins to choose what they see and host.[^intro] The module "only describes the data structures and not how they should be interpreted".[^intro] It puts no requirements on clients or servers: "the client behaviour is deliberately left undefined", and "Servers have no additional requirements placed on them by this module."[^behaviour]

## Lists are rooms, and rules are state

- **Stored as room state.** "Moderation policy lists are stored as room state events." The copy sets no restrictions on a policy room's join rules, history visibility or encryption.[^rooms] Dedicated policy rooms "SHOULD use the m.policy room type", but "Policy events MAY be sent in any room."[^rooms]
- **Who may write them.** Policy rooms should forbid ordinary messages, with power levels that "prohibit normal events by setting events_default to a suitably high number", which is 100 in the default structure.[^rooms] Our reading: who may add or change a list's rules is therefore decided by the room's power levels and Matrix's authorisation rules, which [Matrix room version 12](publication-matrix-room-version-12.md) describes.
- **Three kinds of target.** "There are currently 3 kinds of entities which can be affected by rules: user, server, and room", each with its own `m.policy.rule.<kind>` event type.[^rooms] The `state_key` of a rule "is an arbitrary string decided by the sender of the rule".[^rooms]
- **Globs.** A rule's entity "is interpreted as a glob-style pattern", in which "\*" and "?" match "zero or more characters or exactly one character respectively". A room rule can name a room ID or an alias, and "the subscriber is responsible for resolving the alias to a room ID if desired".[^events][^content]
- **Each rule is a recommendation with a reason.** Each rule's content has three required fields. The entity is the target. The reason is "The human-readable description for the recommendation". The recommendation is "The suggested action to take. Currently only m.ban is specified."[^content]

The module defines only one kind of rule, a negative one. The copy has no rule that grants or allows anything, and no rule that points to another list.[^rooms][^content]

## What a ban means is left to the subscriber

Under `m.ban`, the affected entities "should be banned from participation where possible". "The enforcement of this is deliberately left as an implementation detail to avoid the protocol imposing its opinion on how the policy list is to be interpreted."[^ban] The copy offers "a suggestion for a simple implementation". It works as a table: for each kind of rule, it suggests what a subscribing user, room or server does.[^ban]

- A user rule applied by a user: the target "should be added to the subscriber’s ignore list". Applied by a room, the target is banned "(either on sight or immediately)". Applied by a server, the target can't send invites to its users.[^ban]
- A room rule applied by a user: "The user should leave the room and not join it". Applied by a room, it's a "No-op because a room cannot ban itself". Applied by a server, the server keeps its users from joining the room or receiving invites to it.[^ban]
- A server rule applied by a room: "The server is added as a denied server in the ACLs." Applied by a server, the subscriber avoids federating with that server "as much as possible".[^ban]

Our reading: a rule does nothing on its own. It takes effect only when a subscriber acts under its own authority, such as a moderator banning a user from a room they moderate, or a user adding to their own ignore list. The list is advice, and each subscriber enforces it as a decision of its own.

## Subscribing

How to subscribe "is deliberately left as an implementation detail". An implementation could join or peek into the policy room, or "poll for updates or use a different technique for receiving updates to the policy’s rules".[^subscribe]

The copy doesn't say how several lists are combined, how a list is weighed against a subscriber's own exceptions, which list wins when two disagree, how a rule is withdrawn, or what becomes of bans already applied under a rule that is later removed.[^intro][^ban][^subscribe][^behaviour] Our reading: a rule is a state event, so a later event of the same type and state key would replace it in the room's state, as state does elsewhere in Matrix. But the module doesn't say what subscribers do when a rule goes.

## Risks the specification names

- **Divided communities.** "This module could be used to build a system of shared blacklists, which may create a divide within established communities if not carefully deployed." It "may well not be a suitable solution for all communities".[^security]
- **Subscriptions reveal views.** Depending on how subscriptions work, "user IDs may be linked to policy lists and therefore expose the views of that user". For example, joining the policy room shows the user's ID to its other members. The copy names MSC1228 and MSC1777 as possible future fixes.[^security]

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** negative rules scoped by target kind and glob pattern, whose meaning each subscriber decides.
- **Delegation:** subscribing to another party's list of refusals, with the list kept as replicated room state. Nothing in the copy narrows a list or sets how lists combine. Our reading: this is the negative form that [linked trust](concept-linked-trust.md) lacks.
- **Revoking trust:** a shared refusal that subscribers apply themselves. The copy doesn't say how a rule is withdrawn or what happens to earlier bans.
- **Defaults:** policy rooms shut out ordinary messages through high power levels. The copy gives no default subscription.
- **Assumptions:** each subscriber already has authority over what it enforces. List rooms rely on Matrix's authorisation rules, in [Matrix room version 12](publication-matrix-room-version-12.md), and subscribers differ in what they do with the same list.

[^intro]: "Moderation policy lists", the opening paragraphs.

[^rooms]: "Moderation policy lists", the paragraphs after the opening ones and before "m.ban recommendation", including "[Added in v1.20]".

[^ban]: "m.ban recommendation", with its suggested implementation for user, room and server rules.

[^subscribe]: "Subscribing to policy lists".

[^events]: "Events", the paragraph before the event definitions.

[^content]: "Events", the content tables of m.policy.rule.user, m.policy.rule.room and m.policy.rule.server.

[^behaviour]: "Client behaviour" and "Server behaviour".

[^security]: "Security considerations".
