---
description: Trust metrics over certificate graphs, the bound on attacks, and a max-flow metric that meets it
aliases:
  - Trust metric
  - Node attack
  - Edge attack
url: https://www.usenix.org/conference/7th-usenix-security-symposium/attack-resistant-trust-metrics-public-key-certification
authors:
  - Raph Levien
  - Alexander Aiken
year: 1998
---

# Attack-resistant trust metrics for public key certification

"Attack-resistant trust metrics for public key certification", by Raph Levien and Alexander Aiken, asks how many keys an attacker must subvert before a trust metric accepts a forged certificate. It separates stealing a key from tricking a key's owner into vouching for someone, shows that no metric resists an attack on as many keys as certify a widely accepted key, and gives a metric based on maximum network flow that reaches that bound.[^intro] It appeared in the Proceedings of the 7th USENIX Security Symposium, in January 1998.[^header]

We read the HTML version from USENIX's site, converted to text, on 2027-01-02. The paper's equations are images, which our copy lacks.

## Trust metrics

Most public key infrastructures share a weakness: "a compromise of a single key leads to a successful attack on the entire system".[^intro] A trust metric is "a function that computes a trust value from a set of digitally signed certificates", and a good one "ensures that there are really multiple independent sources of certification".[^intro] A delegation certificate says "I trust certificates signed by subject key k".[^graphs] The metric "is sensitive only to the structure of the graph, not the names", and each source accepts a target when the value reaches its own threshold.[^models]

## Node attacks and edge attacks

- In a node attack, "the attacker is able to generate any certificate from the attacked key", for example by stealing its password.[^attacks]
- In an edge attack, "the attacker is only able to generate a delegation certificate from the attacked key", possible "when the attacker is able to convince the owner of the attacked key that an untrustworthy subject key is trustworthy".[^attacks]

## The bound on any metric

The attacker removes a widely accepted target, and certifies a forgery from the keys that certified it. The attacked graph has the same shape, so "No trust metric can distinguish the two graphs".[^best] No metric resists an attack on d keys, where d is the fewest certifiers of any widely accepted key.[^intro] An edge attack needs the certifiers of the victim's certifiers, up to d² keys.[^best-edge]

## Why simple transitive trust fails

"shortest path", which "simply measures the length of the shortest chain from client to target", falls to one subverted key.[^intro] Of the metric of Beth, Borcherding and Klein, Reiter and Stubblebine showed that "an attack on a single node can result in arbitrary manipulation of the trust value".[^related]

## The network flow metric

Each key gets a capacity that is higher near the source, and trust is the maximum flow from source to target.[^flow] "With capacities increased near the source, the trust metric is limited only by the indegree of the target".[^flow] With it, "a node attack on d-1 nodes is unlikely to be successful".[^flow-node]

## How far delegated trust reaches

Reiter and Stubblebine's metric counts disjoint paths up to a maximum length. The authors ask whether the limit helps and "argue that the answer is no", since at the same acceptance rate it finds fewer independent paths. But "this analysis depends on the assumption that the metric accepts most good keys", and for metrics that accept fewer, "length bounds in metrics may be useful".[^related]

Our reading: delegated trust isn't cut off after a number of hops. Each key further from the source carries less of it, and what limits acceptance is the number of independent certifiers near the target.

## What it means in practice

"To a first approximation, good trust metrics measure the indegree of the target node", so a metric helps only where keys have many certifiers. In the PGP key database, about 35% of keys in its strongly connected part have one, so a source there must reject much of the graph or be "highly vulnerable to single key forgeries".[^discussion] The model "includes no time-dependent behavior such as validity periods or revocation".[^graphs]

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** acceptance by a threshold over a graph of signed statements, judged from each peer's own key.
- **Endorsements:** independent certifiers as the measure of resistance to attack.
- **Delegation:** a deceived delegator as distinct from a stolen key, and trust that fades with distance instead of a hop limit.
- **Assumptions:** most good keys accepted, opaque names, and no revocation or time.

[^header]: The page header and footer.

[^intro]: Section 1, "Introduction", with Figure 1.

[^graphs]: Section 2, "Certificates and graphs".

[^models]: Section 3, "Trust models on graphs".

[^attacks]: "Attack models", the section after Section 3.

[^best]: Section 5, "Best case analysis".

[^best-edge]: Section 5.4, "Edge attack; given certificate graph; attacker chooses nodes".

[^flow]: Section 6, "Network flow trust metric".

[^flow-node]: Section 6.1, "Analysis: node attacks".

[^related]: Section 7, "Comparison to related work".

[^discussion]: Section 8, "Discussion".
