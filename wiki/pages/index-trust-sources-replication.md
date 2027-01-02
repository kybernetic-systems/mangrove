---
description: Sources on access control for replicated data, local-first groups and capabilities
---

# Sources on replicated data and groups

This index lists the sources read for trust in peer-to-peer systems that replicate data or manage groups without a server, grouped by approach.

## Indexes

- [Sources on collaborative data sharing](index-trust-sources-data-sharing.md) — Sources on peers that share a database but each accept updates by trust rules of their own

## Pages

### Byzantine replication and per-replica trust

- [Making CRDTs Byzantine Fault Tolerant](publication-making-crdts-byzantine-fault-tolerant.md) — Kleppmann's scheme for CRDTs that converge however many peers are Byzantine, using hash graphs
- [Byzantine Eventual Consistency and the Fundamental Limits of Peer-to-Peer Databases](publication-byzantine-eventual-consistency.md) — Kleppmann and Howard prove which invariants peers can keep however many peers are Byzantine
- [Bounding Byzantine Impact in Open CRDT Systems](publication-bounding-byzantine-impact-in-open-crdt-systems.md) — Albouy and others bound Byzantine CRDT writers by a proof of work sized to each update's impact
- [A Composable CRDT Layer for Byzantine-Resilient Deterministic Reconstruction](publication-composable-crdt-layer-for-byzantine-resilience.md) — Brocco's Byzantine-resilient CRDT: keep every update, derive state by each copy's trust policy
- [Decoupling Trust in Byzantine CRDTs](publication-decoupling-trust-in-byzantine-crdts.md) — Brocco's per-update trust filters that keep a compromised peer's earlier updates in a CRDT
- [A Dual-CRDT Architecture for Decentralized Trust Governance and Evolution](publication-dual-crdt-trust-governance.md) — Brocco's design keeping trust rules in a replicated Trust CRDT that filters a separate Data CRDT
- [Asymmetric Distributed Trust](publication-asymmetric-distributed-trust.md) — Cachin and others' quorum systems in which each process chooses whom it trusts

### Replicated policies

- [Policy-based Access Control for Weakly Consistent Replication](publication-policy-based-access-control-for-weakly-consistent-replication.md) — Wobber and others on logic-based access control for replicas that don't all trust each other
- [ACGreGate](publication-acgregate.md) — Weber and Bieniusa's access control layer for replicated stores with weak consistency
- [Access control mechanisms for collaborative systems without central authority](publication-access-control-without-central-authority.md) — Rault's thesis on a policy CRDT for many admins that undoes writes once they lose authorization
- [Secure RDTs: Enforcing Access Control Policies for Offline Available JSON Data](publication-secure-rdts.md) — Renaux and others' role-based access over JSON paths for offline replicas, with a trusted leader
- [A Flexible Access Control Model for Distributed Collaborative Editors](publication-flexible-access-control-for-collaborative-editors.md) — Replicating one admin's policy at every editor, and undoing edits a later revocation forbids

### Weakly consistent stores

- [Managing Update Conflicts in Bayou](publication-managing-update-conflicts-in-bayou.md) — Terry and others on Bayou's dependency checks, merge procedures and primary-committed writes
- [Effective and Efficient Compromise Recovery for Weakly Consistent Replication](publication-compromise-recovery-for-weakly-consistent-replication.md) — Mahajan and others on undoing a compromised replica's updates and everything derived from them

### Local-first access control

- [GUARDTs: Decentralized Access Control for Replicated Data Types](publication-guardts.md) — Kuessner and others' path-based capabilities for replicated data, where revocation wins over writes
- [To the Best of Knowledge and Belief: On Eventually Consistent Access Control](publication-eventually-consistent-access-control.md) — Jacob and Hartenstein's model of access control that decides locally and reconciles later
- [Towards System-Oriented Formal Verification of Local-First Access Control](publication-formal-verification-of-local-first-access-control.md) — Jacob, Stuber and Hartenstein's verified capability rules for local-first groups of Byzantine peers
- [ERA: Epoch-Resolved Arbitration for Duelling Admins in Group Management CRDTs](publication-era-duelling-admins.md) — Dougal's paper on admins who revoke each other, and an arbiter whose epochs fix their order
- [Keyhive lab notebook](publication-keyhive-lab-notebook.md) — Ink & Switch's notebook on Keyhive, local-first access control built on convergent capabilities
- [p2panda-auth](publication-p2panda-auth.md) — p2panda's Rust crate for decentralised groups with access levels and strong-removal resolution
- [localfirst/auth](publication-localfirst-auth.md) — The README of localfirst/auth, which keeps team membership and roles on a signed, hash-chained log

### Groups, feeds and agent-centric apps

- [Matrix room version 12](publication-matrix-room-version-12.md) — Matrix room version 12's authorisation rules and state resolution for concurrent power changes
- [Scuttlebutt Protocol Guide](publication-scuttlebutt-protocol-guide.md) — The Scuttlebutt guide to signed single-writer feeds, follow-graph replication, pubs and rooms
- [Matrix moderation policy lists](publication-matrix-moderation-policy-lists.md) — Matrix's module for sharing lists of ban rules that each subscriber interprets as it sees fit
- [Holochain: Distributed Coordination by Scaled Consent, not Global Consensus](publication-holochain-white-paper.md) — Holochain's agent-centric design: source chains, shared validation rules, warrants, countersigning
- [Holochain developer documentation](publication-holochain-developer-docs.md) — Holochain's docs on deterministic validation, warrants, chain forks and capability grants

### Capabilities

- [Meadowcap](publication-meadowcap.md) — Willow's capabilities, with owned and communal namespaces and delegation narrowed by area
- [UCAN](publication-ucan.md) — The UCAN Working Group's specs for delegable, attenuated, revocable capability certificates
