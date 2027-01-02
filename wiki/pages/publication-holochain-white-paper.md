---
description: "Holochain's agent-centric design: source chains, shared validation rules, warrants, countersigning"
aliases:
  - "Holochain: Distributed Coordination by Scaled Consent, not Global Consensus"
  - Holochain white paper 2.0
  - Scaled consent
  - Source chain
  - Warrants
url: https://www.holochain.org/documents/holochain-white-paper-2.0.pdf
authors:
  - Eric Harris-Braun
  - Arthur Brock
  - Paul d'Aoust
year: 2024
---

# Holochain: Distributed Coordination by Scaled Consent, not Global Consensus

"Holochain: Distributed Coordination by Scaled Consent, not Global Consensus", version 2.0 of Holochain's white paper, by Eric Harris-Braun, Arthur Brock and Paul d'Aoust, describes a peer-to-peer framework with no global state. Each agent signs its own actions into a hash chain of its own, its source chain. Every agent in an application's network validates others' data by the same deterministic rules, the application's DNA, whose hash is the first record of every chain.[^p4][^p19] The rules are shared, not chosen by each peer: a chain that begins with a different DNA hash belongs to "a different network playing by a different set of rules".[^p19] Peers that find invalid data publish warrants that prove it, and each peer decides for itself whom to block.[^p30][^p31] Countersigning lets several agents, or a majority of a pool of witnesses, sign one action atomically.[^p12] The paper is dated 2024-11-08 and published on Holochain's website, with an implementation spec for Holochain 0.3.0 beta as its appendix.[^p2][^p32]

We read a text copy extracted from the PDF on 2027-01-02. The page numbers below are the ones printed at the foot of each page. The first page is numbered 2, so a printed number is one more than the page's place in the PDF.

## Source chains and forks

- **One author per chain.** Each agent is "the sole authority for changing their state", and its log "contains only actions of this agent".[^p3]
- **What an action names.** Each action holds the hash of its author's previous action, a sequence number and a timestamp, and timestamps "are understood to be an expression of local time only".[^p4][^p10] An action that relies on another agent's data names those actions: "When an agent’s action has logical dependencies on another agent’s data, they must reference the hash of those action(s) to provide explicit ordering."[^p4] Our reading: an action names everything its author had done before, but of other agents' work only what it relies on.
- **Forks are bad actions.** Two actions that name the same previous action fork the chain, as in a double spend: "Each looks valid on its own, but taken together they demonstrate an invalid chain fork."[^p7] Authors must publish every action to the neighbourhood of their own key, so a fork "will be easily and immediately detected by simply detecting more than one action linked to the same previous action".[^p11] Holochain's base rules treat a fork as a bad action.[^p30]
- **Back-dating by forking.** After countersigning with Bob, Alice could commit a new action at an earlier position in her chain. If its timestamp comes before the transaction, "it could appear that Bob had knowingly participated in a transaction with a malicious actor". The beta "does not offer fork finality protections for source chains". Later versions will add "meta-data hardening": once gossip has settled, "something between 5 to 15 minutes", later changes that would conflict, such as a fork, "can be rejected".[^p13]
- **Honest forks.** Restoring from an old backup "will appear as a rollback and fork to validators". Holochain lets a good-faith actor add "a Record repudiating such an unintentional chain fork".[^p12] The spec lists a Withdrawn status for this, but only as a placeholder, not yet implemented.[^p60] Its call for restoring chains from backup warns against creating forks.[^p85]

## One set of rules for each network

- **Shared rules.** The DNA defines "data structures, linking patterns, validation rules, business logic, and roles which are used and mutually enforced by all participating agents".[^p4] In each application "one set of rules is mutually enforced by all users".[^p17]
- **Deterministic validity.** The "final evaluation of valid/invalid status for each datum must be consistent across all nodes and all time spans", and "missing dependency" is allowed as an interim result.[^p18] "Logically, once any peer has identified that a state change is invalid, no peers should identify it as valid."[^p6]
- **What converges.** Authorities for an address converge, because the DHT works as a CRDT.[^p18] "Any two peers who receive the same set of DHT operations will arrive at the same database state without need of a coordination protocol."[^p59] There is still no global state: the system guarantees eventual consistency "(though not uniform global state)",[^p12] and no copy is canonical.[^p10]
- **Strictness is chosen by the application.** "Some applications may require stricter validation because they contain high-value data with weak trust relationships between peers."[^p6]
- **What a rule can require.** Validation rules cover content, structure, sequence, process ("a transaction must be approved and signed by a notary"), behaviour, and dependency ("an editor can only make changes if another agent has given them prior authorization").[^p6] A rule can check "certificates permitting them to play a certain role".[^p9] Our reading: endorsement and delegation are written into the shared rules, not into a peer's own policy.
- **Capabilities gate calls, not data.** Grants of four kinds (Author, Assigned, Transferable, Unrestricted) decide who may call an agent's functions. They are recorded on the grantor's chain, and the Author grant "is granted to all zome functions".[^p30] Our reading: they govern calls to an agent's node, not whose records others accept.

## Validation, storage and gossip

- **Validate before storing.** "Agents validate received Actions before storing or sharing them."[^p8] The peers whose keys are near a record's hash store and validate it, and each game sets how many copies they keep.[^p11] They validate with "their own copy of the app’s validation rules".[^p13]
- **One honest validator is enough.** "Any single honest agent can detect and report any invalid actions", a "1 of N" trust model, and apps can reach "0 of N", where "nodes can always validate data for themselves, independent of what any other nodes say".[^p14]
- **Invalid data isn't served.** A request for invalid data returns "A warrant in place of data in the case that the data is invalid".[^p64] The `must_get_valid_record` check fails "if the record is marked as invalid by any contacted authorities".[^p41] Operations whose validation was abandoned, because dependencies stayed missing too long or validation used too many resources, "are not gossiped".[^p59] Rate limits on actions are specified but "not completed in the current implementation".[^p36]
- **Nothing is removed.** "Data can be marked as deleted, but it is never actually removed from the history of the agent who authored it."[^p6] A Purged status, erased "possibly by collective agreement to drop it", is a placeholder, and "The process of changing data to these two states is unimplemented."[^p60]
- **Validation against a snapshot.** A call's writes are validated against the chain head the call started from. If the head has moved, the call either fails or, for entries declared stateless, is validated again on the new head, which the paper calls "relaxed chain ordering".[^p20]

## Warrants and blocking

- **Bad actions.** A bad action is an attempt "to act in a way inconsistent with a DNA’s validation rules". Every agent started with the same rules, so any agent can check it.[^p30] A bad action is "unambiguously a consequence of malicious intent", because invalid data can be published only "by intentionally circumventing the validation process on the author’s device".[^p30]
- **Warrants.** A warrant is a negative validation receipt, sent "back to the author and their neighbors".[^p14] "Each Warrant must be self-proving." A node that receives one checks the actions it cites, and "If the actions pass validation, then the Warrant author is the bad actor." It then blocks whichever agent is at fault and reports the warrant to that agent's activity authorities.[^p30][^p31] The spec's warrant proofs are an invalid chain operation and a chain fork.[^p56] An agent's status includes any valid warrants against it.[^p61]
- **Blocking is local.** "There is no global blocking of a bad actor. Each agent must confirm for themselves whom to block."[^p31] Blocking also serves "local, voluntary self-defense against whatever nodes someone might interpret as malicious, or simply ending communication with peers that are no longer relevant (e.g., a terminated employee)".[^p31]
- **Co-signers share the blame.** When a countersigned transaction fails validation, validators "add both parties who signed the transaction to their blocked peers list".[^p4]
- **Earlier data.** The paper doesn't say what happens to a warranted agent's earlier valid records. Our reading: they stay valid, since validity is meant to hold "across all nodes and all time spans", while blocking stops interaction.[^p18][^p31]
- **Keys.** Key rotation is "subject to rules defined by the agent and enforced by their peers".[^p18] Revoking keys and recovering from stolen keys or devices is left to a DPKI, the DeepKey app, whose specification is "outside of the scope of this paper".[^p15]

## Countersigning

- **Atomic multi-agent actions.** Countersigning "makes the deterministic validity of a single Entry require the cryptographic signatures of multiple agents instead of just one".[^p12] It has two uses: changes where each party has a role, such as spender and receiver, and changes that only need witnessing by M of N parties.[^p20]
- **Witnesses settle concurrent removals.** When Carol and David each remove the other from a group of administrators, "With no global time clock to trust, whose change wins?" An application can require "M optional witnesses (where M > 50% of N)", and "Whichever action the witnesses sign first would prevent the other action from being signed".[^p12] With elected witnesses, "any partition which contains a minority will not be able to process registrations".[^p7]
- **Sessions.** Parties freeze their chains, and each returns its chain's state at the moment it froze it. "All agents promise one another that they will not take some other action in the meantime", and anyone who moves forward too early "will be detected as a bad fork".[^p20][^p21] Sessions have start and end times, "so all system clocks need to be roughly aligned".[^p50]
- **Accountability.** "Both signing parties can be held accountable for any fraudulent transfers that break the data integrity rules".[^p12]

## How an application's rules change

- **The axiom.** "Long-term coordination must include the ability to orchestrate changes to ground rules."[^p3] Holochain's tools for this are "an affordance for agents to migrate to a new group with a new set of rules" and a way to "bridge" between groups through cross-space calls.[^p5]
- **Two kinds of code.** Integrity zomes, which hold the validation rules, are "the immutable portion of the app’s code". Coordinator zomes "can be removed from or added to while an app is live".[^p18][^p19] Putting anything but validation in the integrity zomes "creates a brittle DNA that is difficult to update".[^p19] Properties set at install time are hashed into the DNA, so changing them makes a different DNA.[^p42]
- **Migration.** A CloseChain action ends a chain "with data about a new DNA version to migrate to", and an OpenChain action starts one "for migrating from a previous DNA version".[^p36] A DNA manifest's `lineage` lists its ancestors "for satisfying dependencies on prior versions of this DNA".[^p76]
- Our reading: rules never change in place. New rules make a new network, agents move by closing one chain and opening another, and old records stay under the rules they were made under.

## Rivalrous data and time

- **No global time.** Holochain has no global time, and a time proof service is planned "that replaces the need for centrally trusted timeservers".[^p17] Ordering needs explicit references, except for rivalrous data, "that is, exclusive ownership of a resource".[^p4]
- **Choices left to the application.** For unique usernames, the paper lists trusted timestamps such as Roughtime, a social resolution procedure, or elected witnesses.[^p7] How an application guards against a double spend depends on its social context.[^p7]

## What it assumes

- Every agent in a network runs the same deterministic rules, and invalid data means malice.[^p30]
- At least one honest, reachable validator, and a bootstrap service that "ensures your first connection is to a trusted or honest peer".[^p14][^p15]
- Authors publish every action to their own neighbourhood, which fork detection depends on.[^p11]
- For countersigning, clocks that are roughly aligned and a reachable majority of witnesses.[^p50][^p7]

## Where we use it

[Trust in peer-to-peer systems](reference-trust-in-peer-to-peer-systems.md) uses it for policies (one shared rule for each network, with scopes written into validation rules), endorsements (countersigning, witness thresholds, accountable co-signers), building on others' changes (dependencies on records that must be valid), revoking trust (warrants, local blocking, forks as back-dating), defaults (membranes and bootstrap), assumptions, and how an application's rules change.

[^p2]: The title block, p. 2.

[^p3]: "Axioms – Our Underlying Basis for Coordination" and "Detailed Axioms and Architectural Consequences", "Agency is defined by the ability to take individual action", p. 3.

[^p4]: "Detailed Axioms and Architectural Consequences", the paragraphs on agreeing on a starting state, on local time, and on incorrect actions, p. 4.

[^p5]: "Detailed Axioms and Architectural Consequences", "Long-term coordination must include the ability to orchestrate changes to ground rules", and "Fault Tolerance and Reducing Uncertainty", p. 5.

[^p6]: "Increasing Gradients of Certainty", Monotonicity and Validation Rules, and "Scaling Coherence across Consenting Agents", p. 6.

[^p7]: "Scaling Coherence across Consenting Agents", the username and double-spend examples, p. 7.

[^p8]: "System Description", "Agents", p. 8.

[^p9]: "Games", item 4, p. 9.

[^p10]: "Actions (and Entries and Records)", "The Distributed Ledger" and "The Ledger as Local State: Source Chain", p. 10.

[^p11]: "The Distributed Ledger" and "Fault Tolerance", item 2, pp. 11–12.

[^p12]: "Fault Tolerance", items 2 and 3, and "Multi-agent reality binding (Countersigning)", p. 12.

[^p13]: "Scaling", item 2, and "Shared-state Finality", pp. 13–14.

[^p14]: "Validation & Warranting", p. 14.

[^p15]: "Security from Attack Categories", "Sybil Attacks", "Eclipse Attacks" and "Human Error", p. 15.

[^p17]: "Definition of Foundational Principles", Time, and "System Architecture Overview", p. 17.

[^p18]: "Integrity Guarantees", and "Source Chain: Formal State Model", p. 18.

[^p19]: "Source Chain: Formal State Model", p. 19.

[^p20]: "Source Chain: Formal State Model", the zome call and the state it is validated against, and "Countersigning", p. 20.

[^p21]: "Countersigning", "Countersigning Constraints" and "Countersigning Flow", p. 21.

[^p30]: "Security & Safety", "Cryptographic Object Capabilities" and "Warrants", p. 30.

[^p31]: "Warrants", p. 31.

[^p32]: "Appendix A: Holochain Implementation Spec v0.3.0 Beta", p. 32.

[^p36]: Appendix A, "HDI", "The Action Data Type", pp. 35–36.

[^p41]: Appendix A, "HDI", "Functions Necessary for Application Validation", pp. 40–41.

[^p42]: Appendix A, "HDI", the note on properties, p. 42.

[^p50]: Appendix A, "HDK", "Countersigning", pp. 50–52.

[^p56]: Appendix A, "Shared Data (rrDHT)", "DHT Operations", pp. 56–57.

[^p59]: Appendix A, "Changing States of DHT Content", p. 59.

[^p60]: Appendix A, "Changing States of DHT Content", "Entry Liveness Status", pp. 60–61.

[^p61]: Appendix A, "Agent Status", p. 61.

[^p64]: Appendix A, "High-Level Networking (Holochain P2P)", Get, p. 64.

[^p76]: Appendix A, "The Conductor", "DNA Bundle Manifest", p. 76.

[^p85]: Appendix A, "API", "Admin API", GraftRecords, p. 85.
