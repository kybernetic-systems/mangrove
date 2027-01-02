---
description: A history where each change names the hashes of the changes before it, so its causal past is fixed
aliases:
  - Hash graph
  - Hash chronicle
  - Hash-linked DAG
  - Merkle DAG
  - Blocklace
  - Matrix Event Graph
  - Signature chain
---

# Hash-linked history

A hash-linked history is a set of changes in which each change names the hashes of the changes it directly follows, so the changes form a directed acyclic graph and each change's causal past is fixed by its own content. The graph is the Hasse diagram of the causal order, so anyone holding two changes can tell whether one follows the other or they're concurrent,[^bft-graph] and peers exchange histories by walking each other's graphs, without a server.[^bft-exchange] Kleppmann argues that with one, CRDTs can converge however many peers are Byzantine,[^bft-abstract] and Jacob, Stuber and Hartenstein call the idea "the current community consensus for replication in large-scale local-first systems".[^jacob-p2]

## Where it's used

- **Byzantine fault tolerant CRDTs:** each update carries "a set of predecessor hashes, which are hashes of updates that causally precede u", and the graph "resembles a Git commit history".[^bft-graph]
- **Matrix:** each event lists the earlier events that authorise it and the latest events its server knew of.[^matrix-pdu]
- **Local-first access control:** grants, revocations and data changes sit in one hash-linked history.[^jacob-p2][^ecac-p3]
- **Logs with one order:** gittuf's Reference State Log links each entry to "a hash of the parent RSL entry",[^gittuf-rsl] a Scuttlebutt feed links each message to the one before it,[^ssb] and localfirst/auth records a team's changes as "signed and hash-chained actions".[^lfauth] In Holochain each action holds "the hash of the previous action" on its author's own chain, and the peers responsible for the author's key check "if you’ve already published an action that shares a previous action hash and chain sequence number with the one you’re trying to publish".[^hc-chain][^hc-fork]

## What it assumes

- **Collision-resistant hashes,** so nobody can forge a change that another change already names.[^bft-graph]
- **Connected correct peers,** so every change one correct peer holds eventually reaches the others.[^bft-delivery]

## Where it stops holding

- **A change's author chooses its predecessors.** A Byzantine peer can name old predecessors and make a new change look concurrent with changes it had already seen, and Kleppmann notes that the graph can hold "updates that seem to have occurred far in the past".[^bft-delivery] ERA shows that such a change can't be told apart from one delayed by the network.[^era-p3]
- **Dependencies alone aren't enough.** In patch theory as Pijul uses it, a change names only the changes it can't be applied without, its context, and most pairs of changes commute.[^patch-theory] Our reading: such a change doesn't record what its author had seen, so telling "after" from "concurrent" needs a second set of links, to the heads of the author's history. Those heads, too, say only what an author claims to have seen, and someone with a stolen key chooses them.
- **It orders changes only partially.** Whatever needs a total order, such as deciding which of two concurrent revocations wins, needs a rule beyond the graph.[^ecac-p5][^era-p5]

## Connections

_None yet._

[^bft-abstract]: [Making CRDTs Byzantine Fault Tolerant](publication-making-crdts-byzantine-fault-tolerant.md), abstract, p. 1.

[^bft-graph]: [Making CRDTs Byzantine Fault Tolerant](publication-making-crdts-byzantine-fault-tolerant.md), Section 3.1, "Constructing a hash graph", p. 4.

[^bft-delivery]: [Making CRDTs Byzantine Fault Tolerant](publication-making-crdts-byzantine-fault-tolerant.md), Sections 2.3 and 3.2, pp. 2 and 4.

[^jacob-p2]: [Towards System-Oriented Formal Verification of Local-First Access Control](publication-formal-verification-of-local-first-access-control.md), Section 2, p. 2.

[^ecac-p3]: [To the Best of Knowledge and Belief](publication-eventually-consistent-access-control.md), Section 2, "Matrix Fundamentals", p. 3.

[^ecac-p5]: [To the Best of Knowledge and Belief](publication-eventually-consistent-access-control.md), Section 3, p. 5.

[^matrix-pdu]: [Matrix room version 12](publication-matrix-room-version-12.md), "Server implementation components", "Event format".

[^gittuf-rsl]: [gittuf design document](publication-gittuf-design.md), "Tracking Repository Activity", "Reference State Log (RSL)".

[^ssb]: [Scuttlebutt Protocol Guide](publication-scuttlebutt-protocol-guide.md), "Feeds", "Structure".

[^lfauth]: [localfirst/auth](publication-localfirst-auth.md), "How it works".

[^era-p3]: [ERA](publication-era-duelling-admins.md), Section 2.2, "Backdating", p. 3.

[^era-p5]: [ERA](publication-era-duelling-admins.md), Section 3.2, p. 5.

[^bft-exchange]: [Making CRDTs Byzantine Fault Tolerant](publication-making-crdts-byzantine-fault-tolerant.md), Section 3.2, "Ensuring eventual delivery", p. 4.

[^patch-theory]: [Patch theory](explanation-patch-theory.md), "Patches, dependencies and commuting" and "Applying it to tables".

[^hc-chain]: [Holochain developer documentation](publication-holochain-developer-docs.md), "The Source Chain", "Detecting third-party tampering".

[^hc-fork]: [Holochain developer documentation](publication-holochain-developer-docs.md), "The DHT", "Detecting attempts to rewrite history".
