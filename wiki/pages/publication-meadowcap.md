---
description: Willow's capabilities, with owned and communal namespaces and delegation narrowed by area
aliases:
  - Willow capabilities
url: https://willowprotocol.org/specs/meadowcap/
year: 2025
---

# Meadowcap

Meadowcap is the capability system of the Willow protocol, specified on the protocol's website with the status "Final (as of 21.11.2025)".[^status] A capability is a signed token from the owner of some data. It grants a key read or write access to an area of the data, and its holder can pass it on, narrowed to a smaller area, by signing it over to another key. Any peer can check the chain of signatures without asking anyone.[^overview] The spec has two models of ownership, owned and communal namespaces, and no way to revoke a capability. Instead, an owner hands out capabilities that expire, and overwrites unwanted data.[^overview] The copy names no authors.

We read a text conversion of the web page, with the HTML beside it, on 2027-01-02.

## Who owns what

A capability is "an unforgeable token that bestows read or write access for some data to a particular person, issued by the owner of that data", and a peer "will not integrate data created by Alfie in a subspace owned by Gemma, unless the data is accompanied by a capability proving that Gemma gave write access to Alfie."[^overview] Namespace IDs and subspace IDs are public keys.[^params]

- **Communal namespaces:** "each subspace is owned by a particular author".[^overview] "Every CommunalCapability with zero delegations is valid", and it grants "the subspace area of the user_key".[^communal]
- **Owned namespaces:** "the person who created the namespace is the owner of all its data".[^overview] The namespace key signs an initial authorisation of a user key, which grants "the full area".[^owned]
- **No mixing:** "It should be impossible to have people believe they work in a communal namespace, for example, only to later present an OwnedCapability that allows you to read or edit all their Entries."[^together]

In an owned namespace, the owner "can also remove or change anything written by Alfie or Betty", but "Owen cannot impersonate anyone", because each entry must be signed by the capability's receiver.[^overview][^writing] The spec presents the two models as a trade-off between moderators with power over a space and "an uncomfortable level of control and power".[^overview]

## Scope: areas

A capability answers four questions: "To whom does it grant access? Does it grant read or write access? For which Entries does it grant access? And finally, is it valid or a forgery?"[^caps] Its scope is its access mode, its namespace and its granted area: "Restrictions can limit access by subspace_id, by path, and/or by timestamp."[^overview] Areas are defined in another Willow spec, which we haven't read.

## Delegation and restriction

"Alfie can mint a new capability for Betty by signing his own capability together with her public key", and "Betty can mint one (or several) for Gemma, and so on."[^overview] A delegation is valid only if the previous capability is valid, "the granted area of prev_cap includes new_area", and the previous receiver signed the handover.[^communal][^owned]

Our reading: a delegation entry holds only an area, a key and a signature, so a delegated capability keeps its namespace and access mode, and can only narrow its area. The copy sets no limit on how long a chain can be.

## Verification

"Verifying whether a delegated capability bestows access rights is done recursively: check that the last delegation step is accompanied by a valid signature, then verify the capability that was being delegated."[^overview] An entry may be written when its capability is valid, grants write access, covers the entry, and its receiver signed the entry.[^writing]

Our reading: the capability carries the whole chain, so a peer needs no server, directory or clock to check it.

Write access control "is baked into the Willow data model", but "read access control resides in the replication layer", where peers must "cooperate in sending Entries only to peers who have presented a valid read capability".[^reading]

## No revocation, but expiry and overwriting

The copy describes no way to revoke a capability. Instead, "Owen might only give out capabilities that are valid for one week at a time." To remove what Alfie wrote, Owen writes entries into Alfie's subspace "whose timestamp lies two weeks in the future", which overwrite Alfie's entries, and at the end of the week Owen "probably will not give Alfie a new capability".[^overview]

Our reading: expiry rests on the timestamps in entries, which writers choose, as Owen's entries from the future show. The copy doesn't say what stops someone whose capability has expired from writing entries dated back into its window.

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** write authority scoped by namespace, subspace, path and time. Every peer accepts changes by one fixed rule, a valid capability, rather than its own choice of whom to trust.
- **Delegation:** chains in which authority can only narrow, checked by signatures alone.
- **Revoking trust:** no revocation, only expiry and overwriting, which rely on timestamps writers choose.
- **Defaults:** in a communal namespace every key can write its own subspace, and in an owned namespace nobody can write without the owner's signature.
- **Assumptions:** one owner key per namespace or subspace, and peers that agree on each namespace's kind.

[^status]: The status line under the table of contents.

[^overview]: "Overview".

[^params]: "Parameters".

[^caps]: "Capabilities", its opening paragraph.

[^communal]: "Capabilities", "Communal Namespaces".

[^owned]: "Capabilities", "Owned Namespaces".

[^together]: "Capabilities", "Bringing Everything Together".

[^writing]: "Usage With Willow", "Writing Entries".

[^reading]: "Usage With Willow", "Reading Entries".
