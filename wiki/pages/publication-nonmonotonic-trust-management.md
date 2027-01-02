---
description: "RT⊖: role-based trust management with negation-in-context, under the well-founded semantics"
aliases:
  - RT⊖
  - Negation-in-context
  - Nonmonotonic Trust Management for P2P Applications
url: https://arxiv.org/abs/cs/0510061
authors:
  - Marcin Czenko
  - Ha Tran
  - Jeroen Doumen
  - Sandro Etalle
  - Pieter Hartel
  - Jerry den Hartog
year: 2005
---

# Nonmonotonic Trust Management for P2P Applications

"Nonmonotonic Trust Management for P2P Applications", by Marcin Czenko, Ha Tran, Jeroen Doumen, Sandro Etalle, Pieter Hartel and Jerry den Hartog, extends RT0 with RT⊖, which "adds a restricted form of negation to the standard RT language, thus admitting a controlled form of non-monotonicity".[^p1] A principal can add to its role the members of one role who aren't members of another. The authors argue that a community's decisions, such as admitting a coordinator only when no coordinator objects, need this. They give the meaning by the well-founded semantics of logic programs, because trust policies can't be expected to be stratified, and they extend credential chain discovery to it, assuming each role's complete definition can be found through its issuer.[^p7-strat][^p9-trace] It appeared at the 1st International Workshop on Security and Trust Management (STM 2005), announced for ENTCS.[^p1]

We read the arXiv preprint, cs/0510061v1, marked "STM 2005 Preliminary Version", on 2027-01-02. Page numbers are the ones printed at the foot of its pages.

## Negation in context

- The new statement is `A.r ← B1.r1 ⊖ B2.r2`: "All members of B1.r1 which are not members of B2.r2 are added to A.r".[^p4-excl] For example, `Company.verifycode ← Company.tester ⊖ Company.developer` keeps developers from testing their own code.[^p4-excl]
- The first role is the negation's context. It limits whom the negation is checked for, so "Thanks to negation in context we can provide a reasonable overestimation of this set".[^p9-trace] Dropping every negation gives the context policy, and Lemma 5.2 shows that every role is contained in its context, and that whoever is outside the context is definitely not in the role.[^p10-lemma]
- The authors follow Dung and Thang, for whom a system "should be monotonic with respect to the credential submitted by the client but could be non-monotonic with respect to the site’s local information about the client", and extend non-monotonicity to cases "when the context for negation can be provided".[^p2-dung]
- RT^DT's thresholds and role activations can model separation of concerns "to some extent", but only with manifold roles, and "the examples we present in the sequel cannot be modelled in RT DT".[^p4-rtdt]

Our reading: this fills the gap that [linked trust](concept-linked-trust.md) names under "Exceptions". `Alice.writer ← Alice.friend.writer ⊖ Alice.blocked` accepts whoever her friends name, except whoever she blocks.

## Approval by the absence of objection

- In the authors' community, "all the existing coordinators of a given community must approve" a new coordinator, and logic-based languages can check that "without explicitly enumerating these coordinators" only by checking that no coordinator disapproves.[^p3-coord]
- Each coordinator keeps a black list, `disagreeToAdd`, which "must be defined by each coordinator".[^p5-black] Being in a coordinator's `agreeToAdd` role "is not sufficient". "It is necessary that no other coordinators says that an entity is a member of her disagreeToAdd role."[^p6-table1]
- A coordinator chooses how she votes. She can leave her approvals empty and "use her disagreeToAdd role to block some candidates", accepting "all other candidates proposed by other coordinators", or she can define her black list as every candidate she hasn't approved, so that she "distrusts any entity she does not accept locally".[^p5-black]
- Coordinators find each other through a `knows` relation whose graph must be "strongly connected", followed transitively by `A.allCoord ← A.allCoord.coord`.[^p3-coord][^p6-table1]

Our reading: this is consent by no objection, a veto held by each coordinator. Because the negation is negation as failure, a coordinator whose black list can't be found counts as not objecting, which is the unsafe case the authors raise in their conclusion.[^p13-concl]

## The semantics, and cycles through negation

- They choose the well-founded semantics because it "imposes no restrictions on the syntax of programs, provides an unique model for each program (as opposed to e.g. the stable model semantics [11])".[^p6-wf] It is three-valued, so some atoms stay "undefined".[^p7-wf]
- "In a TM system it is impossible to avoid circular references, and we cannot expect policies to be (locally) stratified", which they say rules out the perfect model semantics.[^p7-strat] In their related work they repeat that "we cannot expect policies to be stratified", against approaches that "impose a stratified use of negation".[^p13-related]
- A positive cycle, such as A.r ← B.r with B.r ← A.r, must leave outsiders out of the role, as in RT0. Kunen's and Fitting's semantics give undefined there, while "The WF semantics does return false".[^p7-wf]
- In Example 4.1, with `s :- ¬t` and `t :- ¬s` and `u :- ¬s`, "s, t, and u are undefined".[^p7-wf]
- An undefined membership counts as neither: Z "is not considered to be a member of the role, nor of the negated role".[^p8-undef]
- Two roles that exclude each other, `A.r ← B.r ⊖ C.r` and `C.r ← B.r ⊖ A.r`, with D in B.r, leave D "not a member of either A.r or C.r". The authors call these "negative circular dependencies" and warn that "care is required when reasoning about policies" that have them.[^p8-cycle][^p9-cycle]

Our reading: under this semantics, two equals who each exclude the other both end up outside the contested role, along with anything that depends on it. Every evaluator holding the same credentials gets that result, and the order in which credentials arrived plays no part. The paper has no notion of time, so a revocation made after the other one, as well as one made concurrently, still forms the cycle.

Our reading: evaluating in layers is stratification. The authors' claim that trust policies can't be expected to be stratified applies within a layer of policies that refer to each other. Their answer is a semantics that always gives one model, with some members undefined. Their treatment of positive cycles as adding no one matches a rule that a policy reached again along a cycle of linked rules adds nothing.

## Who must hold what

- Chain discovery assumes "that A stores (or at least, is able to find) the complete definition of each of her roles A.r, i.e. that the credentials involved are issuer-traceable".[^p9-trace] The algorithm follows the construction of the well-founded model step by step.[^p11-alg]
- "In the current prototype storage is centralised and we assume that all credentials can be traced by the issuer."[^p11-impl]
- The authors find the assumption realistic for their scenario, because coordinators "are generally assumed to be available sufficiently often". In general, though, "we cannot safely determine that A is not in B’s role r by absence of credentials". Instead "we could ask B to explicitly state that A is not a member of B.r", which "is sufficient if we know the context of a role".[^p13-concl] Other ways to keep roles safe are left to "further research".[^p14-concl]
- Keys stand for entities, which "assumes that each entity is the sole holder of a particular key", and "the initial trust in a new key will be low".[^p2-keys]
- The policy of a virtual community "can be seen as a product of the policies of the community members", and a central Community Authorisation Service "does not fit well in the spirit of P2P networks".[^p12-related]

Our reading: the negation doesn't remove RT's need for complete information. It assumes that information is available, from each role's issuer. A principal's exceptions over roles it defines itself need only its own definitions. Exceptions over another principal's roles need that principal's complete definition, or its explicit statement of who isn't a member.

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** exclusion statements in each principal's own roles.
- **Endorsements:** unanimity expressed as no objection, each coordinator holding a veto.
- **Delegation:** exceptions to linked roles, and transitive discovery of coordinators.
- **Revoking trust:** negative circular dependencies, and what the well-founded semantics gives for them, which bears on [mutual revocation](problem-mutual-revocation.md).
- **Defaults:** low initial trust in a new key.
- **Assumptions:** complete role definitions traceable to their issuers, centralised storage in the prototype, available coordinators, a strongly connected `knows` graph, and no clocks.

[^p1]: Abstract, and the footnote naming the workshop, p. 1.

[^p2-dung]: Section 1, "Introduction", p. 2.

[^p2-keys]: Section 2, "Virtual Communities", p. 2.

[^p3-coord]: Section 2, "Virtual Communities", p. 3.

[^p4-excl]: Section 3.2, "Extending RT0 with negation", p. 4.

[^p4-rtdt]: Section 3.2, "Extending RT0 with negation", p. 4.

[^p5-black]: Section 3.3, "Modelling virtual communities using RT⊖", p. 5.

[^p6-table1]: Table 1, "Roles used by coordinators", p. 6.

[^p6-wf]: Section 4, "Semantics", p. 6.

[^p7-wf]: Section 4, "Semantics", and Example 4.1, p. 7.

[^p7-strat]: Section 4, "Semantics", p. 7.

[^p8-undef]: Section 4.1, "Translating RT⊖ to GLP", after Definition 4.3, p. 8.

[^p8-cycle]: Section 4.1, Example 4.4, p. 8.

[^p9-cycle]: Section 4.1, the paragraph after Example 4.4, p. 9.

[^p9-trace]: Section 5, "Credential Chain Discovery", p. 9.

[^p10-lemma]: Section 5, Lemma 5.2 and the paragraph after it, p. 10.

[^p11-alg]: Section 5, the end of the algorithm, p. 11.

[^p11-impl]: Section 6, "Implementation", p. 11.

[^p12-related]: Section 7, "Related Work", p. 12.

[^p13-related]: Section 7, "Related Work", p. 13.

[^p13-concl]: Section 8, "Conclusions and future work", p. 13.

[^p14-concl]: Section 8, "Conclusions and future work", p. 14.
