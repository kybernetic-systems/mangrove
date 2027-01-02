---
description: Each copy's policy is a signed patch that can follow others', with its own exceptions applied last
date: 2027-01-02
deciders:
  - Aadit Shah
aliases:
  - Policy as a patch
  - Following a policy
  - Trust policy storage
---

# Keep each copy's trust policy as a signed patch

Each copy's trust policy is a signed patch in Mangrove's history, rooted in the copy's own policy, which can follow other people's published policies and adds exceptions of its own that apply last.

## Context

Under [Let each copy choose whom it trusts](decision-let-each-copy-choose-whom-it-trusts.md), every copy has a policy, and a team follows its leader's. [#70](https://github.com/kybernetic-systems/mangrove/issues/70) asked how a policy is expressed, whether it's data, and how it's delegated. The research, in [Trust in peer-to-peer systems](reference-trust-in-peer-to-peer-systems.md), items 1 and 2 of its recommended design, compares the options, and [#94](https://github.com/kybernetic-systems/mangrove/pull/94) holds the review that shaped them.

What mattered:

- A team can share one policy, and each member can still refuse or trust someone the leader doesn't.
- A policy names what it scopes without depending on data that its own scopes let people change.
- A copy can keep its refusals private, since they show whom it distrusts.
- Following two people who refuse each other shouldn't make the result undefined.

## Options

1. **Keep each policy on its own copy, unshared,** as SPKI's ACLs, OpenPGP's trust database and Monotone's trust hooks are.
   - Pros: simple, private, and no one else's statements can change it.
   - Cons: a team can't share one policy, so every member has to copy the leader's rules by hand and keep them in step.
2. **One policy for the group, replicated as data,** as Wobber and others, Matrix and gittuf keep it.
   - Pros: policy changes travel with the data, and everyone applies the same rules.
   - Cons: it's the one-rule-for-all model that the earlier decision rejected: a member can't add exceptions of their own.
3. **Each copy's policy as a signed patch, which can follow others' policies,** as RT's linked roles trust whoever another principal trusts, RT⊖ adds exceptions, and Matrix's moderation lists publish refusals that each subscriber applies under its own authority.
   - Pros: teams share a policy by following it, and members keep their own exceptions. Policies sync and keep history like any other patch.
   - Cons: a refusal in a followed policy takes effect only when the copy receives it, so whoever controls a copy's peers can delay it, and so can a thief with the leader's key who adds grants. Negative statements in followed policies need care to stay well defined.

For naming what a rule scopes, the options were names by value, such as "rows whose team is mine", and names by identifier. Secure RDTs name fields by key, not value, because "malicious users may try to widen the scope of their privileges by writing to fields that are used in the security policy".

## Decision

Option 3, with these rules:

1. **A policy is a signed patch** whose rules give scopes over tables, rows and columns to keys or roles. Scopes name tables, rows and columns by their identifiers, not by values in them. Policies aren't rows in the tables that data scopes cover, so no data scope lets anyone write policy.
2. **A copy can keep parts of its policy to itself,** such as its refusals.
3. **A copy's root is its own policy.** It can follow another person's published policy within a scope, tracking it as it changes, and its own exceptions and endorsements apply last, over everything it follows.
4. **Each followed policy is evaluated in its own tree.** Its refusals reach patches and the grants in its own tree, but not the other policies the copy follows, so two leaders who refuse each other both have their refusals applied, without a cycle. The copy's own rules sit above every tree it follows.
5. **Grants and refusals in a followed policy take effect when the copy receives them.**

It was chosen because it's the only option that lets a team share a policy while each copy keeps the last word, which the earlier decision requires.

## Consequences

- A copy's own exceptions override only the patches it receives: a copy that syncs only from a leader who doesn't pass on what it refuses gets the leader's refusals anyway, as ORCHESTRA's downstream peers lose what those upstream distrust.
- On a copy that follows two leaders who refuse each other, each leader's patches are refused by the other's policy, so both lose them there, the outcome [Order authority by a tree of grants](decision-order-authority-by-a-tree-of-grants.md) rejects among grants in one tree. The copy's own exceptions and endorsements can keep either leader's patches, since they apply last.
- Whether a followed policy's refusals reach grants inside another followed policy's tree, and whether a followed policy can itself follow others, are left open.
- Whether followed policies need freshness, such as expiry or regular re-signing, and whether grants in a followed policy need a threshold before they widen what a copy accepts, are left open. [Trust in peer-to-peer systems](reference-trust-in-peer-to-peer-systems.md) lists them under Still open.
- How a scope is named waits on [#64](https://github.com/kybernetic-systems/mangrove/issues/64), and how roles fit is left open.
- People need an interface that shows what a copy follows and why a patch was refused. Whether people can read and set policies correctly has to be tested with people.
