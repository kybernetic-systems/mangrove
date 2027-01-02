---
description: How Radicle replicates and verifies Git repositories, with delegates, thresholds and seeding
aliases:
  - Radicle
  - Heartwood
  - Canonical branch
  - Seeding policy
url: https://radicle.xyz/guides/protocol
---

# Radicle Protocol Guide

Radicle's protocol guide describes Heartwood, "the latest generation of the Radicle protocol", a peer-to-peer network for code collaboration "built on top of Git".[^preamble] Each repository has an identity document that names its delegates and a threshold of their signatures, and the canonical default branch is the commit that enough delegates have each pushed to their own branches, so no single hosting location decides it.[^iddoc][^canonical] Every peer writes only its own signed namespace of a repository,[^storage] and a node's seeding policy decides which repositories it keeps.[^seeding] The guide is published on radicle.xyz, and names no authors or date.

We read a text copy of the web page on 2027-01-02.

## Delegates and the identity document

- The identity document holds "the DIDs of the repository's delegates and the threshold of delegate signatures required to authorize changes to the repository’s default branch."[^iddoc]
- "A delegate is an individual, group, or bot, identified by a DID", responsible for "merging patches, addressing issues, and modifying repository permissions."[^delegates]
- "A repository always begins with one delegate, its creator, and can eventually grow to multiple delegates."[^delegates]
- The repository's identifier comes from the document's first version, so "the document is able to change while the RID remains the same."[^rid] The guide doesn't say how many delegates must sign a change to the delegate set.

## Canonical branches by threshold

On a forge, "any one maintainer is allowed to update the branch." In Radicle, with a threshold of two of three delegates, when "two delegates have pushed the same commit to their master branches, that commit is recognized as the authoritative, canonical state of the repository."[^canonical] For now, only the default branch is decided this way.[^canonical]

Our reading: delegates endorse a commit by putting it on their own branches, and a commit brings its history along, so every earlier commit in it becomes canonical too, whoever wrote it.

## Each peer writes only its own namespace

A peer's namespace is its "own space for making changes to the repository without affecting other namespaces. The peer is the sole owner and writer of this namespace, identified, and verified, by their Node ID."[^storage] "Given an RID and a Radicle repository clone, anyone can retrieve the initial identity document and authenticate all subsequent repository updates without a trusted third party", a model that "draws inspiration from The Update Framework (TUF)".[^sigrefs]

## Seeding policies

A node's seeding policy "establishes the repositories they are interested in and sets the rules for data retention, and synchronization".[^seeding] Seed nodes range "from public seed nodes that openly seed all repositories to community seed nodes that selectively seed repositories from a group of trusted peers."[^seeding]

Our reading: a seeding policy decides what a node replicates, while the identity document, the same for every peer, decides whose commits count.

## Collaborative objects

Issues, patches and the identity document are collaborative objects, graphs of Git commits unioned "in a non-destructive, idempotent way", and "If a merge function cannot be defined, a COB may be configured to treat this as a conflict which can be bubbled up to the user."[^concurrency] Issues point to the identity document's graph, "allowing for inspection of the document at evaluation".[^concurrency] Our reading: an operation that points to the version of the policy it was made under could be judged by the authority in force at that point in the causal order, without a clock.

If a node's key "is either lost or compromised, one will have to generate a new node identity."[^nid]

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** seeding decides what a node keeps, separately from whose changes count.
- **Endorsements:** a threshold of delegates agreeing on a commit by each pushing it.
- **Delegation:** a flat set of delegates in one versioned document.
- **Defaults:** one delegate, the creator, with a threshold of one.
- **Assumptions:** one set of delegates per repository, shared by every peer.

[^preamble]: The opening paragraphs, before "Introduction".

[^seeding]: "Nodes", "Seeding Repositories".

[^nid]: "Nodes", "Node Identifiers (NIDs)".

[^delegates]: "Repositories", "Delegates".

[^iddoc]: "Repositories", "Identity Document".

[^rid]: "Repositories", "Repository Identifier (RID)".

[^storage]: "Local-First Storage".

[^canonical]: "Trust through Self-Certification", "Canonical Branches".

[^sigrefs]: "Self-certifying Repositories", "Signed Refs".

[^concurrency]: "Collaborative Objects", "Concurrency & Consistency".
