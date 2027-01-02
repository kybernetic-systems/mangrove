---
description: Cramer and Casini's postulates for revoking delegated rights, and a framework that meets all four
aliases:
  - Revocation schemes
  - Timing Indifference
  - Dominance, propagation and resilience
url: https://icr.uni.lu/mcramer/downloads/Revocation_postulates.pdf
authors:
  - Marcos Cramer
  - Giovanni Casini
---

# Postulates for Revocation Schemes

"Postulates for Revocation Schemes", by Marcos Cramer and Giovanni Casini, asks how to tell whether a way of revoking delegated permissions does what it should. It starts from Hagström and others' three dimensions of revocation, dominance, propagation and resilience, and shows that under their definitions the order of two actions can change the result in ways that "can pose security risks".[^s1][^s2-1][^s2-2] It states four postulates, finds no earlier framework that meets them all, and defines one, DPR, that does.[^s3-3][^s6-p19] The copy names no venue or year, and its latest reference is from June 2016.

We read the authors' copy from the University of Luxembourg's site on 2027-01-02. It prints no page numbers, so ours count the PDF's pages.

## Revocation schemes

- When someone moves to another position, "it makes sense to keep in place the permissions she previously granted", and when someone has abused their rights, "it makes sense to delete the permissions she previously issued".[^s1]
- "Any algorithm that determines which permissions to keep intact and which ones to delete when revoking a permission is called a revocation scheme."[^s1]
- A framework computes who has access "given that certain delegations and revocations have been performed in a certain temporal order".[^s3]
- Each object has one source of authority, its manager, and "We assume that delegation right implies access right."[^s3-1]

## The three dimensions

- **Dominance:** a weak revocation keeps the permissions others granted the target, a strong one removes them, and, following earlier work by Cramer, Ambrossio and van Hertum, a middle value in which the revoker's predecessors take precedence.[^s2-1]
- **Propagation:** a local revocation affects only its target, and a global one also those the target authorized.[^s2-1]
- **Resilience:** after a delete, someone can grant the permission again, while a negative authorization "will overrule any (new) positive permission given to the same principal, so its effect will remain until the negative permission is revoked."[^s2-1]

## The four postulates

- **Locality:** "a local revocation should only affect the principal at which it is targeted".[^s3-2]
- **Resilience Indifference:** when a revocation is the last action, whether it is resilient makes no difference.[^s3-2]
- **Access from Revocation:** "the only revocation that can lead to any principal having more access than before the revocation is a revocation of permission S", the right to make strong revocations.[^s3-2]
- **Timing Indifference:** conditions under which two adjacent actions can swap without changing who has access. "For a global resilient revocation, the temporal ordering between the revocation and another action does not matter", and "If both actions are granting actions, the timing between them should never make a difference."[^s3-2]

## How the framework works

- An authorization is active only if it is "connected back to the SOA through a chain of active authorizations".[^s4]
- Circular strong revocations can leave an authorization's status undecided, and the paper stipulates "that undecided is treated as false".[^s4]
- Instead of timestamps, a grant made after a non-resilient revocation is protected from it by a "shield", because timestamps add "a lot of additional information into the authorization specification that is not relevant for determining access rights".[^s5]

## Revoking someone while keeping their delegations

"A bridge can be used in delegation chains in order to preserve the effect of authorizations issued by a principal targeted by a local revocation."[^s6-p17] It "ensures that whatever rights were granted by j before the local revocation are still supported by an active delegation chain that ‘bypasses’ the principal j".[^s6-p18]

Our reading: Timing Indifference doesn't ask a local revocation of j to commute with j's own actions, so its outcome depends on the order between the revocation and what j did. The paper models only who has access, not what people did with it, and assumes one source of authority and one known order of all actions.

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** dominance and resilience, as rules for how a denial overrides trust others granted.
- **Delegation:** chains back to a source of authority, with separate rights to use, delegate and revoke.
- **Building on others' changes:** global revocation cascades, and local revocation keeps what the revoked person granted.
- **Revoking trust:** a vocabulary for kinds of revocation, Timing Indifference as a test of order-independence, and shields in place of timestamps.
- **Assumptions:** one source of authority and one total order of actions.

[^s1]: Section 1, "Introduction", pp. 1–2.

[^s2-1]: Section 2.1, p. 3–4.

[^s2-2]: Section 2.2, "Problems with Hagström et al.’s framework", p. 4.

[^s3]: Section 3, "Postulates for Delegation and Revocation", p. 6.

[^s3-1]: Section 3.1, "Preliminaries", p. 7.

[^s3-2]: Section 3.2, "The four postulates", pp. 9–11.

[^s3-3]: Section 3.3, "The postulates applied to existing frameworks", p. 11.

[^s4]: Section 4, "The basic framework Dom", pp. 13–14.

[^s5]: Section 5, "Adding Non-Resilient revocation: DR", p. 15.

[^s6-p17]: Section 6, "Adding local revocations: DPR", p. 17.

[^s6-p18]: Section 6, p. 18.

[^s6-p19]: Section 6, Theorem 3, p. 19.
