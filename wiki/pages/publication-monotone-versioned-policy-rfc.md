---
description: A 2006 Monotone thread on versioning trust rules in a policy branch that decides its own heads
aliases:
  - "[RFC] versioned policy -- bootstrapping"
  - Versioned policy
  - Policy branches
  - Trust seed
  - Candidate set
url: https://lists.gnu.org/archive/html/monotone-devel/2006-09/msg00140.html
authors:
  - Nathaniel Smith
year: 2006
---

# Monotone's versioned policy RFC

In "[RFC] versioned policy -- bootstrapping", Nathaniel Smith proposes keeping Monotone's trust rules in a versioned "policy branch". The proposal has a circularity. The rules in force should be "those written in the head of the policy branch", but "it's those very trust rules that are supposed to let us determine what counts as a head".[^s-intro] Smith shows why the obvious fixed point lets one of two equal admins take over the project. He replaces it with a reachability rule: an antagonistic fork becomes two candidates that users choose between. He admits he doesn't have "solutions to all the problems", and he leaves open how a revocation beats a concurrent use of the revoked right.[^s-intro][^s-remaining] Smith posted the proposal to the monotone-devel mailing list on 10 September 2006, and Wim Oudshoorn, Timothy Brownawell and Smith replied the same day. A later message, by William Uther in April 2007, weighs the proposals then on the table.

We read text copies of msg00140, msg00142, msg00143, msg00144, msg00146 and msg00148 from the GNU mailing-list archive, and of the 2007 message msg00151, on 2027-01-02. The thread index also lists two replies by Bruce Stephens, which we didn't read. The [Monotone manual](publication-monotone-manual.md) describes the trust hooks that shipped, which each user sets locally. These messages propose versioning the policy itself.

## The circularity, and the naive fixed point

Smith needs "some sort of special mechanism to get from a trust seed to the current trust tree". He warns that the wrong rules "would make it possible for someone to hijack a project, or make it impossible to fully revoke someone's access".[^s-intro]

He sets a requirement for an antagonistic fork. If two admins have equal rights, "it must not be possible for either admin to unilaterally kick out the other one, without recourse". The only behaviour he knows that meets it is this: "one group of admins can kick out another group", the ousted group "cannot re-instate themselves", and what they can do is "retaliate by dragging the project to a halt, until individual users decide which side of the fork to follow".[^s-problem]

The straw man is a fixed point. Start from the trust seed's rules, find the policy branch's heads under them, adopt the rules in those heads, and repeat until nothing changes. It "always converges (because it always moves downwards in the graph, never up, at least if you make some mild assumptions)".[^s-problem] It fails on a chain A, B, C:

- A grants Alice and Mallory access.
- B, signed by Alice, grants only Alice.
- C, signed by Mallory and a child of B, grants only Mallory.

Under A's rules both B and C are in the branch, the head is C, and "Mallory wins". Alice could commit again and take control back, so "The result is trust rules that oscillate without end, rather than converging to contradiction".[^s-problem]

Smith diagnoses the failure with a property he calls (\*). The candidate set is the set of revisions that are "viable choices for the current trust tree". A revision is reachable if it was ever in that set. Property (\*) says: "Once a revision R enters the candidate set, it cannot be pushed out except by the arrival of some revision that _R_ believes should replace it." Stated another way, "resetting your trust seed to some reachable descendent, should only ever remove revisions from the candidate set, never add them".[^s-problem] The fixed point breaks (\*). B says C shouldn't be trusted, yet C's arrival pushes B out. Moving the seed to B changes the set from {C} to {B}, "which is not a simple shrinking".[^s-problem]

## The reachability rule

In Smith's replacement, a revision R with cert C is "trivially reachable" from S "if R is a descendent of S, and C is a cert trusted by S which claims that R is in the policy branch". These edges form an overlay graph, and the candidate set is its heads.[^s-another] In the example, B and C are both trivially reachable from A, but C isn't reachable from B, so the candidate set is {B, C}. "Monotone can detect this and throw up its hands." Because of (\*), users can point their trust seed at B or at C, and "from that point either Mallory or Alice is fully gone".[^s-another] Smith accepts that this means "some disagreement between the "candidate set" and "heads of policy branch"".[^s-another]

Oudshoorn proposes a variant. It keeps an edge only from a parent to a child it trusts, and takes the "maximal elements" reachable from the seed as a "trust frontier". Under it, Mallory "has to commit a descendant of A not B to get the same effect".[^w142] Brownawell recalls this as the algorithm from earlier discussion and finds it "nicer".[^t143] Smith replies that it is "the same algorithm, except that you only consider jumping from a revision to its immediate children, as opposed to all descendents". He objects on two grounds. It breaks "the general rule in monotone that the difference between child and descendent doesn't matter", so a fast-forward `propagate` that only adds a cert "would fail" on a policy branch.[^s146] And if C' merges B and C, Oudshoorn's rule makes "B and C' are both candidates, even though C' is a child of B".[^s146] Oudshoorn answers: "I don't think it will make a material difference one way or the other."[^w148] Our reading: under Smith's rule, a policy revision that descends from a distrusted one is still a candidate if a trusted revision's rules admit it, as C' is admitted from B.

## Multiple candidates

Smith's simplest response to several candidates is to "throw up our hands and refuse to go on". That would also stop work in a harmless case: "if two admins both independently add a new user, they will create accidental divergence until they merge".[^s-multiple] His alternative is to fault only on disagreement. "We query every member of the candidate set, and if they all agree, we go with that." A disagreement that the current task doesn't depend on causes "no problem".[^s-multiple]

## Revocation against a concurrent use

Smith thinks the algorithm suffices if trust is tracked per branch only. In that case, committing to the policy branch "is equivalent to full project admin access", and "anyone who could ever commit to the policy branch forever retains the ability to stall the project -- this is inevitable".[^s-remaining] The trouble comes with metadata that non-admins change. In his next example, A lets Alice change policy and Tom create branches. B, by Alice, revokes Tom. C, a child of A rather than of B, is Tom adding a branch. "Somehow, it seems like B has to beat C here, because otherwise we can never make anyone go away." But then (\*) "is actually not the right property", since C is a candidate when B is absent. "I don't know how to solve this; losing (\*) makes me nervous."[^s-remaining]

Smith considers two ways out. One is to split the rules into a "trust branch" and a "metadata branch". He finds this "a nightmare to explain to users", with only three possible levels of access: "god", "all metadata but that's it" and "nobody".[^s-remaining] His "one ray of hope" is that the two cases differ. C still accepts the A to B transition, because Tom can't revoke Alice, "while revision B says that the A->C transition was not". In the Alice/Mallory case, "the two heads each reject the other".[^s-remaining] Later he adds that "we may need the ability for some admins to be so awesome that they can override rule changes that they have never seen", and says "I don't know how to make that work".[^s146] Our reading: the message says no more on the revocation than "it seems like B has to beat C". It discusses no grant concurrent with a revocation. Its only concurrent grants are the two admins adding users independently, which it treats as divergence.

## Who should choose, and what users see

Oudshoorn objects that "everyone who ever had commit access could always stall the project". He wants every revision from someone he distrusts kept out of his database. He also objects that choosing a new trust seed "is forced on all users", when a user "more or less trusts the owner of the database I sync with".[^w142-general] Brownawell separates three levels: "admin permissions, commit permissions (so that the commit is visible), and netsync permissions (whether it even gets to your database)".[^t143] He suggests starting by asking "the server what its trust seed is". A user could trust both forks through a "trust seed <=> project name mapping" kept locally.[^t143]

Oudshoorn then imagines the user's side of a fork: "Sorry, there are conflicting trust policies. Please figure out which one to trust and come back later."[^w144-story] Users who pick different seeds would see different revisions: "I don't see that revision."[^w144-seeds] He calls it "silly to have two totally independend security mechanisms": netsync's Lua hooks and trust trees over content.[^w144-story]

Smith replies that in a fork "one side is clearly to be ignored", but which side keeps the domain name is a "toss-up". The rules are "a deterrent": if the most Mallory can do is "cause everyone a minor hassle", he has less reason to try.[^s146] A project can still give one person all the power, since "there's nothing that says the project founder ever has to give anyone else admin-level access", which shows the "single point of failure".[^s146] Smith plans netsync permissions, but "We just don't want to have to rely on them to give us any security properties".[^s146] His cases include servers from organizations that don't trust each other, a hosting company that shouldn't be able "to screw around with my project's history", and a stranger's server you pull from "without giving him the ability to stick stuff into random other branches of yours".[^s146] In a footnote he says "_real_ power generally lies in the social structure of the group", but computers still need "a solid set of rules".[^s146-note]

Oudshoorn's last reply separates "trust statements over particular revisions that are in my database" from "configuration of what I want to end up in my database".[^w148] An organization might distrust "any revision that is a descendand of a revision coming from B unless examined by me A". That policy is "particular to me A", and he wouldn't want it to "leak to the outside world".[^w148] He notes that a host can still "Delete all the trust revisions, insert new trust revisions change the seed etc.".[^w148] He proposes instead an external file of trust rules per branch pattern, with "No automatic updating, no merging no mysterious change in policy after sync'ing with a database".[^w148-pps]

## The 2007 message

William Uther, replying in "Policy branches?" on 17 April 2007, describes what Monotone did then. Servers choose which keys may send them revisions, and "Each user decides which certs should be trusted".[^u-now] The problem he wants solved is "a mechanism whereby everyone in a group can share trust information", such as "trusted by someone trusted by njs for net.venge.monotone".[^u-now]

- **No central view:** he calls a centralised view "a mistake". In his design "the only 'default trusted person' or 'trust seed' for each server is the admin of that server", and the goal is "to give that admin a way to delegate trust", which can be "further delegated".[^u-root]
- **Files of statements:** a policy branch holds files such as "njs trusts these keys for monotone". A server's config says "trust njs's view on who can commit to monotone", and njs's file could say "trust anyone trusted by Will, except Dastardly Dan".[^u-model] To verify, "you search back in the policy branch until you find a rev signed by njs". "Delegations add links in the graph", and "except" clauses "prune links for specific people".[^u-verify]
- **Revocation:** to revoke, "simply remove it from your list of trusted keys, or add and except clause for it". After that, "You will not trust any revs by that person any more", but he assumes "you will still trust descendants of untrusted revs, if they are signed by someone you DO trust". This "decouples the time on the policy branch from the time on the source branch".[^u-revoke]
- **Open-ended delegation:** a delegation lasts "for all time, until you revoke it (and that revocation reaches the machine doing the checking)". He rejects pinning it to "a particular revision of someone else's trust file", because "John is going to keep the list of people working on his branch up to date" without having to "rubber-stamp" each change.[^u-delegate]
- **On Smith's design:** "The concept of the policy branch controlling who can change the policy branch itself scares me." He adds: "I don't really care how the merging happens, as long as it is signed by someone I trust when done".[^u-compare] He prefers Paul Crowley's idea, which has "one branch for each person stating a policy", rooted in the `.monotonerc` file: "Paul's idea is a good place to start".[^u-compare]

## Whether it shipped

None of these messages says that the design shipped. Uther's description of Monotone in April 2007 lists only server key permissions and each user's choice of certs, and still discusses "what a policy branch might be there for".[^u-now] Our reading: seven months after the RFC, the policy branch was still a proposal. The manual we read describes trust as local hooks, not versioned data.[^manual]

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Delegation and policies as data:** a policy branch whose rules decide its own heads. Also Uther's delegation through named people's trust files, with exceptions, and delegation that follows a trust file as it changes.
- **Revoking trust:** mutual revocation as an antagonistic fork that users settle by choosing a seed. A revocation against a concurrent use, left unsolved. Under Uther's assumption, descendants of revoked people's revisions stay trusted if a trusted person signs them.
- **Building on others' changes:** Uther trusts descendants signed by trusted keys. Oudshoorn's organization distrusts descendants until it examines them.
- **Defaults:** the server's trust seed, or its admin, as the root.
- **Assumptions:** a trust seed chosen by each user, the revision graph's ancestry as the only order, and a stall that anyone who ever had policy access can cause.
- **Agreeing under different policies:** proceed where every candidate policy agrees. Storage kept apart from visibility.

[^s-intro]: Nathaniel Smith, 10 September 2006, msg00140, the opening paragraphs.

[^s-problem]: Nathaniel Smith, 10 September 2006, msg00140, "The problem".

[^s-another]: Nathaniel Smith, 10 September 2006, msg00140, "Another try".

[^s-multiple]: Nathaniel Smith, 10 September 2006, msg00140, "Multiple candidates".

[^s-remaining]: Nathaniel Smith, 10 September 2006, msg00140, "Remaining problems".

[^w142]: Wim Oudshoorn, 10 September 2006, msg00142, the reply to "Another try", <https://lists.gnu.org/archive/html/monotone-devel/2006-09/msg00142.html>.

[^w142-general]: Wim Oudshoorn, 10 September 2006, msg00142, "GENERAL REMARK", <https://lists.gnu.org/archive/html/monotone-devel/2006-09/msg00142.html>.

[^t143]: Timothy Brownawell, 10 September 2006, msg00143, <https://lists.gnu.org/archive/html/monotone-devel/2006-09/msg00143.html>.

[^w144-story]: Wim Oudshoorn, 10 September 2006, msg00144, the reply on independent security mechanisms and the numbered steps 1 to 5, <https://lists.gnu.org/archive/html/monotone-devel/2006-09/msg00144.html>.

[^w144-seeds]: Wim Oudshoorn, 10 September 2006, msg00144, the paragraph on users choosing different trust seeds, <https://lists.gnu.org/archive/html/monotone-devel/2006-09/msg00144.html>.

[^s146]: Nathaniel Smith, 10 September 2006, msg00146, <https://lists.gnu.org/archive/html/monotone-devel/2006-09/msg00146.html>.

[^s146-note]: Nathaniel Smith, 10 September 2006, msg00146, footnote [1], <https://lists.gnu.org/archive/html/monotone-devel/2006-09/msg00146.html>.

[^w148]: Wim Oudshoorn, 10 September 2006, msg00148, <https://lists.gnu.org/archive/html/monotone-devel/2006-09/msg00148.html>.

[^w148-pps]: Wim Oudshoorn, 10 September 2006, msg00148, "P.P.S.", <https://lists.gnu.org/archive/html/monotone-devel/2006-09/msg00148.html>.

[^u-now]: William Uther, "Re: Policy branches?", 17 April 2007, msg00151, "Currently:" and the problem after it, <https://lists.gnu.org/archive/html/monotone-devel/2007-04/msg00151.html>.

[^u-root]: William Uther, 17 April 2007, msg00151, the paragraph on a centralised view, <https://lists.gnu.org/archive/html/monotone-devel/2007-04/msg00151.html>.

[^u-model]: William Uther, 17 April 2007, msg00151, the paragraph on a branch of files describing who trusts what, <https://lists.gnu.org/archive/html/monotone-devel/2007-04/msg00151.html>.

[^u-verify]: William Uther, 17 April 2007, msg00151, "So, how do you verify trust?", <https://lists.gnu.org/archive/html/monotone-devel/2007-04/msg00151.html>.

[^u-revoke]: William Uther, 17 April 2007, msg00151, the paragraph on revoking a key, <https://lists.gnu.org/archive/html/monotone-devel/2007-04/msg00151.html>.

[^u-delegate]: William Uther, 17 April 2007, msg00151, the paragraph on delegating trust for all time, <https://lists.gnu.org/archive/html/monotone-devel/2007-04/msg00151.html>.

[^u-compare]: William Uther, 17 April 2007, msg00151, "Comparison with other people's ideas:", <https://lists.gnu.org/archive/html/monotone-devel/2007-04/msg00151.html>.

[^manual]: [Monotone manual](publication-monotone-manual.md), "Storing is separate from trusting".
