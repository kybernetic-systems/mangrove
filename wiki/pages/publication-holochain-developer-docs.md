---
description: Holochain's docs on deterministic validation, warrants, chain forks and capability grants
aliases:
  - Holochain
  - Warrants
  - Source chain
  - Membrane proof
  - Capability grant
url: https://developer.holochain.org/
---

# Holochain developer documentation

Holochain's developer documentation describes a peer-to-peer framework in which each person writes only to a signed, hash-linked journal of their own, the source chain, and peers chosen by address validate what others publish against one set of rules that the application's code defines.[^sc-store][^dht-witnesses][^val-purpose] A validation rule must give the same answer whoever runs it and whenever, so it may look only at data named by hash that can't change.[^b-design][^val-nondet] An author who breaks a rule gets a warrant, a signed proof that peers check for themselves before they block the author.[^dht-witnesses][^val-warrant] Access to a person's functions is given by capability grants on their own chain, which they revoke by deleting the grant.[^cc-secure] The pages are on Holochain's developer portal. They give no publication date, but the portal's navigation lists compatibility tables for Holochain 0.6 and 0.7.[^nav]

We read six pages as one source, the Learn pages "The Source Chain", "The DHT", "Validation" and "Calls and Capabilities", and the Build pages "Validation" and "Capabilities", from the live site, converted to text, on 2027-01-02.

## Source chains and forks

- **One writer per chain.** Only the chain's owner "has the authority to write to it; it lives on her device and each entry must be signed by her private key".[^sc-store] Each action "includes the hash of the previous action, a timestamp, and the entry’s type".[^sc-tamper]
- **The genesis records** hold the hash of the DNA, whose record "claims that your Holochain runtime has seen and is abiding by those rules", then the agent's membrane proof, then the agent's public key, which every later signature must match.[^sc-store]
- **An owner can rewrite their own history.** Hashes catch third parties, but "anyone can modify their own source chain, recreate the hashes and signatures, and create a perfectly valid, but wrong, alternate history for themselves". The documentation's answer: "somebody will notice."[^sc-tamper]
- **Agent activity authorities notice.** Every action goes to the peers whose address range covers the author's public key. These peers "can check your entire history to see if you’ve already published an action that shares a previous action hash and chain sequence number with the one you’re trying to publish".[^dht-history] They also check that a chain is unbroken, "with timestamps and sequence indices that don’t go backwards".[^val-system]
- **A fork condemns the author.** System validation treats a fork as a validation error "and applies it to the whole chain and its author rather than the two operations that caused the fork". Authorities that haven't seen the fork yet "may temporarily disagree with those who have seen it, but eventually all authorities will agree once they receive the same set of operations".[^val-forks]
- **Accidental forks aren't solved.** Restoring a device from a backup and publishing again creates a fork: "We plan to address this scenario in a way that balances security and usability."[^val-forks]

Our reading: because each chain is linear and authorities compare every action with the author's earlier ones, an author can't slip an action in behind their own later actions without a detectable fork. An author whose last published action came before some event can still append a new action with a forged timestamp, because the only timestamp check is that it doesn't go backwards within the author's own chain.

## Validation: one rule, deterministic

- **One shared rule.** "The purpose of validation is to empower a group of individuals to hold one another accountable to a shared set of rules."[^val-purpose] Authorities validate with "their own copy of the validation rules", and treat "every piece of data as suspect until they can personally verify it".[^val-peer]
- **Determinism.** "Validation rules must always yield the same true/false outcome for a given operation regardless of who is validating them and when", and "Holochain prevents your validation callbacks from calling any non-deterministic host functions."[^b-design]
- **Three outcomes.** A validation function returns valid, "Invalid, with an error message", or "Unresolved dependencies", with the addresses it couldn't fetch, in which case validation is scheduled "for retry later".[^val-nondet] Authorities accept, reject, or mark an operation "for retry if not all information it depends on is available".[^dht-witnesses]
- **Invalid data counts as malice.** Every peer has the rules and is expected to check what it authors, so "invalid data is treated as an intentionally malicious act".[^b-intro] The author's own software runs the same rules before committing, to keep the author from publishing data "that could make you look like a bad actor".[^val-authoring]
- **What rules can express.** They include "Access membranes", which decide who may join, "Privileges", which "define who gets to do what" by the type of action, and "Rate limiting".[^val-uses] Things that need "human discretion, like content moderation and code-of-conduct enforcement, are also challenging to encode unambiguously".[^val-guide]

## What a validator may look at

- **The function can "base its result on context such as the author’s history or any data that the action may reference"**, but only data that can't change. Entries, actions and "entire sequences of a source chain" can be fetched by hash. But "collections such as links on a base or full agent activity reports can’t be retrieved, because they change over time and would lead to non-determinism". Reading the time, "the cell owner’s own state", random numbers and calls to other cells are disallowed "for the same reason".[^val-rules][^val-nondet] The Build page lists the retrieval functions allowed: `must_get_action`, `must_get_agent_activity`, `must_get_entry` and `must_get_valid_record`.[^b-host]
- **Dependencies point backwards and are named explicitly.** "An action can only have dependencies on prior actions in a source chain, not subsequent actions", and each action "already has a built-in dependency on the action preceding it on an agent’s source chain".[^b-design] A reference to each dependency "must be able to be constructed from the action data alone".[^val-guide]
- **Each action is validated alone.** Actions written in one atomic transaction "are not validated together as an atomic transaction".[^b-design]
- **Validation is inductive.** A rule can check an operation only against "its immediate dependencies only, assuming that, if the agents holding the dependencies don’t report any problems, they’ve applied the same inductive reasoning".[^val-guide] "As long as you trust a decent number of your peers to be playing by the rules, the validation result attached to the most recent entry ‘proves’ the validity of all the entries before it."[^val-remember]

Our reading: this is the first of the two checks that [storage and execution authorization](concept-storage-and-execution-authorization.md) separates, a final verdict against a change's fixed past. Holochain has no second, revisable check against concurrent changes. The exception is a fork, whose verdict can change as authorities receive more operations.

## Warrants and blocking

- **A warrant is "a signed proof that the author has broken a rule".** The validator publishes it to the author's agent activity authorities, "who keep the warrant on file".[^dht-witnesses] An authority asked for invalid data "can return the warrant in place of the actual data", and anyone can consult the agent activity authorities to "get all warrants at once".[^val-remember]
- **Receivers check a warrant before acting on it.** A peer first tries "to fetch and validate the warranted data themselves. If it’s valid, they add the warranted agent to their network block list, stopping all incoming and outgoing communications with them. If it’s invalid, they block the malicious warrant issuer."[^val-warrant]
- **Blocking is personal and spreads by gossip.** The documentation presents validation as a reason for "personal defensive action".[^val-lead] In its example, validators add the author "to their permanent block lists", and in the end everyone ignores her, "which effectively ejects her from the DHT".[^val-peer] The Build page says this is partly future work: "Currently Holochain can inform agents about invalid data when asked. In the future it’ll also take automatic defensive action by putting a malicious author into an agent’s network block list".[^b-intro]
- **Blocking for other reasons is planned.** "Application-level blocking" is marked "an unimplemented feature". It would cover ejections that "require human discretion, would need too much processing power to validate properly, or aren’t the result of an invalid action", such as "an employee’s departure from a company", and such blocks "can also be temporary".[^val-appblock]

## Revoking a privilege

The documentation names the problem back-dating poses: "Action timestamps come from the author’s local clock and can be forged. This makes it challenging to implement validation for cases where a privilege may be revoked." It suggests "getting a signed timestamp from a trusted third party, or getting a signed proof from the administrator that the privilege is still active".[^val-guide]

## Membrane proofs

A new agent's membrane proof, "an invite code, an employee ID signed by the HR department, or a proof of paid subscription fees", is checked by existing peers, who "determine whether the cell should be allowed to join them".[^sc-store] Membrane proofs and capability grants are "validated by all integrity zomes".[^val-nondet] A genesis self-check pre-validates the proof without network access, so that a newcomer doesn't commit one "that would forever bar her from joining the network".[^val-genesis]

## Capability grants

- **Grants cover calls to a person's own functions.** "one agent is in complete control of a resource but can delegate control to another agent via public zome functions protected by ‘capability tokens’."[^cc-secure]
- **Three kinds.** An unrestricted grant needs no token. A transferable grant needs a secret, and "it’s impossible to control who the possessor of a secret shares it with". An assigned grant needs the secret and a call signed "with an authorized key", and binding the grant to keys "prevents unauthorized use if the secret gets leaked".[^b-cap-levels][^b-cap-assigned]
- **Granting and revoking.** The grantor writes "a capability grant entry to their source chain". Holochain checks every incoming call against "an existing grant", and "When a grantor wants to revoke or modify access, they simply delete or update that grant entry."[^cc-secure] The Build page's example keeps a memo in the grant because "This makes it possible to audit and revoke it later."[^b-cap-transfer]
- **The grantor does the work.** In a remote call, "everything that happens — reads and writes, signals, and even calls to other cells — happens from Alice’s perspective". In the ghost-writer example, Alice's function "republishes Bob’s post as if it were Alice".[^cc-remote][^cc-lifecycle] Alice "can even ‘sub-delegate’ agency that others have delegated to her", but the pages don't say how, or whether sub-delegated authority narrows.[^cc-remote]
- **Defaults.** A cell's functions "aren’t accessible to anyone except the author until the agent creates capability grants for them", and calls under the same key get the "author grant" without an explicit grant.[^b-cap-create][^cc-author] The pages recommend that "a minimally permissive capability should be granted to a caller".[^cc-client]

Our reading: a delegated write is checked live, by the grantor's own software, against the grant as it stands at the moment of the call, and it is then signed as the grantor's own record. So a revoked grant can't be back-dated. Revocation acts only going forward, and it leaves what was written under the grant alone, because those records are the grantor's. The price is that the grantor's device has to be online for every delegated write.

## Not found

The pages don't say what becomes of records an agent published validly before a warrant or a fork, beyond the fork rule's "whole chain and its author".[^val-forks] They also don't say what becomes of others' records that depend on data later found invalid. Among its further reading, the Validation page lists "Monotonicity of entailment, a useful principle for writing validation functions that update entries without invalidating old ones".[^val-more]

## Where we use it

- **Policies and assumptions:** one shared, deterministic rule for all peers, against Mangrove's per-copy policies. See [Convergence under different trust policies](problem-convergence-under-different-trust-policies.md) and [Storage and execution authorization](concept-storage-and-execution-authorization.md).
- **Revoking trust:** capability grants revoked by deleting them, blocking on a verified warrant, a fork applied to the whole chain, and planned temporary blocks. See [Revoking trust](problem-revoking-trust.md).
- **Back-dating:** forgeable timestamps, linear chains that make an author's self-contradiction detectable, and delegated writes executed by the grantor. See [Back-dating](problem-back-dating.md) and [Hash-linked history](concept-hash-linked-history.md).
- **Building on others' changes:** inductive validation and explicit backward dependencies.
- **Delegation:** capability grants and sub-delegation.
- **Defaults:** the author grant, no access for others until granted, and admission by membrane proof.

[^sc-store]: "The Source Chain: A Personal Data Journal", "Source chain: your own data store", <https://developer.holochain.org/concepts/3_source_chain/>, read 2027-01-02.

[^sc-tamper]: "The Source Chain: A Personal Data Journal", "Detecting third-party tampering", <https://developer.holochain.org/concepts/3_source_chain/>, read 2027-01-02.

[^dht-witnesses]: "The DHT: A Shared, Distributed Graph Database", "A cloud of witnesses", <https://developer.holochain.org/concepts/4_dht/>, read 2027-01-02.

[^dht-history]: "The DHT: A Shared, Distributed Graph Database", "Detecting attempts to rewrite history", <https://developer.holochain.org/concepts/4_dht/>, read 2027-01-02.

[^val-lead]: "Validation: Assuring Data Integrity", the opening paragraph, <https://developer.holochain.org/concepts/7_validation/>, read 2027-01-02.

[^val-remember]: "Validation: Assuring Data Integrity", "‘Remembering’ validation results", <https://developer.holochain.org/concepts/7_validation/>, read 2027-01-02.

[^val-rules]: "Validation: Assuring Data Integrity", "How validation rules are defined", <https://developer.holochain.org/concepts/7_validation/>, read 2027-01-02.

[^val-nondet]: "Validation: Assuring Data Integrity", "Non-determinism in validation functions", <https://developer.holochain.org/concepts/7_validation/>, read 2027-01-02.

[^val-authoring]: "Validation: Assuring Data Integrity", "The lifecycle(s) of a validation", "Authoring", <https://developer.holochain.org/concepts/7_validation/>, read 2027-01-02.

[^val-peer]: "Validation: Assuring Data Integrity", "The lifecycle(s) of a validation", "Peer validation", <https://developer.holochain.org/concepts/7_validation/>, read 2027-01-02.

[^val-warrant]: "Validation: Assuring Data Integrity", "What happens when an agent encounters a warrant?", <https://developer.holochain.org/concepts/7_validation/>, read 2027-01-02.

[^val-purpose]: "Validation: Assuring Data Integrity", "Use cases for validation", its opening sentence, <https://developer.holochain.org/concepts/7_validation/>, read 2027-01-02.

[^val-uses]: "Validation: Assuring Data Integrity", "Use cases for validation", <https://developer.holochain.org/concepts/7_validation/>, read 2027-01-02.

[^val-guide]: "Validation: Assuring Data Integrity", "Guidelines for writing validation rules", <https://developer.holochain.org/concepts/7_validation/>, read 2027-01-02.

[^val-system]: "Validation: Assuring Data Integrity", "System-level validation and validation-like things", "Hashes, signatures, and chain continuity", <https://developer.holochain.org/concepts/7_validation/>, read 2027-01-02.

[^val-forks]: "Validation: Assuring Data Integrity", "Source chain forks", with its note "Source chain forks can happen accidentally", <https://developer.holochain.org/concepts/7_validation/>, read 2027-01-02.

[^val-genesis]: "Validation: Assuring Data Integrity", "Genesis self-check", <https://developer.holochain.org/concepts/7_validation/>, read 2027-01-02.

[^val-appblock]: "Validation: Assuring Data Integrity", "Application-level blocking", <https://developer.holochain.org/concepts/7_validation/>, read 2027-01-02.

[^val-more]: "Validation: Assuring Data Integrity", "Learn more", <https://developer.holochain.org/concepts/7_validation/>, read 2027-01-02.

[^cc-remote]: "Calls and Capabilities: Communicate With Other Components And Peers", "Remote call", <https://developer.holochain.org/concepts/8_calls_capabilities/>, read 2027-01-02.

[^cc-secure]: "Calls and Capabilities: Communicate With Other Components And Peers", "How to secure functions against unauthorized use", <https://developer.holochain.org/concepts/8_calls_capabilities/>, read 2027-01-02.

[^cc-author]: "Calls and Capabilities: Communicate With Other Components And Peers", "Author grant", <https://developer.holochain.org/concepts/8_calls_capabilities/>, read 2027-01-02.

[^cc-client]: "Calls and Capabilities: Communicate With Other Components And Peers", "Giving a client a capability", <https://developer.holochain.org/concepts/8_calls_capabilities/>, read 2027-01-02.

[^cc-lifecycle]: "Calls and Capabilities: Communicate With Other Components And Peers", "The lifecycle of a call", step 7, <https://developer.holochain.org/concepts/8_calls_capabilities/>, read 2027-01-02.

[^b-intro]: "Validation" (Build), the introduction and its "Info" note, <https://developer.holochain.org/build/validation/>, read 2027-01-02.

[^b-design]: "Validation" (Build), "Design considerations", <https://developer.holochain.org/build/validation/>, read 2027-01-02.

[^b-host]: "Validation" (Build), "Available host functions", <https://developer.holochain.org/build/validation/>, read 2027-01-02.

[^b-cap-levels]: "Capabilities" (Build), "Capability-based security, updated for agent-centric applications", <https://developer.holochain.org/build/capabilities/>, read 2027-01-02.

[^b-cap-create]: "Capabilities" (Build), "Create a capability grant", its note "Capabilities have to be created in every cell", <https://developer.holochain.org/build/capabilities/>, read 2027-01-02.

[^b-cap-transfer]: "Capabilities" (Build), "Transferrable", the code comment in the example, <https://developer.holochain.org/build/capabilities/>, read 2027-01-02.

[^b-cap-assigned]: "Capabilities" (Build), "Assigned", <https://developer.holochain.org/build/capabilities/>, read 2027-01-02.

[^nav]: The portal's navigation on each page, "Resources", "Compatibility Tables", <https://developer.holochain.org/>, read 2027-01-02.
