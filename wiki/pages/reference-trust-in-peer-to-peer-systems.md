---
description: How the systems in 51 sources decide whose changes to accept, and what it means for Mangrove
aliases:
  - Trust for changes
  - Whose patches to accept
  - Decentralized authorization
---

# Trust in peer-to-peer systems

How systems without a central copy decide whose changes to accept, for each part of [#70](https://github.com/kybernetic-systems/mangrove/issues/70)'s scope: policies, endorsements, delegation, changes built on others' changes, revoking trust, defaults, and what each design assumes. Almost every system read gives all peers one rule, so they converge on one state. Mangrove instead lets each copy choose whom it trusts,[^explanation] which few designs do: older ones for certificates and keys, which keep no shared state;[^spki-acl][^pm-local][^openpgp-recv] Monotone, whose users each judge the signed statements about revisions in one shared history by trust hooks of their own;[^mtn-hooks] ORCHESTRA, whose peers each filter shared updates by trust conditions over their provenance;[^orch-trust][^ux-trust] the Linux kernel, whose maintainers run their own trees and cherry-pick the patches they want;[^linux-trees] and Brocco's melda-sec, which gives each replica its own keystore over shared updates.[^comp-sec] Each section gives the findings, then what they mean for Mangrove, marked as our analysis. The page ends with a recommended design and what to find out first.

The sources are listed in [Trust without a central copy](index-trust.md), with the concepts and problems drawn from them.

## Summary

| System                              | Whose rule decides                                                                                                                        | A change concurrent with a revocation                                                                                                              | A change built on a rejected one                                                                                                                                                                                                                        |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SPKI, PolicyMaker, RT               | Each verifier's own policy[^spki-acl][^pm-local][^rt-local]                                                                               | Not covered; SPKI's timed revocation lists, PolicyMaker's revocation service as co-signer, RT's validity periods[^spki-crl][^pm-rev][^rt-rev]      | Not covered                                                                                                                                                                                                                                             |
| OpenPGP, GnuPG                      | Each receiver's own trust settings[^openpgp-recv][^gnupg-trustdb]                                                                         | Not covered                                                                                                                                        | Not covered                                                                                                                                                                                                                                             |
| Monotone                            | Each user's own trust hooks, over one shared history; a versioned policy branch was proposed[^mtn-hooks][^mtn-rfc]                        | Not covered by the manual; the proposal left a revocation racing a use unsolved[^mtn-rfc-rev]                                                      | A suspended revision's children are unaffected; a 2007 proposal keeps descendants that a trusted key signs[^mtn-suspend][^mtn-uther]                                                                                                                    |
| ORCHESTRA                           | Each peer's own trust conditions over provenance, over shared updates[^orch-trust][^ux-trust]                                             | Not covered; accepted updates are never rolled back, and changing trust conditions is left open[^orch-future][^taylor-progress]                    | A trusted update brings its antecedents unless they were explicitly rejected; what depends on a rejected one is rejected; in update exchange, a derived tuple counts if one of its derivations is wholly trusted[^taylor-ante][^taylor-def5][^ux-trust] |
| Meadowcap, UCAN                     | The data's owner, through capabilities[^meadowcap-own][^ucan-root]                                                                        | Meadowcap: no revocation, only expiry; UCAN: revocations apply going forward[^meadowcap-own][^ucan-rev]                                            | Not covered                                                                                                                                                                                                                                             |
| Keyhive                             | One rule for all, from the group's creator[^keyhive-audience][^keyhive-creator]                                                           | Voided, with everything that relied on it[^keyhive-rev]                                                                                            | Left open[^keyhive-open]                                                                                                                                                                                                                                |
| p2panda                             | One rule for all[^p2panda-eventual]                                                                                                       | Invalidated[^p2panda-res]                                                                                                                          | Invalidated[^p2panda-res]                                                                                                                                                                                                                               |
| Matrix                              | One rule for all, from the room's creators[^matrix-intro][^matrix-creators]                                                               | Ordered by the auth graph, the sender's power breaking ties; by our reading the more powerful sender wins[^matrix-ordering][^matrix-iac]           | Rejected[^matrix-r3]                                                                                                                                                                                                                                    |
| GUARDTs, ECAC, Jacob and others     | One rule for all, from a genesis event[^guardts-genesis][^ecac-genesis]                                                                   | Rejected[^guardts-w][^ecac-rev][^jacob-rev]                                                                                                        | Each write judged by its own capability, in GUARDTs[^guardts-w]                                                                                                                                                                                         |
| Wobber and others, ACGreGate, Rault | One rule for all, as replicated policy[^wobber-lead][^acg-lead][^rault-hyp]                                                               | Wobber: refused after the issuer's version vector; ACGreGate: no rollback, so kept by our reading; Rault: undone[^wobber-rev][^acg-rel][^rault-48] | Not tracked, in Wobber's system[^wobber-rev]                                                                                                                                                                                                            |
| Brocco (melda-sec)                  | Each replica's keystore; the dual-CRDT design shares one[^comp-sec][^dual-boot]                                                           | Keeps what was accepted; lists for single changes[^brocco-5]                                                                                       | Can't apply under the anchor rule, by our reading[^comp-val]                                                                                                                                                                                            |
| ERA                                 | One rule for all, plus an arbiter[^era-trust]                                                                                             | Ordered by the arbiter's epochs[^era-epochs]                                                                                                       | Rolled back until final[^era-concl]                                                                                                                                                                                                                     |
| Bayou                               | One rule for all, from one signing authority, with a primary for each collection[^bayou-ac][^bayou-primary]                               | Refused if committed after the revocation[^bayou-ac]                                                                                               | A dependency check tests the state, not a change; by our reading, later writes run again on a state without it[^bayou-check][^bayou-undo]                                                                                                               |
| Imine and others                    | One rule for all, from one administrator[^imine-admin]                                                                                    | Undone while tentative, until the administrator validates it[^imine-undo]                                                                          | Not covered                                                                                                                                                                                                                                             |
| Secure RDTs                         | One rule for all, from a trusted leader[^srdt-leader]                                                                                     | Not covered; the policy is static[^srdt-static]                                                                                                    | Not covered                                                                                                                                                                                                                                             |
| Polygraph                           | One recovery decision for all, from trusted archives[^mahajan-multi]                                                                      | Removed if written after the estimated compromise[^mahajan-cut]                                                                                    | Removed if tainted, unless the application narrows the taint[^mahajan-taint]                                                                                                                                                                            |
| Holochain                           | One rule for each network, from its code[^hc-dna]                                                                                         | The grantor deletes a grant; an application can let witnesses order actions[^hc-grant][^hc-witness]                                                | Rejected where the application's rule requires the dependency to be valid[^hc-must-get]                                                                                                                                                                 |
| gittuf, TUF, Radicle                | The repository's own policy, from a root[^gittuf-root][^tuf-root][^radicle-iddoc]                                                         | gittuf: a linear log; entries signed with a compromised key skipped if malicious[^gittuf-rsl][^gittuf-comp]                                        | gittuf: intermediate entries invalid; Radicle: by our reading, a canonical commit brings its history along[^gittuf-rec][^radicle-can]                                                                                                                   |
| GitHub, Gerrit, Linux, Debian       | The project's people and files; in Linux, each tree's own maintainer[^gh-rev][^gerrit-inherit][^linux-rec][^linux-trees][^debian-archive] | Not covered                                                                                                                                        | Not covered                                                                                                                                                                                                                                             |

## Policies

Findings:

- **Whose policy:** SPKI's power starts at a local ACL,[^spki-acl] PolicyMaker's policies "are not signed; instead, because they originate locally, they are unconditionally accepted locally",[^pm-local] and OpenPGP "places final authority for validity upon the receiver of a signature".[^openpgp-recv] Over shared data, Monotone's users decide "which signers will be trusted to make which kinds of assertions", so each sees "a different filtered view of valid revisions",[^mtn-hooks] and ORCHESTRA's peers each filter updates by "conditions over the data and provenance of an update", so their databases may "diverge based on local updates or different trust priorities".[^orch-trust][^orch-div] Wobber and others reject local roots as "what might be thought of as intentional divergence".[^wobber-div] See [local trust policy](concept-local-trust-policy.md).
- **Scopes:** Meadowcap scopes by "subspace_id, by path, and/or by timestamp",[^meadowcap-scope] gittuf by patterns over refs and files,[^gittuf-example] GUARDTs by paths in the data's type,[^guardts-paths] Rault's thesis by site and right,[^rault-39] and Brocco's dual-CRDT design by "the object identifiers declared by delta blocks".[^dual-auth] RT scopes by role, and RT1 adds roles with parameters.[^rt-local][^rt-params] Monotone scopes trust by the kind of statement a signer makes, ORCHESTRA by the route an update took, and Gerrit scopes labels by branch pattern and scores by group.[^mtn-hooks][^orch-trust][^gerrit-branch]
- **Scopes by key, not value:** in Secure RDTs, "Path expressions cannot depend on a field's value", because "malicious users may try to widen the scope of their privileges by writing to fields that are used in the security policy".[^srdt-paths][^srdt-attr] Imine and others check an edit against an ordered list under "a first-match semantics", and refuse an edit no rule matches.[^imine-policy]
- **Priorities:** in ORCHESTRA's reconciliation each rule gives updates a priority, which both filters them and lets the system "automatically resolve certain conflicts", and "the participant always picks its own version first".[^taylor-trust][^taylor-fig2]
- **Keys bound to actions:** PolicyMaker "binds public keys to predicates that describe the actions that they are trusted to sign for, rather than to the names of the keyholders".[^pm-keys]

Our analysis: Mangrove's scope is what a patch changes: tables, rows and columns. gittuf's file patterns and Brocco's object identifiers are the closest models, because they judge a change by what it touches. How a patch's scope is named depends on [#64](https://github.com/kybernetic-systems/mangrove/issues/64). Secure RDTs' reason for naming scopes by key holds here too: a scope such as a team's rows, defined by a column's value, would let anyone who can write that column widen their own scope.

## Endorsements

Findings:

- **Thresholds:** SPKI, TUF, gittuf, Radicle, PolicyMaker, RT, GnuPG and Brocco's dual-CRDT design all accept k of n signatures or approvals, as [threshold endorsement](concept-threshold-endorsement.md) collects.[^c-threshold] TUF counts each key once, and gittuf each person.[^tuf-once][^gittuf-once]
- **Co-signing and vetoes:** Monotone's example hook requires a branch cert to be "signed by two or more trusted keys", which is how an extra reviewer's approval counts.[^mtn-hooks] In Gerrit, a lowest Code-Review score "is valid across all patch sets in the same change", so it works as a lasting veto.[^gerrit-cr]
- **Approvals bound to what they approved:** GitHub dismisses stale approvals, gittuf's approval names the resulting merge tree, and kernel tags lapse when a patch changes substantially, as [approval bound to the reviewed state](concept-approval-bound-to-reviewed-state.md) collects.[^c-approval] Gerrit keeps a review on a new patch set when the change "was rebased onto a different parent and that rebase did not require git to perform any conflict resolution", but by default keeps a Verified vote only when the code didn't change at all.[^gerrit-copy]
- **Accountable endorsers:** Debian may "stop accepting advocacy from that developer" when the people they advocate cause problems.[^debian-adv] Levien and Aiken measure resistance to attack by "multiple independent sources of certification".[^levien] Holochain's countersigning "makes the deterministic validity of a single Entry require the cryptographic signatures of multiple agents instead of just one", and when a countersigned entry proves invalid, validators block both signers.[^hc-countersign][^hc-block-both] Albouy and others warn that nodes "can strategically farm reputation, or endorse one another" before abusing the trust they built up.[^albouy-limits]

Our analysis: a Mangrove patch is named by its content, so an approval can name the patch itself. If commuting patches keep their identity, an approval would survive a move that GitHub would dismiss it for, as a review survives a clean rebase in Gerrit. Gerrit's split also applies: an approval of what a patch does can survive a commuting move, but an approval that the result is valid, such as that the database's constraints hold, is about a state, and has to be checked again on the new one. We haven't tested either.

## Delegation and policies as data

Findings:

- **Narrowing:** SPKI intersects authorizations along a chain, and Meadowcap, UCAN, GUARDTs, TUF, gittuf, Matrix and Keyhive narrow in their own ways, as [attenuated delegation](concept-attenuated-delegation.md) collects.[^c-attenuated] SPKI rejected depth limits because "there is no control on the width of the delegation tree".[^spki-depth]
- **Trusting whoever another trusts:** RT's linked roles, OpenPGP's trust signatures, GnuPG's introducers and Keyhive's groups, as [linked trust](concept-linked-trust.md) collects.[^c-linked] RT allows only positive statements, because "to deal with non-monotonicity, one typically needs complete information".[^rt-mono] Czenko and others' RT⊖ adds exceptions, members of one role who aren't members of another, assuming each role's complete definition can be found through its issuer.[^rtneg-excl][^rtneg-trace]
- **Policies as data:** Wobber and others, ACGreGate, Rault, Matrix, ECAC, localfirst/auth, gittuf, Radicle, TUF, CODEOWNERS, Debian and Brocco's dual-CRDT design keep the policy in the history it governs, as [policy as replicated data](concept-policy-as-replicated-data.md) collects.[^c-policy] In Brocco's design a governance change needs approval from "a majority of the trustees defined by that same configuration".[^dual-appr] Gerrit's projects inherit labels from their parents, and a parent can stop children from overriding one.[^gerrit-inherit]
- **Policies that decide their own history:** Monotone's developers proposed keeping trust rules on a policy branch whose rules decide its own heads. Nathaniel Smith showed that the obvious fixed point lets one of two equal admins take over, and proposed instead that a fork in the policy become candidates a user chooses between.[^mtn-rfc][^mtn-rfc-fork] A 2007 reply proposed files of signed trust statements, with "except" clauses, rooted in each server's admin.[^mtn-uther-model]
- **Grants held by their grantor:** a Bayou delegation certificate passes on a user's privileges, and a revocation certificate counts only if its signer "must also have originally signed certificate C"; revocations travel as writes to the data they govern.[^bayou-ac] A Holochain capability grant sits on its grantor's own chain, and a delegated call runs as the grantor, who "can even ‘sub-delegate’ agency that others have delegated to her".[^hd-grant][^hd-remote]
- **Shared refusals:** Matrix's moderation policy lists publish negative rules about users, rooms and servers as room state. Each subscriber applies them under its own authority, and the specification leaves how to subscribe, how lists combine and how a rule is withdrawn to implementations.[^mod-lists][^mod-open]

Our analysis: a team can share its leader's policy if policies are patches in Mangrove's own history, and a member's copy can follow them with a linked rule. A member's exceptions to the leader's policy are negative statements, which RT rules out because information is incomplete. But a copy does hold its own policy in full, so exceptions in a copy's own policy, applied last, don't need anyone else's complete information.

Negative statements in a followed policy are different: a refusal the leader publishes reaches a member's copy only when the copy receives it, so for a while the copy accepts what the leader refuses. Matrix's moderation lists have the same window, and leave it to subscribers. Recomputing the accepted set when the refusal arrives closes the window only if it arrives: whoever controls a copy's peers can withhold it, which TUF calls an "indefinite freeze attack" and limits with expiry and a frequently re-signed timestamp, at the price of a clock.[^tuf-freeze] Whether followed policies need such freshness is still open.

When policies are patches that policies judge, with exceptions and revocations among them, the accepted set is defined in terms of itself, and a definition like that can have no result or more than one. Evaluating policies before data helps, but within the policy layer revocations and exceptions are negative statements, and two people who revoke each other form a cycle through negation. Evaluating in layers is what logic programming calls stratification, and Czenko and others argue that trust policies can't be expected to be stratified. They use the well-founded semantics instead, which always gives one result: a positive cycle adds no one, and the members of a negative cycle are undefined, counting as neither in the role nor out of it, along with whatever depends on them.[^rtneg-strat][^rtneg-cycle] Monotone's proposal shows what goes wrong without any rule: iterating to a fixed point let whichever admin committed last take over.[^mtn-rfc-fork] A revoked person can always answer with a revocation of their own that claims not to have seen the first, and without a trusted order nothing tells that from a concurrent revocation. So a rule under which both sides lose lets anyone revoked take their revoker down with them. Letting a grant be revoked only through the chain it hangs from, as GUARDTs does, rules such cycles out when each grant names its one parent by hash, as the recommended design proposes.

## Building on others' changes

Findings:

- Matrix, p2panda and gittuf reject what depends on a rejected change, and under Brocco's anchor rule a block naming a refused block can't apply, by our reading.[^matrix-r3][^p2panda-res][^gittuf-rec][^comp-val]
- In gittuf's example only trusted people may merge a newcomer's changes, and Radicle makes canonical the commit its delegates push.[^gittuf-usage][^radicle-can] By our reading, a trusted person's merge vouches for what it brings in, as [vouching by integration](concept-vouching-by-integration.md) describes.
- In Linux each person who handles a patch adds a sign-off certifying where it came from, so "SoB chains should reflect the real route a patch took"; a sign-off vouches for a patch's origin, not for what it builds on.[^linux-sob]
- GUARDTs judges each write by its own capability, and Wobber and others don't track "tainted versions".[^guardts-w][^wobber-rev] Mahajan and others' Polygraph does: a version derived from a corrupt one is corrupt, derivation defaults to the same item's previous version, and the application can drop the taint when "the previous contents of an item have no influence on the new contents".[^mahajan-taint]
- A Bayou write's dependency check is a query and the result it expects, so it tests the state a write meets rather than naming earlier writes, and the writer chooses between what it saw and what it needs: "The real requirement, however, is that the account have at least $100".[^bayou-check] In Holochain, a validation that fetches a record with `must_get_valid_record` fails "if the record is marked as invalid by any contacted authorities".[^hc-must-get]
- ORCHESTRA's update exchange rejects a derived tuple unless one of its derivations is wholly trusted, and a rejection removes whatever was derived only from the rejected tuple; dependencies between transactions are left to future work.[^ux-trust][^ux-deps] Its reconciliation, as Taylor and Ives define it, makes a peer that trusts an update "transitively trust any antecedent updates made by other participants, at (at least) the priority level of u, provided the transaction has not been explicitly rejected by the reconciling participant", and rejects what depends on a rejected transaction.[^taylor-ante][^taylor-def5] In Monotone, a suspended revision's children "are in no way affected by the suspend cert on their parent",[^mtn-suspend] and a 2007 proposal assumes "you will still trust descendants of untrusted revs, if they are signed by someone you DO trust".[^mtn-uther]

Our analysis: the sources split. Matrix, p2panda and gittuf's verification reject what depends on a rejected change. Radicle's canonical commits, gittuf's merges and a 2007 Monotone proposal accept what a trusted author built on, and ORCHESTRA's reconciliation makes that the rule for every peer, with an explicit rejection overriding it.[^taylor-ante] ORCHESTRA's update exchange gives a third answer for derived data: a tuple counts if any one of its derivations is wholly trusted. The agreed example allows both: Alice may reject Bob's patch, or accept Charlie's because she trusts Bob. The second is a choice Alice makes in her own policy, about Bob, and it carries a risk the dependency doesn't show: #70's scope says "building on a patch doesn't mean vouching for it",[^scope] and under the table model that [Patch theory](explanation-patch-theory.md) analyses, a patch depends on another whenever it replaces a value the other set.[^patch-theory] A trusted person who deletes a spammer's rows builds on the spam. So a policy that accepts what Bob builds on accepts some patches Bob didn't mean to vouch for, and Bob needs a narrower way to vouch on purpose: an endorsement that names a patch.

The default has a cost too. An update can't apply without the patch that set the value it replaces, so whoever first writes a cell, or creates a table, holds a veto over later work there on every copy that refuses them. Whether a patch that only removes what refused patches added should count on a copy that never applied them is still open. Polygraph answers a version of it by the application's word: taint is dropped when the new contents don't depend on the old.[^mahajan-taint] See [changes built on distrusted changes](problem-changes-built-on-distrusted-changes.md).

## Revoking trust

Findings:

- **Concurrent changes:** GUARDTs, ECAC, Jacob and others, p2panda and Rault void uses concurrent with a revocation, as [revocation reaches concurrent changes](concept-revocation-reaches-concurrent-changes.md) collects,[^c-concurrent] which closes the [back-dating](problem-back-dating.md) gap. Jacob, Stuber and Hartenstein find that a revocation of a revocation can restore a use the first voided.[^jacob-rev]
- **Past changes:** Wobber and others argue it is "more often appropriate to honor historical claims and disallow only new dependencies on revoked claims",[^wobber-rev] and Rault's thesis cuts off at the last operation the issuer saw,[^rault-49] as [revocation that honours history](concept-revocation-honoring-history.md) collects. Keyhive's revocation of a certificate voids "everything that relied on it", though by our reading the entries don't settle whether edits made before a revocation survive it.[^keyhive-rev][^keyhive-past]
- **Undo:** Rault's thesis and GUARDTs apply changes at once and undo them locally when a revocation arrives,[^rault-55][^guardts-5] as [optimistic authorization with compensation](concept-optimistic-authorization-with-compensation.md) collects.
- **Checked again at a final order:** Bayou checks a writer's rights again when its primary commits the write, which "guarantees that any “bad” Write attempting to commit after such a revocation will be rejected", and Imine and others' editor undoes tentative edits a revocation forbids until its administrator validates them, as [finality arbiter](concept-finality-arbiter.md) collects.[^bayou-ac][^imine-undo]
- **A cut-off at a trusted log:** Polygraph keeps a compromised device's versions that an archive recorded before the estimated time of compromise, removes later ones and what they tainted, combines several compromises by AND and several archives' decisions on one compromise by OR, and concedes that a device running the attacker's code "can manufacture updates that appear to be from the past in logical time".[^mahajan-cut][^mahajan-multi][^mahajan-forge]
- **Fresh evidence instead of lists:** Rivest argues that "Recency requirements must be set by the acceptor, not by the certificate issuer (CA)", and handles a stolen key apart, by a note "signed by that key declaring it to be compromised, or dead".[^rivest-recency][^rivest-key]
- **Block on proof:** a Holochain warrant proves that an author broke the shared rules, each receiver checks it before blocking, and "There is no global blocking of a bad actor".[^hc-warrant]
- **Single changes:** Brocco's allow- and deny-lists keep or refuse one change apart from its author,[^brocco-5] as [content trust](concept-content-trust.md) describes.
- **Equals revoking each other:** p2panda applies both, ECAC forbids it, Rault ranks administrators, ERA adds an arbiter, and Monotone's proposal shows the fork to users to choose between, as [mutual revocation](problem-mutual-revocation.md) collects.[^p-mutual] Under the well-founded semantics, by our reading, neither side's authority counts.[^rtneg-cycle]

Our analysis: in Mangrove, undoing a patch on revocation can be recomputing the accepted set from the stored patches, as [deterministic reconstruction](concept-deterministic-reconstruction.md) does.

The sources' "concurrent" assumes each change names the heads of the history its author had seen. A Mangrove patch names only the patches it depends on,[^patch-theory] so a patch that touches rows nobody else touched names nothing recent, and looks concurrent with every revocation. Recording every author's heads, as a [hash-linked history](concept-hash-linked-history.md) does, would let a copy tell them apart, but heads only say what an author claims to have seen, and a thief with a stolen key chooses them. Albouy and others find back-dated updates "indistinguishable from those issued by partitioned honest nodes".[^albouy-back] The rule that GUARDTs and ECAC use only needs the issuer's past: the revoked person's changes the issuer had seen keep counting, and none of the others do. A revocation can name that past directly, as a list of the revoked person's patches it keeps, as Brocco's allow-lists name the updates a replica keeps.[^brocco-5] Then no patch needs heads, and a copy needn't walk a history it may not store.

Kleppmann and Howard show why no rule can do better at all times. Invariants can be kept without coordination, whatever number of peers are Byzantine, only for invariant-confluent transactions, and deleting a tuple that another relies on through a foreign key isn't one: their Table 1 marks as unsafe an update that "Deletes a tuple from the constraint’s target relation".[^bec-thm][^bec-table] Our reading: a revocation deletes what later writes rely on, so, where any number of peers may be Byzantine, no copy can promise never to hold a write whose grant was revoked concurrently. It can only recompute, and drop the write once the revocation arrives, which is what the recommended design does.

A revocation for distrust and one for a stolen key need different cut-offs. After a theft, some patches the issuer had seen may be the thief's, so the revocation keeps only those known to be good, as X.509 revocation lists carry an invalidity date that "may be earlier than the revocation date".[^rfc5280] [#66](https://github.com/kybernetic-systems/mangrove/issues/66) covers lost keys.

Cutting off at the issuer's past costs honest work the issuer hadn't received, including work by others who relied on the revoked person in good faith. Someone at or above the revoker can keep what such people relied on by endorsing it. Accepting what a trusted author builds on can't, or anyone trusted could undo a revocation by building on what it voided. A member who follows a leader's revocation also loses the revoked person's patches the member had and the leader hadn't, unless the member's own exceptions keep them. The time-based sources assume one shared history and don't cover this case. ORCHESTRA's update exchange answers it statically: a peer loses what those it maps from distrust, whenever it arrived, unless another derivation is trusted.[^ux-compose]

Mutual revocation arises wherever two people can each revoke the other in a policy a copy applies: a team's shared policy, a copy that follows two people who revoke each other, a cycle of linked rules, or one person's devices. Letting only those above a grant revoke it removes the case among grants beside each other in one tree, at the price ERA finds in seniority: two co-admins who fall out need whoever holds a grant above both. Our reading: it doesn't remove the case for one person's devices, which moves to how a person revokes a stolen device, nor for policies a copy follows, whose refusals the copy applies side by side. A team could instead keep equal revocation and settle it by its own rule, such as the leader's copy acting as a [finality arbiter](concept-finality-arbiter.md). That brings back a central copy for ordering the team's revocations, though only for that team, and each member can stop following it. Bayou shows the arbiter can be the copy where most changes happen, so that "the user’s updates to his own calendar commit immediately".[^bayou-locus] Holochain settles two administrators who remove each other with a majority of witnesses instead, so that "Whichever action the witnesses sign first would prevent the other action from being signed", at the price that a minority partition can't act.[^hc-witness][^hc-minority]

Polygraph draws its cut-off in a trusted archive's log rather than in the revoked device's numbering, which a thief can forge, the same reason item 7 below names what a revocation keeps. It combines archives' decisions by union, because an over-cautious archive would otherwise deny service, where item 7 intersects the lists of revokers of equal standing: the choice is between keeping a thief's patch and losing an honest one.

## Defaults

Findings:

- **One's own key:** a new GnuPG key's ownertrust "is set to ultimate",[^gnupg-new] and a new replica in Wobber and others' system starts "initially believing that only LA can be trusted", then takes its parent's policy "as its bootstrap policy".[^wobber-boot]
- **The creator:** GUARDTs' initiating replica "acts as an omnipotent administrator",[^guardts-genesis] Matrix's creators "have infinitely high power level",[^matrix-creators] and "A repository always begins with one delegate, its creator".[^radicle-del]
- **Joining:** localfirst/auth admits people by invitation, "proposed as a more secure alternative to TOFU",[^lfauth-prior] while gittuf's first root keys "must be distributed using out-of-band mechanisms or rely on trust-on-first-use (TOFU)",[^gittuf-root] and TUF's ship with the client.[^tuf-root] Scuttlebutt users start from the pub that invites them.[^ssb-pubs]
- **Deny unless allowed:** Secure RDTs deny "all access to fields is denied unless access is explicitly granted via an ALLOW privilege", Imine and others refuse an edit no rule matches, and in Holochain a cell's functions "aren’t accessible to anyone except the author until the agent creates capability grants for them".[^srdt-deny][^imine-policy][^hd-author]
- **Communal spaces:** in Meadowcap's communal namespaces "Every CommunalCapability with zero delegations is valid", granting a key its own subspace.[^meadowcap-comm]

Our analysis: a new copy trusts only its own key, and joins a team by following its leader's policy, from its own root, through an invitation.

## Assumptions

- **One rule for all** on which changes to shared state are accepted is what most replicated systems read assume. The exceptions are Monotone, whose users each judge one shared history with their own trust hooks,[^mtn-hooks] Brocco's melda-sec, whose convergence holds only among replicas "with identical configurations",[^comp-disc] and ORCHESTRA, whose peers share the published updates and let their databases diverge.[^orch-div] Its reconciliation assumes "a global ordering on when participants reconcile".[^taylor-progress] Holochain gives each application's network one rule, and changes it by moving to a new network.[^hc-dna][^hc-migrate] Kleppmann and Howard state the assumption outright: "We assume that all correct replicas use the same invariants".[^bec-same] Gatterbauer and Suciu compute every user's view from everyone's trust mappings at once.[^gs-global] ORCHESTRA's update exchange defines a peer's instance by "what data should end up where, rather than when it arrives", from the published logs and the trust conditions of the peer and those upstream of it,[^ux-static] but its reconciliation doesn't roll back earlier work and leaves ties for a person, so a peer's database also depends on when it reconciled.[^orch-rec] Scuttlebutt and Radicle let each peer choose what to keep or show, but not which changes to a shared state to accept.[^ssb-graph][^radicle-seed]
- **Trust as expected failure** in Byzantine agreement: asymmetric quorum systems let each process choose whom it expects to stay correct, not whose changes are valid, and guarantee agreement only among the processes whose choice proved right.[^asym-wise] See [convergence under different trust policies](problem-convergence-under-different-trust-policies.md).
- **No trusted clock** in the local-first designs, which order by hash links instead;[^c-hash] TUF and RT rely on clocks for expiry and validity periods.[^tuf-clock][^rt-rev]
- **Honest administrators** in Rault's thesis: "all actors able to modify the policy must be honest",[^rault-hyp] and a single trusted administrator, leader or signing authority in Imine and others' editor, Secure RDTs and Bayou.[^imine-admin][^srdt-leader][^bayou-ac] Polygraph trusts its archives and an outside agent who dates each compromise.[^mahajan-assume]
- **A trusted arbiter** in ERA, and a trusted root in TUF, gittuf, Radicle and the genesis-based designs.[^era-trust][^tuf-root][^gittuf-root][^radicle-del][^guardts-genesis]

## Recommended design

Our analysis, which decision records adopt, one for each choice that can change independently: [Keep each copy's trust policy as a signed patch](decision-keep-trust-policies-as-signed-patches.md) (items 1 and 2), [Order authority by a tree of grants](decision-order-authority-by-a-tree-of-grants.md) (item 3), [Name what a revocation keeps](decision-name-what-a-revocation-keeps.md) (item 7), [Compute the accepted set from stored patches](decision-compute-the-accepted-set-from-stored-patches.md) (item 4), [Count a patch through its author's grants](decision-count-patches-through-grants.md) (item 5) and [Bind approvals to the rows they reviewed](decision-bind-approvals-to-the-rows-they-reviewed.md) (item 6). The premise, that each copy chooses whom it trusts, is [Let each copy choose whom it trusts](decision-let-each-copy-choose-whom-it-trusts.md).

1. **Each copy's policy is a signed patch** in Mangrove's history, with rules that give scopes over tables, rows and columns to keys or roles, so policies are [replicated data](concept-policy-as-replicated-data.md) and teams can share them. A scope names tables, rows and columns by their identifiers, so a rule doesn't depend on the patch that created what it names, even where that patch supplies the identifier, and policies aren't rows in the tables scopes cover, so no data scope lets anyone write policy. A copy can keep parts of its policy to itself, such as its refusals, which reveal whom it distrusts, as Matrix's specification warns that subscribing to a list can "expose the views of that user".[^mod-risk]
2. **A copy's root is its own policy.** It can follow another person's published policy within a scope, as [linked trust](concept-linked-trust.md), tracking it as it changes, and add exceptions of its own that apply last, as RT⊖ excludes members from a linked role.[^rtneg-excl] A copy's own exceptions and endorsements override what it follows, but only for patches it receives: a copy that syncs only from a leader who doesn't pass on what it refuses gets the leader's refusals anyway, as ORCHESTRA's downstream peers lose what those upstream distrust.[^ux-compose] A refusal in a followed policy takes effect when the copy receives it, and so does a grant, which is what a thief with the leader's key would use. Each followed policy is evaluated in its own tree, and its refusals reach patches and grants but not the other policies the copy follows, so two leaders who refuse each other both have their refusals applied on a copy that follows both, without a cycle. The copy's own rules sit above every tree it follows.
3. **Authority flows down a tree of grants from each copy's root.** A grant gives a scope to a key or role, within the scope of the grant it relies on, which it names by hash, and may let the grantee grant further. A grant that reaches beyond its parent's scope is narrowed to the overlap, as SPKI intersects authorizations.[^spki-intersect] A hash can't name a patch written after it, so the grants form a tree, as in GUARDTs, where each delegation has one "authorizing parent" and the recursion over revocations "terminates because the event graph is acyclic".[^guardts-revoke] A revocation withdraws one grant, and counts only if it relies on that grant's parent or a grant above it, as GUARDTs lets a replica "revoke any delegation whose authorization chain passes through a delegation it authored", and the root "cannot be revoked".[^guardts-revoke] UCAN and Keyhive do the same: in Keyhive, Alice can cut a certificate "two hops downstream" because "Dan's access runs through Alice".[^ucan-scope][^keyhive-07] [Revocation through the delegation chain](concept-revocation-through-the-delegation-chain.md) collects them. So no revocation can reach the grant it relies on, and grants beside each other can't revoke each other. ECAC and Matrix forbid equals from removing each other too, but rank people by level, whoever granted them: in Matrix nobody can change an entry "greater than or equal to the sender's current power level".[^ecac-levels][^matrix-r10] A grantee can also resign a grant, and a key's holder can renounce the key, which withdraws every grant to it; both only remove, so they need no standing, as OpenPGP accepts revocations "issued by the key itself".[^openpgp-self] In Cramer and Casini's terms these revocations are weak: they withdraw one grant, and the grantee keeps what other grants give.[^cc-dominance] The cost is the one ERA finds in seniority, that "there is always one user who is guaranteed to win any conflicts, even if the roles indicate shared authority":[^era-seniority] two co-admins who fall out go to whoever holds a grant above both, and a stolen key high in the tree can revoke everything below it. Recovering means revoking from above, or by each copy's own root under item 2, and granting again to a new key, with the subtree under it.
4. **Each copy computes its accepted set** by a deterministic function of the patches it stores and its effective policy, the rules its root gives once what it follows is resolved, as [deterministic reconstruction](concept-deterministic-reconstruction.md) gives. Policy patches are evaluated first, in the order of the chain of grants, then data patches. Because a revocation can't reach the grant it relies on, no revocation depends on the standing of the grant it withdraws, and the evaluation of each tree has an order; GUARDTs proves its guarantees under this rule for one shared tree.[^guardts-proof] Endorsements and accepting what a trusted author builds on apply only to data patches, so grants and revocations count only through the tree. Copies with the same effective rules and the same stored patches compute the same set. Each root trusts its own key, so two people's effective rules differ at least there, and how much copies whose rules differ still agree is open.
   - **Trust accepts or refuses; it doesn't rank.** ORCHESTRA uses one priority both to filter updates and to pick among conflicting ones.[^orch-trust][^orch-rec] Here conflicts go to people, as [Leave conflict resolution to people](decision-people-resolve-conflicts.md) decided, and a recomputed set that breaks a constraint, such as a row a revocation brings back, is a conflict to resolve before integrating, as [Resolve conflicts before integrating them](decision-resolve-conflicts-before-integrating.md) decided.
   - **Each copy logs how its accepted set changed,** and why, so that it can show what someone saw earlier and what removed it.
5. **A data patch counts through any grant that covers it, and depending on a patch never vouches for it.** A patch counts if its author's key's counting grants together cover everything it changes, and, by default, if everything it depends on counts. Access through another grant survives a revocation, as in UCAN and Keyhive.[^att-chains] Grants keep one fixed parent, which gives the tree its order; data patches sit at its leaves, so letting them count through any grant adds no cycle. A grant covers every patch of its key in its scope, whenever signed, so granting a key again trusts its past in that scope, except what a revocation voided, which only a grant at or above the grant that revocation relies on brings back; to trust someone again without their past, grant a new key. Renouncing a key counts as a stolen-key revocation of every grant to it, which any revocation from above overrides. A copy can accept more in two ways:
   - **Its policy can accept what a trusted author builds on,** within a scope, as a 2007 Monotone proposal trusts "descendants of untrusted revs, if they are signed by someone you DO trust".[^mtn-uther] This is the agreed example's second policy, Alice's own choice. It takes whole patches, never one a revocation voided, since otherwise anyone trusted could undo a revocation by building on what it voided, and it also accepts patches the author didn't mean to vouch for, such as spam the author deleted.
   - **An author can endorse a patch,** by a signed statement that names it and means "accept this within my scope", as Monotone's certs are signed statements about a revision, kept apart from it.[^mtn-certs] The endorsement counts only for patches whose every change lies in the endorser's scope, the endorsed patch's own dependencies still have to count, and it doesn't pass on to what the endorsed patch itself endorses. It brings back a patch a revocation voided only if the endorser's grant is at or above the grant that revocation relies on, the standing the revocation itself needed.
   - A policy can require a [threshold](concept-threshold-endorsement.md) of endorsements, counting each person once, as gittuf does, and leaving out the author's own, as Gerrit can leave out the uploader's vote.[^gittuf-once][^gerrit-self]
6. **An approval is a review record, checked when integrating.** It names the patch and the patches touching the same rows that the reviewer had accepted, and thresholds don't count it. Under the table model that Patch theory analyses, dependencies are per cell, so nearly every pair of patches commutes,[^patch-theory] and commuting alone would let an approval survive a change to the same row that alters what the reviewer judged, such as a new currency beside an approved price. So an approval survives a move only past patches that touch none of the rows the approved patch touches, a context like Gerrit's "the same diff (including context lines)",[^gerrit-copy] checked against the patches the copy accepts. That doesn't protect a judgement that rested on other rows, such as an exchange rate in another table. An approval of validity, such as a test result, doesn't survive a move, as Gerrit drops a Verified vote on a rebase.
7. **A revocation says what keeps counting directly under the withdrawn grant,** by naming the grants and revocations that rely on it and the patches its holder made under it. A kept grant keeps its place, and its own subtree counts through it. Everything else directly under the withdrawn grant stops counting, whether later, concurrent or back-dated, revocations included: without heads, a revocation signed after its signer lost the grant looks like one signed before, as in ERA's example of a user who back-dates a demotion "despite not being authorised to demote anymore".[^era-fig5] What the default names depends on the reason, which Cramer and Casini and OpenPGP both use to decide what survives:[^cc-reasons][^openpgp-reason]
   - **Moved on:** everything its issuer had accepted when it signed, grants included, since it "makes sense to keep in place the permissions she previously granted", as Cramer and Casini's bridge keeps them "supported by an active delegation chain".[^cc-reasons][^cc-bridge]
   - **Distrusted:** the patches its issuer had accepted, but no grants, since after abuse "it makes sense to delete the permissions she previously issued", and Wobber and others would "honor historical claims and disallow only new dependencies on revoked claims".[^cc-reasons][^wobber-hist]
   - **Stolen key:** only the patches its issuer knows to be good, since after a compromise "all signatures created by that key are suspect", and an X.509 invalidity date can precede the revocation.[^openpgp-reason][^rfc5280]

   When several revocations withdraw one grant, the one that relies on the highest grant decides, and among those that rely on the same grant, something keeps counting only if every one names it. So a superior's list overrides a subordinate's, a thief's or a resignation's. A list can't be widened later: a patch comes back by an endorsement from at or above the grant the deciding revocation relies on, and a grant only by granting again, with its subtree. Keeping a patch commits the issuer no more than accepting it did. The default keeps the issuer's past, as GUARDTs and ECAC keep earlier writes, [content trust](concept-content-trust.md) names kept updates and [revocation reaches concurrent changes](concept-revocation-reaches-concurrent-changes.md) collects what they void, with no heads on patches, but only while the issuer is honest, since an issuer, or a thief with its key, can name less, and only while no grant from at or above its own to the key covers what it left out. Unlike GUARDTs, which invalidates every delegation whose chain passes through a revoked one,[^guardts-revoke] it can keep the revoked person's grants, so whether a grant reached the issuer before it signed decides the outcome, which Cramer and Casini's Timing Indifference treats as a risk.[^cc-timing] A revocation the issuer hadn't received is dropped, which can bring back someone the revoked person had removed, the restoration Jacob and others found, in which a revoking event "thereby re-authorizes" another,[^jacob-reauth] until someone at or above revokes again. The list costs space that grows with the revoked person's history, and it shows which of their patches the issuer refused, so a revocation can't keep those refusals private as item 1 lets a policy. Honest work the issuer hadn't received stops counting until someone at or above endorses it.

What to find out first:

- **Whether ordering authority by grants makes the policy layer well defined** on every history, with exceptions, followed policies and endorsements. A proof, or a model checked on small histories, would settle it. For one shared tree without exceptions, GUARDTs' proofs may already settle it;[^guardts-proof] what remains is what the design adds: kept lists, resignations, followed policies, exceptions and endorsements from above. Where cycles can't be ruled out, the known options behave differently: the well-founded semantics always gives one result, but its undefined atoms spread to everything that depends on them, such as every grant made by either side; listing the alternatives, as Monotone's proposal showed forks to users, can give none, as in a ring of three revocations, or many; and Smith proposed proceeding wherever every candidate agrees.[^rtneg-cycle][^mtn-rfc-fork][^mtn-multi] Gatterbauer and Suciu do the same for prioritized trust, with a guarantee that at least one solution exists: each user sees the values that hold in every stable solution, in quadratic time. Once users can refuse values with constraints, deciding this becomes NP-hard in networks with cycles, whether or not the refusals pass downstream, unless each value carries a refusal of all others, their skeptic paradigm.[^gs-cert][^gs-hard]
- **Whether teams can live with authority ordered by grants.** ERA rejects Kleppmann's seniority ranking, in which "Group creator has rank 1" and each user ranks one below whoever added them, for centralising authority.[^era-seniority] Matrix takes a third way: a grantee can reach the granter's level, after which neither can demote the other, and only the room's creators, who "have infinitely high power level", sit above everyone.[^matrix-r10][^matrix-creators] A threshold of keys at the top of a team's tree, as TUF's root and Radicle's delegates use, could avoid one person winning every conflict while keeping the tree below.[^tuf-root-rot][^radicle-threshold] The alternative is a threshold of peers, as Brocco's trustee changes need "a majority of the trustees defined by that same configuration", which leaves "historical trustee sets" able to produce "alternative governance histories".[^dual-approval][^dual-forks] Asking teams how they remove a co-admin today would settle it, and a model would show whether a threshold brings cycles back.
- **Whether an incremental evaluator matches full recomputation,** and whether copies come to store the same patches when policies widen: Polygraph found that a replica which removes versions has to drop them from its sync summary too, or it never fetches them again.[^mahajan-sync] ORCHESTRA's provenance-based deletion beat recomputing from scratch for deletions of up to about 80% of the instance, but its incremental insertion starts from the data already trusted, which by our reading assumes trust conditions don't change between exchanges, and a revocation here is exactly such a change.[^ux-incremental] An experiment on a model of Mangrove's patches would settle it.
- **How a patch's scope is named,** which [#64](https://github.com/kybernetic-systems/mangrove/issues/64) covers.
- **What recomputing the accepted set costs** on a long history; Rault found that "The older the policy operation, the more substantial the potential re-evaluation",[^rault-66] and a CSF 2016 paper that Cramer and Casini cite, under Not yet read on [Revoking trust](problem-revoking-trust.md), is said to prove some resilient revocation schemes NP-complete.

## Still open

- Which reason a revocation defaults to when its issuer gives none, and whether copies may choose forward-only revocation instead. Settled by a decision that adds to [Name what a revocation keeps](decision-name-what-a-revocation-keeps.md).
- Whether a followed policy can itself follow others, and what happens when policies follow each other in a cycle; Gatterbauer and Suciu's trust passes along without limit, and their hardness results need cycles.[^gs-hard] Settled by a decision that adds to [Keep each copy's trust policy as a signed patch](decision-keep-trust-policies-as-signed-patches.md).
- Whether a followed policy's refusal of a key reaches grants that key makes inside another followed policy's tree. On a copy that follows two leaders who refuse each other, each leader's patches are refused by the other's policy, so both lose them there unless the copy's own rules keep them. Settled by the same decision.
- Whether a distrusted writer can claim a row identifier that someone's scope already names, since UUIDv7 keys are chosen by the copy that creates a row, and Kleppmann and Howard find uniqueness unsafe for a "user-chosen value" unless it comes from a hash.[^bec-table] Settled with [#64](https://github.com/kybernetic-systems/mangrove/issues/64).
- Whether approvals should count towards thresholds, as gittuf counts them,[^gittuf-once] rather than only endorsements, and what separates the two. Settled by a decision that adds to [Bind approvals to the rows they reviewed](decision-bind-approvals-to-the-rows-they-reviewed.md).
- Whether a table's scope covers its rows and columns, as GUARDTs' paths cover what lies below them, or not, as a Secure RDTs privilege on an object "does not mean that the role has access to all values within that object".[^srdt-children] Settled with #64.
- Whether row-level context is the right test for keeping an approval, or whether a patch should record what its reviewer read. Settled by an experiment once patches exist.
- Whether a patch whose dependencies include refused patches it only overrides should count on a copy that refused them: a trusted person's deletion of spam, the resolution of a conflict with a distrusted writer, which depends on every patch in the conflict,[^patch-resolve] or a repair of a thief's values. Under the default, any distrusted writer who writes first or concurrently holds a veto over later work there. Bayou shows that a dependency stated as a test on the state avoids the veto: a new binary need not check the value it replaces.[^bayou-check] Settled by a decision that adds to [Count a patch through its author's grants](decision-count-patches-through-grants.md).
- Whether a dependency names one patch, or is met by any counted patch that sets the same value, as ORCHESTRA keeps a tuple trusted through any one trusted derivation,[^ux-trust] or is a test on the state, as Bayou's dependency checks are,[^bayou-check] or names the patch that inserted the row by its hash, as Kleppmann and Howard's deletions do.[^bec-delete] Settled with the design of patches.
- Whether grants in a followed policy should need a threshold or an acknowledgement before they widen what a copy accepts, as TUF requires a new root to be signed "with both the new and old root keys".[^tuf-root-rot] Settled by a decision that adds to [Keep each copy's trust policy as a signed patch](decision-keep-trust-policies-as-signed-patches.md).
- Whether revoking should refuse while grants depend on the withdrawn one unless its issuer says what happens to them, as SQL's `RESTRICT` does by a review's account, rather than fall back on a default list; and how a team moves a grant to a new parent when it reorganizes, without revoking and re-granting everything under it. Settled by a decision that adds to [Order authority by a tree of grants](decision-order-authority-by-a-tree-of-grants.md) and [Name what a revocation keeps](decision-name-what-a-revocation-keeps.md), after reading the database work under Not yet read on [Revoking trust](problem-revoking-trust.md).
- Whether a revocation for distrust should carry a cut-off in the revoked person's own numbering instead of a list, as Rault's policy operations carry "the Dot of the last document operation" seen,[^rault-dot] which would be constant in size and reveal no refusals, at the cost of a counter each key keeps across devices. Polygraph finds such a cut-off safe only while a thief can't forge the numbering,[^mahajan-forge] and Holochain finds that a restored backup "will appear as a rollback and fork to validators".[^hc-backup] Settled with the design of patches.
- How a person revokes a stolen device when their devices hold grants beside each other: a key above them, a designated revoker as OpenPGP's "Revocation Key subpacket" allows,[^openpgp-self] or renouncing only by the stolen key. Rivest suggests "A weaker form of delegation": the keyholder authorizes a service to report the key as compromised.[^rivest-deleg] [#66](https://github.com/kybernetic-systems/mangrove/issues/66) covers lost keys. Settled with it.
- How roles fit the tree of grants: whether a grant to a role is held by each key in the role, and who may revoke a member's place in it. Settled with the design of policies.
- Whether followed policies need freshness, such as expiry or regular re-signing, so that withholding a refusal can't keep a copy unaware of it. Rivest would have the copy set how fresh the evidence must be, and Holochain's documentation suggests "a signed proof from the administrator that the privilege is still active".[^rivest-recency][^hd-forge] Settled by weighing the clock it needs against the attack.
- What an endorsement commits its signer to, and whether an endorser who vouches for bad patches loses standing, as Debian may "stop accepting advocacy from that developer".[^debian-adv] Settled by a decision that adds to the one on counting patches.
- Whether revocations of equal standing should combine by intersection, as item 7 says, or by union, as Polygraph combines archives' decisions for one compromise, and whether an issuer may correct its list later, as a newer Polygraph predicate for the same compromise replaces the older one.[^mahajan-multi] Settled by a decision that adds to [Name what a revocation keeps](decision-name-what-a-revocation-keeps.md).
- Whether widening a copy's policy can ever remove a patch from its accepted set, and whether moving a copy's root to a later policy only removes candidates, Smith's property (\*).[^mtn-rfc-fork] Revocations make acceptance shrink as patches arrive, by design. Settled by the model in "What to find out first".
- How a copy limits what it stores from people it doesn't trust, so that a flood of patches can't fill it, as [storage and execution authorization](concept-storage-and-execution-authorization.md) separates, and whether refusing a patch also means not passing it on, since relaying refused content may expose the person who relays it. Holochain validates before storing or passing data on, and returns "A warrant in place of data in the case that the data is invalid".[^hc-store][^hc-get] Albouy and others price updates instead of refusing them: each carries a proof of work sized by what it changes, which bounds an adversary's total impact "independent of the number of identities under its control", though it "imposes computational and energy costs on all participants, including honest nodes". They suggest that reputation and endorsements could replace the work for established participants.[^albouy-bound][^albouy-limits] Our reading: a copy could ask for work only from keys its policy doesn't cover, before it stores or relays their patches. Settled by the design of sync.
- How revoking someone's patches meets erasing their data, which [Inverting patches](reference-inverting-patches.md#deleted-data-and-erasure) and [#84](https://github.com/kybernetic-systems/mangrove/issues/84) cover. Settled with the decision on erasure.
- What people see when recomputing the accepted set removes data they've already seen or built on, a question [Inverting patches](reference-inverting-patches.md#what-undo-means-to-people) raises for undo. Bayou shows tentative data apart, in a full view beside a committed one, and its meeting scheduler greys out reservations that are still tentative.[^bayou-views] Settled by the design of the interface.
- Whether people can read and set policies correctly, and which defaults keep them safe when they don't. Settled by testing the policy interface with people.

[^explanation]: [How Mangrove decides whom to trust](explanation-distributed-trust.md), "Each copy chooses".

[^spki-acl]: [SPKI Certificate Theory](publication-spki-certificate-theory.md), Section 1.1, "Glossary", the entries for ACL, CERTIFICATE and THRESHOLD SUBJECT.

[^spki-crl]: [SPKI Certificate Theory](publication-spki-certificate-theory.md), Section 5.2, "Timed CRLs".

[^spki-depth]: [SPKI Certificate Theory](publication-spki-certificate-theory.md), Section 4.1.4, "The choice: boolean".

[^pm-local]: [Decentralized Trust Management](publication-decentralized-trust-management.md), Section 2.2, "The PolicyMaker Language", p. 169.

[^pm-keys]: [Decentralized Trust Management](publication-decentralized-trust-management.md), Section 1.2, "The PolicyMaker Approach", p. 167.

[^pm-rev]: [Decentralized Trust Management](publication-decentralized-trust-management.md), Section 3.2, "A Certificate Revocation Server", p. 171.

[^rt-local]: [Design of a Role-based Trust-management Framework](publication-role-based-trust-management.md), Section 2.2, "Localized authority for roles", p. 3.

[^rt-mono]: [Design of a Role-based Trust-management Framework](publication-role-based-trust-management.md), Section 1, "Introduction", p. 3.

[^rt-rev]: [Design of a Role-based Trust-management Framework](publication-role-based-trust-management.md), Section 7.1, "Implementation", p. 15.

[^openpgp-recv]: [OpenPGP Message Format](publication-openpgp-message-format.md), Section 5.2.1, "Signature Types".

[^gnupg-new]: [GnuPG's options on trust](publication-gnupg-trust-options.md), §4.2.6, "Doing things one usually doesn't want to do", `--no-auto-trust-new-key`.

[^meadowcap-own]: [Meadowcap](publication-meadowcap.md), "Overview".

[^meadowcap-scope]: [Meadowcap](publication-meadowcap.md), "Overview".

[^meadowcap-comm]: [Meadowcap](publication-meadowcap.md), "Capabilities", "Communal Namespaces".

[^ucan-root]: [UCAN](publication-ucan.md), delegation spec, "Token Validation", "Principal Alignment".

[^ucan-rev]: [UCAN](publication-ucan.md), revocation spec, "Introduction".

[^keyhive-creator]: [Keyhive lab notebook](publication-keyhive-lab-notebook.md), entry 07, "A More Involved Example".

[^keyhive-rev]: [Keyhive lab notebook](publication-keyhive-lab-notebook.md), entry 08, "Revocation".

[^keyhive-open]: [Keyhive lab notebook](publication-keyhive-lab-notebook.md), entry 01, its opening paragraphs.

[^p2panda-eventual]: [p2panda-auth](publication-p2panda-auth.md), "Features", "Eventually Consistent Group State".

[^p2panda-res]: [p2panda-auth](publication-p2panda-auth.md), "Design", "Concurrency Resolution for Conflicting Operations".

[^matrix-intro]: [Matrix room version 12](publication-matrix-room-version-12.md), the opening paragraph, under "Room Version 12".

[^matrix-creators]: [Matrix room version 12](publication-matrix-room-version-12.md), "Client considerations", "Event format".

[^matrix-ordering]: [Matrix room version 12](publication-matrix-room-version-12.md), "Definitions", "Reverse topological power ordering".

[^matrix-iac]: [Matrix room version 12](publication-matrix-room-version-12.md), "Definitions", "Iterative auth checks".

[^matrix-r3]: [Matrix room version 12](publication-matrix-room-version-12.md), "Authorisation rules", rule 3.

[^guardts-genesis]: [GUARDTs](publication-guardts.md), Section 4.2.1, p. 9.

[^guardts-paths]: [GUARDTs](publication-guardts.md), Section 3.1, "Overview", "Path-based capabilities", p. 4.

[^guardts-w]: [GUARDTs](publication-guardts.md), Section 4.3.2, "Enforcing Write Access", p. 13.

[^ecac-genesis]: [To the Best of Knowledge and Belief](publication-eventually-consistent-access-control.md), Section 4.2, Execution Authorization, p. 8.

[^ecac-rev]: [To the Best of Knowledge and Belief](publication-eventually-consistent-access-control.md), Section 4.2, "Eventually Consistent Authorization", p. 7.

[^jacob-rev]: [Towards System-Oriented Formal Verification of Local-First Access Control](publication-formal-verification-of-local-first-access-control.md), Section 3, the discussion of the security invariants, p. 5.

[^wobber-lead]: [Policy-based Access Control for Weakly Consistent Replication](publication-policy-based-access-control-for-weakly-consistent-replication.md), Section 3.4.1, "External representation", and Section 3.5, p. 7.

[^wobber-rev]: [Policy-based Access Control for Weakly Consistent Replication](publication-policy-based-access-control-for-weakly-consistent-replication.md), Section 3.6.2, "Revocation", p. 8.

[^wobber-boot]: [Policy-based Access Control for Weakly Consistent Replication](publication-policy-based-access-control-for-weakly-consistent-replication.md), Sections 3.5 and 3.6.1, p. 8.

[^wobber-div]: [Policy-based Access Control for Weakly Consistent Replication](publication-policy-based-access-control-for-weakly-consistent-replication.md), Section 5, "Design motivation and limitations", p. 10.

[^acg-lead]: [ACGreGate](publication-acgregate.md), Section 3.1, p. 6.

[^acg-rel]: [ACGreGate](publication-acgregate.md), Section 6, "Related Work", p. 17.

[^rault-hyp]: [Access control mechanisms for collaborative systems without central authority](publication-access-control-without-central-authority.md), Section 3.1, "Security hypotheses", and Section 3.2, p. 31.

[^rault-39]: [Access control mechanisms for collaborative systems without central authority](publication-access-control-without-central-authority.md), Section 3.4.1, p. 39.

[^rault-48]: [Access control mechanisms for collaborative systems without central authority](publication-access-control-without-central-authority.md), Section 3.5, p. 48.

[^rault-66]: [Access control mechanisms for collaborative systems without central authority](publication-access-control-without-central-authority.md), Section 3.8, "Conclusion", p. 66.

[^comp-sec]: [A Composable CRDT Layer for Byzantine-Resilient Deterministic Reconstruction](publication-composable-crdt-layer-for-byzantine-resilience.md), Section 3.8, "Security extension: signing, authorization, and encryption", p. 6.

[^comp-val]: [A Composable CRDT Layer for Byzantine-Resilient Deterministic Reconstruction](publication-composable-crdt-layer-for-byzantine-resilience.md), Section 3.7, "Validation" and "Applicability", p. 5.

[^comp-disc]: [A Composable CRDT Layer for Byzantine-Resilient Deterministic Reconstruction](publication-composable-crdt-layer-for-byzantine-resilience.md), Section 4.9, "Discussion", p. 8.

[^dual-boot]: [A Dual-CRDT Architecture for Decentralized Trust Governance and Evolution](publication-dual-crdt-trust-governance.md), Section 6, p. 9.

[^dual-auth]: [A Dual-CRDT Architecture for Decentralized Trust Governance and Evolution](publication-dual-crdt-trust-governance.md), Section 4.3, "Authorization Policies", p. 6.

[^dual-appr]: [A Dual-CRDT Architecture for Decentralized Trust Governance and Evolution](publication-dual-crdt-trust-governance.md), Section 5.2, "Governance Approval", p. 8.

[^brocco-5]: [Decoupling Trust in Byzantine CRDTs](publication-decoupling-trust-in-byzantine-crdts.md), Section 5, "Trust evolution and post-compromise handling", p. 5.

[^era-trust]: [ERA](publication-era-duelling-admins.md), Section 5.1, "Arbiter Trust", p. 6.

[^era-epochs]: [ERA](publication-era-duelling-admins.md), Section 4.1, "Epoch events", with Figures 6 and 7, p. 5.

[^era-concl]: [ERA](publication-era-duelling-admins.md), Section 5, "Discussion", p. 6.

[^gittuf-root]: [gittuf design document](publication-gittuf-design.md), "gittuf Policy", "Root of Trust".

[^gittuf-example]: [gittuf design document](publication-gittuf-design.md), "gittuf Policy", "Example gittuf Policy".

[^gittuf-once]: [gittuf design document](publication-gittuf-design.md), "Verification Workflow", "Identifying Authorized Signers for Protected Namespaces".

[^gittuf-comp]: [gittuf design document](publication-gittuf-design.md), "Recovery Scenarios", "An Authorized Key is Compromised".

[^gittuf-rec]: [gittuf design document](publication-gittuf-design.md), "Recovery", "Recovery Mechanisms".

[^gittuf-usage]: [gittuf design document](publication-gittuf-design.md), "Example of Using gittuf".

[^tuf-root]: [The Update Framework specification](publication-the-update-framework.md), §2.1.1, "Root role".

[^tuf-once]: [The Update Framework specification](publication-the-update-framework.md), §5.3, "Update the root role", step 4.

[^tuf-clock]: [The Update Framework specification](publication-the-update-framework.md), §5.1, "Record fixed update start time", and §7.1, "Support for bogus clocks".

[^radicle-iddoc]: [Radicle Protocol Guide](publication-radicle-protocol-guide.md), "Repositories", "Identity Document".

[^radicle-del]: [Radicle Protocol Guide](publication-radicle-protocol-guide.md), "Repositories", "Delegates".

[^radicle-can]: [Radicle Protocol Guide](publication-radicle-protocol-guide.md), "Trust through Self-Certification", "Canonical Branches".

[^gh-rev]: [About protected branches](publication-github-protected-branches.md), "Require pull request reviews before merging".

[^linux-rec]: [Submitting patches to the Linux kernel](publication-linux-submitting-patches.md), "Select the recipients for your patch".

[^debian-archive]: [General Resolution: Endorse the concept of Debian Maintainers](publication-debian-maintainers-resolution.md), "Text", the policy for the archive.

[^debian-adv]: [General Resolution: Endorse the concept of Debian Maintainers](publication-debian-maintainers-resolution.md), "Text", the policy for developers who advocate.

[^levien]: [Attack-resistant trust metrics for public key certification](publication-attack-resistant-trust-metrics.md), Section 1, "Introduction", with Figure 1.

[^lfauth-prior]: [localfirst/auth](publication-localfirst-auth.md), "Prior art".

[^ssb-pubs]: [Scuttlebutt Protocol Guide](publication-scuttlebutt-protocol-guide.md), "Pubs", "Invites".

[^rt-params]: [Design of a Role-based Trust-management Framework](publication-role-based-trust-management.md), Section 1, "Introduction", p. 2.

[^gnupg-trustdb]: [GnuPG's options on trust](publication-gnupg-trust-options.md), §4.2.1, "How to change the configuration", `--trustdb-name`.

[^keyhive-audience]: [Keyhive lab notebook](publication-keyhive-lab-notebook.md), entry 01, "Audience & Application".

[^keyhive-past]: [Keyhive lab notebook](publication-keyhive-lab-notebook.md), "Changes made by someone who is revoked".

[^gittuf-rsl]: [gittuf design document](publication-gittuf-design.md), "Syncing gittuf References", "RSLFetch: Receiving Remote RSL Changes".

[^rault-49]: [Access control mechanisms for collaborative systems without central authority](publication-access-control-without-central-authority.md), Section 3.5.1, "Revised requirements", p. 49.

[^rault-55]: [Access control mechanisms for collaborative systems without central authority](publication-access-control-without-central-authority.md), Sections 3.5.3 and 3.5.4, p. 55.

[^guardts-5]: [GUARDTs](publication-guardts.md), Section 3.1, "Enforcement at replication boundaries", p. 5.

[^ssb-graph]: [Scuttlebutt Protocol Guide](publication-scuttlebutt-protocol-guide.md), "Following", "Follow graph".

[^radicle-seed]: [Radicle Protocol Guide](publication-radicle-protocol-guide.md), "Nodes", "Seeding Repositories".

[^c-threshold]: [Threshold endorsement](concept-threshold-endorsement.md), "Where it's used".

[^c-approval]: [Approval bound to the reviewed state](concept-approval-bound-to-reviewed-state.md).

[^c-attenuated]: [Attenuated delegation](concept-attenuated-delegation.md).

[^c-linked]: [Linked trust](concept-linked-trust.md).

[^c-policy]: [Policy as replicated data](concept-policy-as-replicated-data.md).

[^c-concurrent]: [Revocation reaches concurrent changes](concept-revocation-reaches-concurrent-changes.md).

[^p-mutual]: [Mutual revocation](problem-mutual-revocation.md), "What's been tried".

[^c-hash]: [Hash-linked history](concept-hash-linked-history.md).

[^mtn-hooks]: [Monotone manual](publication-monotone-manual.md), Section 6.1.6, "Trust Evaluation Hooks".

[^mtn-suspend]: [Monotone manual](publication-monotone-manual.md), Section 3.12, "Reserved Certs", the entry for `suspend`.

[^orch-trust]: [The ORCHESTRA Collaborative Data Sharing System](publication-orchestra-collaborative-data-sharing.md), Section 4.3, "Trust policies and provenance", p. 30.

[^orch-rec]: [The ORCHESTRA Collaborative Data Sharing System](publication-orchestra-collaborative-data-sharing.md), Section 5, "Reconciling conflicts among transactions", p. 30.

[^orch-div]: [The ORCHESTRA Collaborative Data Sharing System](publication-orchestra-collaborative-data-sharing.md), Section 7, "Related work", p. 31.

[^gerrit-cr]: [Gerrit Code Review: Review Labels](publication-gerrit-review-labels.md), "Label: Code-Review".

[^gerrit-copy]: [Gerrit Code Review: Review Labels](publication-gerrit-review-labels.md), "`label.Label-Name.copyCondition`".

[^gerrit-inherit]: [Gerrit Code Review: Review Labels](publication-gerrit-review-labels.md), "Customized Labels", "Inheritance", and "`label.Label-Name.canOverride`".

[^gerrit-branch]: [Gerrit Code Review: Review Labels](publication-gerrit-review-labels.md), the opening section and "`label.Label-Name.branch`".

[^mod-lists]: [Matrix moderation policy lists](publication-matrix-moderation-policy-lists.md), "Moderation policy lists" and "m.ban recommendation".

[^mod-open]: [Matrix moderation policy lists](publication-matrix-moderation-policy-lists.md), "Subscribing to policy lists".

[^linux-trees]: [Submitting patches to the Linux kernel](publication-linux-submitting-patches.md), "Obtain a current source tree" and "Describe your changes".

[^asym-wise]: [Asymmetric Distributed Trust](publication-asymmetric-distributed-trust.md), Section 1, "Introduction", p. 2, and Section 4.2, "Naïve and wise processes", p. 10.

[^scope]: [#70](https://github.com/kybernetic-systems/mangrove/issues/70), "Scope".

[^patch-theory]: [Patch theory](explanation-patch-theory.md), "Applying it to tables", "What a patch changes".

[^rfc5280]: RFC 5280, Section 5.3.2, "Invalidity Date", <https://www.rfc-editor.org/rfc/rfc5280#section-5.3.2>, read on 2027-01-02.

[^ux-trust]: [Update Exchange with Mappings and Provenance](publication-update-exchange-with-mappings-and-provenance.md), Section 3.3, "Assigning Trust to Provenance", and Example 7, p. 10.

[^ux-deps]: [Update Exchange with Mappings and Provenance](publication-update-exchange-with-mappings-and-provenance.md), Section 3.1, "Update Translation", p. 7, and Section 8, "Future Work", p. 20.

[^ux-static]: [Update Exchange with Mappings and Provenance](publication-update-exchange-with-mappings-and-provenance.md), Section 2.1, "Update Translation and Query Answers", p. 5.

[^orch-future]: [The ORCHESTRA Collaborative Data Sharing System](publication-orchestra-collaborative-data-sharing.md), Section 8, "Ongoing work", "Mapping evolution", p. 32.

[^mtn-rfc]: [Monotone's versioned policy RFC](publication-monotone-versioned-policy-rfc.md), Nathaniel Smith, 10 September 2006, msg00140, the opening paragraphs.

[^mtn-rfc-fork]: [Monotone's versioned policy RFC](publication-monotone-versioned-policy-rfc.md), msg00140, "The problem" and "Another try".

[^mtn-rfc-rev]: [Monotone's versioned policy RFC](publication-monotone-versioned-policy-rfc.md), msg00140, "Remaining problems".

[^mtn-uther]: [Monotone's versioned policy RFC](publication-monotone-versioned-policy-rfc.md), "The 2007 message", William Uther, 17 April 2007, msg00151, the paragraph on revoking a key.

[^mtn-uther-model]: [Monotone's versioned policy RFC](publication-monotone-versioned-policy-rfc.md), "The 2007 message", msg00151, the paragraphs on a centralised view and on a branch of files.

[^rtneg-excl]: [Nonmonotonic Trust Management for P2P Applications](publication-nonmonotonic-trust-management.md), Section 3.2, "Extending RT0 with negation", p. 4.

[^rtneg-trace]: [Nonmonotonic Trust Management for P2P Applications](publication-nonmonotonic-trust-management.md), Section 5, "Credential Chain Discovery", p. 9.

[^rtneg-strat]: [Nonmonotonic Trust Management for P2P Applications](publication-nonmonotonic-trust-management.md), Section 4, "Semantics", pp. 6–7.

[^rtneg-cycle]: [Nonmonotonic Trust Management for P2P Applications](publication-nonmonotonic-trust-management.md), Section 4.1, Example 4.4, p. 8, and the paragraph after it, p. 9.

[^tuf-freeze]: [The Update Framework specification](publication-the-update-framework.md), §1.5.2, "Goals to protect against specific attacks", and §4.6, "File formats: timestamp.json".

[^mod-risk]: [Matrix moderation policy lists](publication-matrix-moderation-policy-lists.md), "Security considerations".

[^gerrit-self]: [Gerrit Code Review: Review Labels](publication-gerrit-review-labels.md), "`label.Label-Name.ignoreSelfApproval (deprecated)`".

[^ux-compose]: [Update Exchange with Mappings and Provenance](publication-update-exchange-with-mappings-and-provenance.md), Section 3.3, "Assigning Trust to Provenance", third paragraph, and Section 2.2, Example 4, pp. 6 and 10.

[^ux-incremental]: [Update Exchange with Mappings and Provenance](publication-update-exchange-with-mappings-and-provenance.md), Section 4.2, "Incremental Update Exchange", p. 14, and Section 6.3, p. 18.

[^ecac-levels]: [To the Best of Knowledge and Belief](publication-eventually-consistent-access-control.md), Section 5.3, "ECAC Implementation Simplicity", p. 12.

[^mtn-certs]: [Monotone manual](publication-monotone-manual.md), Section 1.4, "Certificates".

[^mtn-multi]: [Monotone's versioned policy RFC](publication-monotone-versioned-policy-rfc.md), msg00140, "Multiple candidates".

[^openpgp-reason]: [OpenPGP Message Format](publication-openpgp-message-format.md), Section 5.2.3.23, "Reason for Revocation".

[^patch-resolve]: [Patch theory](explanation-patch-theory.md), "Resolving a conflict".

[^tuf-root-rot]: [The Update Framework specification](publication-the-update-framework.md), §6.1, "Key management and migration".

[^guardts-revoke]: [GUARDTs: Decentralized Access Control for Replicated Data Types](publication-guardts.md), Section 4.2.3, "Cascading Revocations", p. 11.

[^ucan-scope]: [UCAN](publication-ucan.md), revocation spec, "Semantics", "Scope".

[^matrix-r10]: [Matrix room version 12](publication-matrix-room-version-12.md), "Authorisation rules", rule 10, on power levels.

[^openpgp-self]: [OpenPGP Message Format](publication-openpgp-message-format.md), Section 11.1, "Transferable Public Keys".

[^cc-dominance]: [Postulates for Revocation Schemes](publication-postulates-for-revocation-schemes.md), Section 2.1, pp. 3–4.

[^cc-timing]: [Postulates for Revocation Schemes](publication-postulates-for-revocation-schemes.md), Section 3.2, "The four postulates", pp. 9–11, and Section 2.2, "Problems with Hagström et al.’s framework", p. 4.

[^cc-bridge]: [Postulates for Revocation Schemes](publication-postulates-for-revocation-schemes.md), Section 6, "Adding local revocations: DPR", p. 17.

[^era-seniority]: [ERA: Epoch-Resolved Arbitration for Duelling Admins in Group Management CRDTs](publication-era-duelling-admins.md), Section 3.2, "Design Considerations", p. 4.

[^jacob-reauth]: [Towards System-Oriented Formal Verification of Local-First Access Control](publication-formal-verification-of-local-first-access-control.md), Section 3, the discussion of the security invariants, p. 5.

[^att-chains]: [Attenuated delegation](concept-attenuated-delegation.md), "Several chains".

[^dual-approval]: [A Dual-CRDT Architecture for Decentralized Trust Governance and Evolution](publication-dual-crdt-trust-governance.md), Section 5.2, "Governance Approval", p. 8.

[^dual-forks]: [A Dual-CRDT Architecture for Decentralized Trust Governance and Evolution](publication-dual-crdt-trust-governance.md), Section 6.3, "Governance History Forks", p. 11.

[^guardts-proof]: [GUARDTs: Decentralized Access Control for Replicated Data Types](publication-guardts.md), Section 5.2, "Capabilities Cannot Be Expanded", p. 15, and Section 5.4, after Theorem 5.6, p. 16.

[^keyhive-07]: [Keyhive lab notebook](publication-keyhive-lab-notebook.md), entry 07, "Revocation".

[^spki-intersect]: [SPKI Certificate Theory](publication-spki-certificate-theory.md), Section 6.3.1, "AIntersect".

[^era-fig5]: [ERA: Epoch-Resolved Arbitration for Duelling Admins in Group Management CRDTs](publication-era-duelling-admins.md), Section 3.2, Figure 5, p. 4.

[^cc-reasons]: [Postulates for Revocation Schemes](publication-postulates-for-revocation-schemes.md), Section 1, "Introduction", pp. 1–2.

[^wobber-hist]: [Policy-based Access Control for Weakly Consistent Replication](publication-policy-based-access-control-for-weakly-consistent-replication.md), p. 8, Section 3.6.2, "Revocation".

[^radicle-threshold]: [Radicle Protocol Guide](publication-radicle-protocol-guide.md), "Repositories", "Identity Document".

[^rault-dot]: [Access control mechanisms for collaborative systems without central authority](publication-access-control-without-central-authority.md), Section 3.5.1, "Revised requirements", p. 49.

[^linux-sob]: [Submitting patches to the Linux kernel](publication-linux-submitting-patches.md), "Sign your work - the Developer’s Certificate of Origin".

[^taylor-progress]: [Reconciling while Tolerating Disagreement](publication-reconciling-while-tolerating-disagreement.md), Section 3.1, "Maximal progress and monotonicity".

[^taylor-ante]: [Reconciling while Tolerating Disagreement](publication-reconciling-while-tolerating-disagreement.md), Section 4.2, "Replacement and Deletion", first paragraph.

[^taylor-def5]: [Reconciling while Tolerating Disagreement](publication-reconciling-while-tolerating-disagreement.md), Section 4.2, Definition 5 and the paragraph before it.

[^taylor-trust]: [Reconciling while Tolerating Disagreement](publication-reconciling-while-tolerating-disagreement.md), Section 3.1, "Preliminaries", the list of goals, and "Trust policies".

[^taylor-fig2]: [Reconciling while Tolerating Disagreement](publication-reconciling-while-tolerating-disagreement.md), Section 4, Figure 2, its caption.

[^bayou-ac]: [Managing Update Conflicts in Bayou](publication-managing-update-conflicts-in-bayou.md), Section 8, "Access Control", p. 180.

[^bayou-primary]: [Managing Update Conflicts in Bayou](publication-managing-update-conflicts-in-bayou.md), Section 6, "Write Stability and Commitment", its paragraphs on the primary, p. 177.

[^bayou-check]: [Managing Update Conflicts in Bayou](publication-managing-update-conflicts-in-bayou.md), Section 4.2, "Dependency checks", p. 176.

[^bayou-undo]: [Managing Update Conflicts in Bayou](publication-managing-update-conflicts-in-bayou.md), Section 5, "Replica Consistency", p. 177.

[^bayou-locus]: [Managing Update Conflicts in Bayou](publication-managing-update-conflicts-in-bayou.md), Section 6, "Write Stability and Commitment", its last three paragraphs, p. 178.

[^imine-admin]: [A Flexible Access Control Model for Distributed Collaborative Editors](publication-flexible-access-control-for-collaborative-editors.md), Section 3.3, "Collaboration Protocol", p. 93.

[^imine-undo]: [A Flexible Access Control Model for Distributed Collaborative Editors](publication-flexible-access-control-for-collaborative-editors.md), Section 4.2, p. 97, and Section 5.2, the paragraph before Algorithm 4, p. 101.

[^imine-policy]: [A Flexible Access Control Model for Distributed Collaborative Editors](publication-flexible-access-control-for-collaborative-editors.md), Section 3.2, "Shared Policy Object", p. 92.

[^srdt-leader]: [Secure RDTs](publication-secure-rdts.md), Section 3.4, "Overview of Assumptions", p. 227:9.

[^srdt-static]: [Secure RDTs](publication-secure-rdts.md), Section 3.4, p. 227:9, and Section 7.5.4, p. 227:23.

[^srdt-paths]: [Secure RDTs](publication-secure-rdts.md), Section 3.1.1, "Specifying Object Paths With Path Selectors", p. 227:6.

[^srdt-attr]: [Secure RDTs](publication-secure-rdts.md), Section 7.5.4, "Expanded Set of Policy Attributes", p. 227:23.

[^srdt-deny]: [Secure RDTs](publication-secure-rdts.md), Section 3.1.2, "Specifying Security Policies", p. 227:7.

[^mahajan-cut]: [Compromise Recovery for Weakly Consistent Replication](publication-compromise-recovery-for-weakly-consistent-replication.md), Section 3.2.2, "Precompromise cut", p. 135.

[^mahajan-multi]: [Compromise Recovery for Weakly Consistent Replication](publication-compromise-recovery-for-weakly-consistent-replication.md), Sections 3.3.3 to 3.3.5, p. 137, and Section 6, "Untrusted Archives", p. 142.

[^mahajan-taint]: [Compromise Recovery for Weakly Consistent Replication](publication-compromise-recovery-for-weakly-consistent-replication.md), Section 2.3, p. 134, and Section 3.2.3, "Taint vector", p. 136.

[^mahajan-forge]: [Compromise Recovery for Weakly Consistent Replication](publication-compromise-recovery-for-weakly-consistent-replication.md), Section 7, "Discussion", "Strengthening the threat model", p. 143.

[^mahajan-assume]: [Compromise Recovery for Weakly Consistent Replication](publication-compromise-recovery-for-weakly-consistent-replication.md), Section 2.1, "System model", p. 133, and Section 7, "Compromise discovery", p. 142.

[^rivest-recency]: [Can We Eliminate Certificate Revocation Lists?](publication-can-we-eliminate-certificate-revocation-lists.md), Section 2, "The acceptor should set recency requirements", Proposition 1.

[^rivest-key]: [Can We Eliminate Certificate Revocation Lists?](publication-can-we-eliminate-certificate-revocation-lists.md), Section 6, "Key Compromise is Different".

[^hc-dna]: [Holochain white paper](publication-holochain-white-paper.md), "Source Chain: Formal State Model", p. 19.

[^hc-migrate]: [Holochain white paper](publication-holochain-white-paper.md), "Detailed Axioms and Architectural Consequences", p. 5, and Appendix A, "The Action Data Type", pp. 35–36.

[^hc-grant]: [Holochain white paper](publication-holochain-white-paper.md), "Security & Safety", "Cryptographic Object Capabilities", p. 30.

[^hc-witness]: [Holochain white paper](publication-holochain-white-paper.md), "Fault Tolerance", item 3, and "Multi-agent reality binding (Countersigning)", p. 12.

[^hc-minority]: [Holochain white paper](publication-holochain-white-paper.md), "Scaling Coherence across Consenting Agents", p. 7.

[^hc-must-get]: [Holochain white paper](publication-holochain-white-paper.md), Appendix A, "HDI", "Functions Necessary for Application Validation", pp. 40–41.

[^hc-countersign]: [Holochain white paper](publication-holochain-white-paper.md), "Multi-agent reality binding (Countersigning)", p. 12.

[^hc-block-both]: [Holochain white paper](publication-holochain-white-paper.md), "Detailed Axioms and Architectural Consequences", the paragraph on incorrect actions, p. 4.

[^hc-warrant]: [Holochain white paper](publication-holochain-white-paper.md), "Warrants", pp. 30–31.

[^hc-backup]: [Holochain white paper](publication-holochain-white-paper.md), "Fault Tolerance", item 2, p. 12.

[^hc-store]: [Holochain white paper](publication-holochain-white-paper.md), "System Description", "Agents", p. 8.

[^hc-get]: [Holochain white paper](publication-holochain-white-paper.md), Appendix A, "High-Level Networking (Holochain P2P)", Get, p. 64.

[^hd-grant]: [Holochain developer documentation](publication-holochain-developer-docs.md), "Calls and Capabilities", "How to secure functions against unauthorized use".

[^hd-remote]: [Holochain developer documentation](publication-holochain-developer-docs.md), "Calls and Capabilities", "Remote call".

[^hd-author]: [Holochain developer documentation](publication-holochain-developer-docs.md), "Capabilities" (Build), "Create a capability grant".

[^hd-forge]: [Holochain developer documentation](publication-holochain-developer-docs.md), "Validation", "Guidelines for writing validation rules".

[^bec-thm]: [Byzantine Eventual Consistency](publication-byzantine-eventual-consistency.md), Section 3.2, Theorem 3.1, p. 3.

[^bec-table]: [Byzantine Eventual Consistency](publication-byzantine-eventual-consistency.md), Table 1, p. 10.

[^bec-delete]: [Byzantine Eventual Consistency](publication-byzantine-eventual-consistency.md), Section 5.5, "BEC replication using causal broadcast", with Algorithm 3, p. 10.

[^bec-same]: [Byzantine Eventual Consistency](publication-byzantine-eventual-consistency.md), Appendix B, Lemma B.1 and its proof, p. 16.

[^gs-cert]: [Data Conflict Resolution Using Trust Mappings](publication-data-conflict-resolution-using-trust-mappings.md), Section 2.1, Definition 2.7, p. 4, and Section 2.4, Theorem 2.12, p. 5.

[^gs-hard]: [Data Conflict Resolution Using Trust Mappings](publication-data-conflict-resolution-using-trust-mappings.md), Section 3.2, Theorem 3.4, p. 8, and Section 3.3, "Discussion", p. 9.

[^gs-global]: [Data Conflict Resolution Using Trust Mappings](publication-data-conflict-resolution-using-trust-mappings.md), Section 2.4, "An Algorithm for Conflict Resolution", Algorithm 1, p. 5.

[^rivest-deleg]: [Can We Eliminate Certificate Revocation Lists?](publication-can-we-eliminate-certificate-revocation-lists.md), Section 6, "Key Compromise is Different".

[^bayou-views]: [Managing Update Conflicts in Bayou](publication-managing-update-conflicts-in-bayou.md), Section 2.1, p. 173, and Section 7, pp. 178–179.

[^mahajan-sync]: [Compromise Recovery for Weakly Consistent Replication](publication-compromise-recovery-for-weakly-consistent-replication.md), Section 4, "Implementation", p. 139.

[^srdt-children]: [Secure RDTs](publication-secure-rdts.md), Section 3.1.2, "Specifying Security Policies", p. 227:7.

[^albouy-bound]: [Bounding Byzantine Impact in Open CRDT Systems](publication-bounding-byzantine-impact-in-open-crdt-systems.md), Section 3.1.2, "Bounded Impact of Byzantine Operations", p. 4.

[^albouy-limits]: [Bounding Byzantine Impact in Open CRDT Systems](publication-bounding-byzantine-impact-in-open-crdt-systems.md), Section 6, "Limitations and Alternatives to PoW", p. 7.

[^albouy-back]: [Bounding Byzantine Impact in Open CRDT Systems](publication-bounding-byzantine-impact-in-open-crdt-systems.md), Section 5, "Security Discussion", p. 7.
