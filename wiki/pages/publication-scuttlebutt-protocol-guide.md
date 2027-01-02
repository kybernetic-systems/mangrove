---
description: The Scuttlebutt guide to signed single-writer feeds, follow-graph replication, pubs and rooms
aliases:
  - Scuttlebutt
  - Secure Scuttlebutt
  - SSB
url: https://ssbc.github.io/scuttlebutt-protocol-guide/
---

# Scuttlebutt Protocol Guide

The Scuttlebutt Protocol Guide describes how peers in Scuttlebutt, a protocol for decentralized applications "that no one person can control", find each other and exchange messages.[^intro] Each identity is a key pair that writes one signed, append-only feed, and each client decides for itself which feeds to replicate and show, for example by their distance in a public graph of who follows whom.[^structure][^graph] The guide is a web page at ssbc.github.io, and the copy names no authors or date.

We read a plain-text copy of the web page on 2027-01-02.

## Identities and feeds

- An identity can stand for "a person, a device, a server or a bot", and "no coordination or permission is required to create a new one".[^keys]
- If a key is lost or stolen, the user will "need to generate a new identity and tell people to use their new one instead".[^keys]
- A feed is append-only: "once a message is posted it cannot be modified", and "Each message (except the first one) references the ID of the previous message".[^structure] Every message is signed by its feed's key, so peers can check it wasn't "tampered with as it gets gossiped and replicated throughout the Scuttlebutt network".[^signature]
- The `timestamp` field is "Time the message was created", as its author claims.[^format]

Our reading: the only write permission is holding a feed's key. Each log has one writer, who can post any content, and deciding what a message may change is left to the applications that read it.

## What a peer replicates and shows

- A follow is a message in the follower's own feed, meaning "I am interested in the messages posted by this feed", and unfollowing is another message.[^following] Clients implement following because, among other things, it allows "trust to be built within human networks".[^following]
- Clients "may want to use the follow graph to decide which feeds to display to the user and which to replicate".[^graph]
- Showing and storing reach different distances: one client "shows messages up to 2 hops out by default", and "Messages from feeds 3 hops out are replicated to help keep them available for others, but not directly shown in the user interface."[^graph]
- The rule is each client's own: clients can use "an entirely different method of deciding which feeds to show and replicate that is not based on follow range".[^graph]

## Where a new user starts

"Joining a pub means following it and having it follow you back", and then "everyone is now within 2 hops of each other".[^pubs] A pub follows a user back when they redeem an invite.[^invites]

## What the guide doesn't cover

The guide doesn't say what a peer does with a feed that forks, with two messages at one sequence number, or with messages already stored from a feed someone unfollows. It mentions blocking only as a field in one example message.[^clocks]

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** each client chooses whose feeds to replicate and show, by author, by any rule it likes, never by what a message changes.
- **Delegation:** follows are public, signed data, so trusting whoever someone follows is a local calculation, cut off by distance rather than narrowed by scope.
- **Building on others' changes:** a client can keep a feed it doesn't show, to fill gaps in threads.
- **Defaults:** a new user starts from the pub that invited them.
- **Assumptions:** one writer per key, timestamps the author claims, and trust taken from social follows.

[^intro]: The introduction, under "Scuttlebutt Protocol Guide".

[^keys]: "Keys and identities".

[^structure]: "Feeds", "Structure".

[^format]: "Feeds", "Message format".

[^signature]: "Message format", "Signature".

[^clocks]: "Epidemic Broadcast Tree (EBT) Replication", "Vector Clocks".

[^following]: "Following".

[^graph]: "Following", "Follow graph".

[^pubs]: "Pubs".

[^invites]: "Pubs", "Invites".
