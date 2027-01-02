---
description: Cachin and others' quorum systems in which each process chooses whom it trusts
aliases:
  - Asymmetric Byzantine quorum systems
  - Asymmetric quorums
  - Subjective trust
  - Wise and naïve processes
  - Guild
url: https://arxiv.org/abs/1906.09314
authors:
  - Orestis Alpos
  - Christian Cachin
  - Björn Tackmann
  - Luca Zanolini
year: 2024
---

# Asymmetric Distributed Trust

"Asymmetric Distributed Trust", by Orestis Alpos, Christian Cachin, Björn Tackmann and Luca Zanolini, takes Byzantine quorum systems, where one global assumption says which processes may fail, and lets each process choose its own assumption. It shows that the classic protocols for a shared register, consistent and reliable broadcast, and randomized binary consensus still work. The catch is that their guarantees hold only for the correct processes whose assumption turned out right, which it calls wise, and that liveness needs a guild: a group of wise processes that trust enough of each other.[^abstract][^p2-wise] It appeared on arXiv as 1906.09314v2 [cs.DC] on 2 May 2024. It combines earlier papers from OPODIS 2019, DISC 2021 and ESORICS-CBT 2021.[^p1-meta]

We read the arXiv version 2 copy, converted to text, on 2027-01-02.

## Each process chooses whom it trusts

In the classic setting, a fail-prone system lists the sets of processes that "may at most fail together in some execution". A quorum system for it needs every two quorums to share a correct process.[^p6-sym] In the asymmetric setting, "every process is free to make its own trust assumption and to express this with a fail-prone system". Each process then has quorums of its own.[^p8-asym]

- **Consistency across processes:** a quorum of one process and a quorum of another must share at least one process "for which either process assumes that it is not faulty".[^p8-def4]
- **Availability:** for each set that a process thinks may fail together, that process has a quorum that avoids it.[^p9-avail]
- **When such a system exists:** a condition called B³ generalizes the classic rule that no three fail-prone sets cover everyone. An asymmetric quorum system exists exactly when every process's trust choices, taken together, satisfy it.[^p9-b3]

Trust here is about failure: whom a process expects to stay correct. It isn't about what anyone may change. The paper's examples write assumptions such as one process in four may fail, and it adds that a process usually trusts itself, though this isn't necessary.[^p8-asym][^p10-ex1] The paper motivates the model with Ripple and Stellar. In Ripple, each validator lists the validators it trusts. In Stellar, "each node chooses its own quorum slices" and "the system-wide quorums result from these decisions by individual nodes".[^p2-ripple]

## Who is guaranteed to agree

Nobody knows which processes actually failed: "this information is only available to an observer outside the system".[^p10-wise] Given the failed set, each correct process is one of two kinds.[^p10-wise]

- **Wise:** the failed set is covered by its own assumption.
- **Naïve:** it trusted some process that failed. The paper says naïve processes may have the "wrong friends".[^p10-wise]

A guild "is a set of wise processes that contains at least one quorum for each member". The paper likens it to "a group of influential and well-connected wise processes, like in the real world".[^p10-guild] Two guilds always intersect, and the union of two guilds is again a guild, so an execution with any guild has one largest guild.[^p11-guilds] A wise process can still fall outside it, when every one of its quorums includes a naïve process.[^p11-p12-ex2]

The tolerated system is the collection of sets whose failure still leaves a guild. It "is a global notion emerging from the subjective trust choices of the participating processes", and anyone who knows every process's choices can compute it.[^p13-tol]

## What the protocols guarantee

- **Register:** readers and writers are assumed wise.[^p14-reg] With signatures, a read returns only a value the writer signed, even for naïve processes. Returning the latest value needs both reader and writer to be wise. In the paper's example, a wise reader returns a stale value after a naïve process writes.[^p15-reg]
- **Consistent broadcast:** one message per instance.[^p18-bc] Two wise processes that deliver deliver the same message. In the paper's example, a naïve process delivers a different message from a wise one.[^p18-def9][^p20-ex4]
- **Reliable broadcast:** agreement on termination holds "only for the wise processes, and moreover only for executions with a guild".[^p20-rbc] "There may exist wise processes outside the maximal guild that do not terminate."[^p23-remarks]
- **Consensus:** processes decide one bit. "No two wise processes ac-decide differently", and termination holds only for members of the largest guild.[^p24-def11]

In short, agreement is promised only among wise processes, and progress only within the largest guild. Naïve processes, though correct, may disagree with everyone else.[^p2-wise]

## What it assumes

- **A fixed set of processes with fixed trust choices.** Faulty processes "fail right at the start of an execution", and no choice changes during an execution.[^p5-model]
- **Asynchrony without clocks:** messages "may be delayed arbitrarily and the processes have no synchronized clocks".[^p5-model] Links are reliable, authenticated and FIFO between correct processes.[^p6-links]
- **Idealized signatures** for the first register protocol.[^p6-sig]
- **Trust choices that are consistent across all processes,** in the B³ sense. This condition spans all processes, not one process's own choice.[^p9-b3]
- **For the coin that consensus uses,** a trusted dealer who hands out shares in advance, and knowledge of everyone's trust choices: the paper notes every process can compute the guilds because the asymmetric fail-prone system "is globally known".[^p25-coin]

## Its setting and Mangrove's

The paper's processes try to agree on one register value, one broadcast message or one bit. It doesn't cover an ordered sequence. It says reliable broadcast imposes no total order, "as this is equivalent to consensus", and it leaves total-order broadcast with asymmetric quorums open.[^p18-bc][^p32-concl] A process's trust decides whose replies it waits for before it acts. It doesn't decide which messages it accepts as valid. When processes end up disagreeing, that counts as a failure of the naïve ones.

Our reading: in Mangrove, each copy's policy decides which changes it accepts, and copies that end up with different sets of changes are meant to. So the paper's guarantee, agreement among wise processes, answers a different question. Its nearest match is the agreement that copies might want on something shared despite their different policies. The paper names a model without that global intersection: Losa and others' personal Byzantine quorum systems drop the requirement that quorums intersect globally, which "may lead to several separate consensus clusters such that each one satisfies agreement and liveness on its own".[^p4-pbqs]

## What it doesn't cover

We found nothing in it on any of these:

- scopes of trust by what is changed;
- delegation;
- endorsements of a change's content;
- changes that depend on other changes;
- revocation or back-dating;
- data derived from a message that is later refused;
- approvals that survive a rebase.

The only ordering it uses is FIFO delivery on each link.[^p6-links]

## Where we use it

- [Convergence under different trust policies](problem-convergence-under-different-trust-policies.md): what processes with different trust choices can still agree on, and under what condition. That is agreement among wise processes, and only when quorums intersect across processes.
- [Local trust policy](concept-local-trust-policy.md): another system where each participant roots trust in its own choice.
- Questions 1, 6 and 7 of [#70](https://github.com/kybernetic-systems/mangrove/issues/70): how trust is expressed, Ripple's default validator list, and the assumptions.

[^abstract]: Abstract, p. 1.

[^p1-meta]: Title page and its footnote 1, p. 1.

[^p2-wise]: Section 1, "Introduction", p. 2.

[^p2-ripple]: Section 1, "Introduction", "Motivation", p. 2.

[^p4-pbqs]: Section 2, "Related work", "Models of asymmetric trust", p. 4.

[^p5-model]: Section 3, "System model", "Processes" and "Executions and faults", p. 5.

[^p6-links]: Section 3, "System model", "Links", p. 6.

[^p6-sig]: Section 3, "System model", "Idealized digital signatures", p. 6.

[^p6-sym]: Section 4.1, "Review of symmetric trust", and Definition 1, p. 6.

[^p8-asym]: Section 4.2, "Asymmetric trust", p. 8.

[^p8-def4]: Section 4.2, Definition 4, "Consistency", p. 8.

[^p9-avail]: Section 4.2, Definition 4, "Availability", p. 9.

[^p9-b3]: Section 4.2, Definition 5 and Theorem 4, p. 9.

[^p10-ex1]: Section 4.2, Example 1, p. 10.

[^p10-wise]: Section 4.2, "Naïve and wise processes", p. 10.

[^p10-guild]: Section 4.2, "Guilds", p. 10.

[^p11-guilds]: Section 4.2, Lemma 5 and the text around it, p. 11.

[^p11-p12-ex2]: Section 4.2, the sentence before Example 2, p. 11, and Example 2, p. 12.

[^p13-tol]: Section 4.2, Definition 7 and the paragraphs after it, p. 13.

[^p14-reg]: Section 5.1, "Definitions", "Semantics", p. 14.

[^p15-reg]: Section 5.2, proof of Theorem 11 and Example 3, p. 15.

[^p18-bc]: Section 6, "Broadcast", its opening paragraphs, p. 18.

[^p18-def9]: Section 6, Definition 9, p. 18.

[^p20-ex4]: Section 6, Example 4, p. 20.

[^p20-rbc]: Section 6, "Byzantine reliable broadcast", p. 20.

[^p23-remarks]: Section 6, "Remarks", p. 23.

[^p24-def11]: Section 7.1, "Definition", Definition 11, pp. 23–24.

[^p25-coin]: Section 7.2, "Asymmetric common coin", "The scheme", p. 25.

[^p32-concl]: Section 8, "Conclusion", p. 32.
