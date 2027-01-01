---
description: What we mean by system, component, interface, plugin, patch, copy, conflict and identity
aliases:
  - Product glossary
  - Product vocabulary
  - Terminology
---

# Mangrove's vocabulary

The words we use for Mangrove's parts and ideas, with what each one means in the product. Some are still being settled, and their entries say so. Some words mean something else when we talk about GitHub: owners, organizations and bot accounts there are described in [The organization's access](reference-organization-access.md) and [Why Claude has its own account](explanation-bot-accounts.md).

## Building

### Mangrove

The one app. It's a general app on which specialized services are built.[^agreed]

### System

A self-contained set of components, built in Mangrove, such as a task list. A system works with other systems only through their interfaces.[^agreed]

### Component

A part of a system, such as a table, a view, a form, a workflow or an interface.[^components]

### Interface

A system's controlled way in for the outside world, like an API. Other systems use a system through its interfaces, without touching its internals.[^agreed]

### Plugin

A reusable set of systems. Installing a plugin gives you systems that you're free to change. A plugin can also carry network settings, such as a chat plugin's relay servers, which the people who install it can keep, replace or leave out.[^agreed]

## History

### Patch

The record of one transaction that changed the database, with its metadata. A transaction that only reads, such as the query behind a view, makes no patch.[^agreed] [How Mangrove keeps history](explanation-history-and-conflicts.md) explains patches, and [Patch theory](explanation-patch-theory.md) the theory behind them.

### Copy

What each person keeps on their own devices: the data they're allowed to see, made of the patches they've chosen to include.[^agreed]

### Conflict

What two sets of changes have when they're ambiguous, because applying them in different orders gives different states, or when together they produce an invalid state.[^agreed] A person resolves it, by hand or through a policy,[^resolve] before their copy integrates the patches, and the resolution is itself a patch.[^resolve-first]

### Resolution

A patch that resolves a conflict. It depends on every patch in the conflict, so other copies take it with them and don't resolve the conflict again.[^resolve-first]

### Branch

A line of work in a copy. Switching from one branch to another undoes the patches only the old branch has and applies the ones only the new branch has, in one operation.[^inverses] How branches relate to the patches a copy includes isn't decided yet.

### Snapshot

A copy of the database at one point, which names the patches it contains. People can keep snapshots to go back in time, to give a new peer, or to prune the patches before them, if and when their policy says.[^snapshots]

### Integration policy

How someone's patches are brought into your copy, such as by hand or automatically. You choose it when you give them access.[^agreed] The default isn't decided: [#65](https://github.com/kybernetic-systems/mangrove/issues/65).

## Identities

### Identity

A key pair that identifies a user, an organization, a bot or a device. Identities can be rotated and revoked.[^agreed] How is researched in [#66](https://github.com/kybernetic-systems/mangrove/issues/66).

### User

A real person. A user has one main identity and a separate identity for each of their devices.[^agreed]

### Organization

Any group that owns things as one, such as a company or a group of friends. It's treated as a person, so it can own data and systems, and it outlives any one user. It has no members: users and organizations alike share data and systems and set up governance.[^agreed] It may be renamed "group",[^agreed] which [#66](https://github.com/kybernetic-systems/mangrove/issues/66) considers.

### Director

A role in an organization. Its founder is its first director, and an organization can have several directors.[^agreed] The role may be renamed "admin",[^agreed] which [#66](https://github.com/kybernetic-systems/mangrove/issues/66) considers.

### Bot

An agent with its own identity, which acts for its owner, a user or an organization. A bot owns nothing.[^agreed]

### Owner

The user or organization that a piece of data or a system belongs to. The owner decides who gets which parts of it, and is responsible for its security.[^agreed][^security]

[^agreed]: [#67](https://github.com/kybernetic-systems/mangrove/issues/67), "What was agreed".

[^components]: [Call the parts of a system components](decision-call-parts-components.md)

[^resolve-first]: [Resolve conflicts before integrating them](decision-resolve-conflicts-before-integrating.md)

[^resolve]: [Leave conflict resolution to people](decision-people-resolve-conflicts.md)

[^security]: [Make owners responsible for their information's security](decision-owners-secure-their-information.md)

[^inverses]: [Store each patch's inverse in it](decision-store-inverses-in-patches.md)

[^snapshots]: [Offer snapshots and pruning, and leave when to use them to policy](decision-leave-snapshots-to-policy.md)
