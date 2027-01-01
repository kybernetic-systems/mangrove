---
description: Ideas and open problems get pages of their own, joined by named connections, to help synthesis
date: 2027-01-01
deciders:
  - Aadit Shah
aliases:
  - Graph of knowledge
  - Concept pages
  - Problem pages
  - Connections
---

# Organize knowledge as a graph of concepts and problems

The wiki gives each idea and each open problem a page of its own, of the new types `concept` and `problem`, and joins them with a `## Connections` section of named relations, such as "builds on" and "addresses", so that ideas from different sources and fields can be found and combined.

## Context

[#80](https://github.com/kybernetic-systems/mangrove/issues/80) adds a skill for research. Aadit asked on 2026-12-28 that the research organize the wiki as a graph of knowledge that makes it easy to synthesize new ideas. His model is his library [syntactics](https://github.com/aaditmshah/syntactics), which he built by combining the ideas of two papers: Kiselyov and others' [LogicT](https://okmij.org/ftp/papers/LogicT.pdf), and Koen Claessen's "Parallel Parsing Processes". [#81](https://github.com/kybernetic-systems/mangrove/issues/81) adds a skill for synthesizing ideas from the graph.

Until now, the wiki kept what a source says on the source's page, and tied ideas together in explanations and references for Mangrove. An idea that appears in several sources had no page of its own, and neither had an open problem, so the wiki couldn't show that a technique in one field answers a problem in another.

The design isn't new, and it borrows from work that came before:

- **Karpathy's [LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)** (2026) describes a wiki an LLM keeps, with summary, entity and concept pages, a schema file such as `CLAUDE.md`, an index, and operations to ingest, query and lint, much as this wiki already works. It reports that navigating by the index works "at moderate scale (~100 sources, ~hundreds of pages)". It has concept pages, but not named relations between them.
- **One idea per page** is the atomic note of the Zettelkasten tradition.
- **Finding a mechanism in one field for a purpose in another** is what Hope and others' [analogy mining](https://arxiv.org/abs/1706.05585) (KDD 2017) does, by representing a product's purpose and mechanism separately. Problem pages hold purposes, and concept pages hold mechanisms. Its sequel for research papers, [SOLVENT](https://doi.org/10.1145/3274300) (CSCW 2018), argues that a paper's mechanism relates most directly to low-level subproblems, and its authors' inspection of matches suggests that setting a paper's background apart from its purpose lets analogies be found between fields. So a concept connects to the smallest part of a problem it solves, and a problem is stated in its own terms, not one field's.
- **Stating a problem in generic terms** to borrow another field's solution is how [TRIZ](https://www.wipo.int/export/sites/www/tisc/en/docs/tisc-toolkit-triz-description.pdf) works: it describes a specific problem as a contradiction between 39 features, and looks up 40 principles drawn from patents.
- **The closest ancestor** is Buckingham Shum, Domingue and Motta's [ScholOnto](https://kmi.open.ac.uk/publications/pdf/kmi-00-9.pdf) (2000), which joins typed concepts, including ideas and problems, with relations such as "addresses", "supports" and "refutes", to answer questions like "Has anyone proposed a similar solution to Problem P but from a different theoretical perspective?" It warns that "Structured discourse only pays off when the benefits outweigh the effort."
- **Linking literatures that don't cite each other** is the aim of [literature-based discovery](https://en.wikipedia.org/wiki/Literature-based_discovery), which began with Swanson's proposal of fish oil for Raynaud's syndrome. It tests a system by whether it rediscovers known findings, and by time-slicing: given only the work published before a date, does it propose what was published after?[^preiss]
- **Graphs of problems and answers** go back to Kunz and Rittel's [issue-based information systems](https://en.wikipedia.org/wiki/Issue-based_information_system) of the 1960s, whose issues are answered by positions, and arguments support or object to them.

That this helps synthesis is a bet, not something shown, and the nearest evidence is mixed at best, though it comes from graphs built differently: they were extracted by machine from many papers, not written and reviewed with the reasons for each connection. [SciMON](https://arxiv.org/abs/2305.14259) (ACL 2024) generated research ideas from a graph of methods used for tasks, extracted from abstracts and split by time. In its first human evaluation, of 50 ideas by six raters, ideas drawn from neighbours in the graph were rated helpful no more often than the baseline's, 33% against 33% with GPT-3.5 and 66% against 73% with GPT-4, and gained the least novelty of its sources of inspiration, while neighbours found by meaning gained the most. Its second evaluation found GPT-4's ideas with the graph more technically detailed in 48% of pairs, and in its biomedical study they were rated helpful 50% of the time against 35%. [SciMuse](https://doi.org/10.1073/pnas.2611349123) (Gu and Krenn, PNAS 2026) built a graph of concepts from 58 million papers and had 110 research group leaders rate 4,451 ideas: pairs of concepts chosen with the graph didn't make ideas more interesting than a baseline given only paper titles, with mean ratings of 2.35 and 2.45 for pairs chosen by predicted citations and at random, against 2.41, and ideas from more connected concepts were rated slightly less interesting. The syntactics story shows that combining two ideas can pay off. It doesn't show that pages like these would have brought that pair to light.

## Options

1. **A page per source only,** as before.
   - Pros: nothing to change.
   - Cons: an idea is spread across the pages of every source it appears in, and combining two ideas means reading both sources' pages in full. Open problems have no place to collect what's been tried.
2. **Tags, or typed links in front matter.**
   - Pros: cheap to add, and easy to search. Typed links, as in a semantic wiki, say how pages relate, and a tool can query them.
   - Cons: a plain tag says only that two pages share a topic. Typed links in front matter carry no reason and no citation for each link, and the front matter's fields are fixed across pages. A semantic wiki's engine can carry them, but this wiki is Markdown in git, read on GitHub and by agents, with no wiki engine.
3. **A graph database as the source of truth.**
   - Pros: rich queries over the graph.
   - Cons: a second store beside the wiki, out of the reviewed pull requests that every wiki change goes through. A graph generated from the wiki's Markdown has the same queries without this cost, and fits with option 5, so it isn't a rival to it: #81 may build one.
4. **An existing model for scholarly knowledge:** the [Open Research Knowledge Graph](https://arxiv.org/abs/1901.10816), where a research contribution relates the research problem it addresses to its method and results; [discourse graphs](https://arxiv.org/abs/2407.20666) of questions, claims, evidence and sources, whose evidence supports or opposes claims; the [Citation Typing Ontology](https://sparontologies.github.io/cito/current/cito.html), whose relations between works include "extends", "uses method in" and "disputes"; [SKOS](https://www.w3.org/TR/skos-reference/), whose concepts are broader, narrower or related; or [SciERC](https://aclanthology.org/D18-1360/), a scheme for scientific knowledge graphs whose entities include tasks and methods, joined by seven relations such as "used for", "part of" and "hyponym of".
   - Pros: tested vocabularies, and a graph that others' tools could read.
   - Cons: each models something nearby but not the same. The knowledge graph and the ontology relate papers and their contributions, not ideas that recur across papers. Discourse graphs are built from claims and evidence, a finer grain than an idea. SKOS organizes a vocabulary, with no relation for a concept that answers a problem. SciERC's entities are spans of text that a model extracts from abstracts, and its graph merges them across 110,000 abstracts: a way to propose connections, rather than pages to read. Their formats are built for tools, not for pages people read and review.
5. **Concept and problem pages, joined by named connections.**
   - Pros: one idea per page, so a synthesis can bring two together. Problems are pages, so synthesis can look for a concept that answers one. The relations say how pages relate, in plain Markdown that's reviewed like any page. Each connection carries its reason and its citation, or says it's our reading, and the lint checks them. Its relations borrow from option 4 and ScholOnto, so a later export can map to them, with care: a research problem as a node, as in the Open Research Knowledge Graph; SKOS's "A broader B", which says B is broader, roughly as "A Is a special case of B", though SKOS makes "broader" imply its transitive closure, so an export would chain what the wiki doesn't; and SciERC's "used for" and "part of" roughly as "Addresses" and "Is part of", though SciERC defines them more widely.
   - Cons:
     - More pages to write and keep current. Splitting existing pages into concepts and problems takes time, so it happens as research touches each topic. The [Open Problem Garden](http://www.openproblemgarden.org/), a wiki with a page per open problem, is now a read-only archive whose status labels "may have changed".
     - Deciding how large "one idea" is takes judgement.
     - People tend to avoid typed links: in early hypertext systems, users "tended not to assign types to links, lest they choose the wrong type", and "many hypertext system designers abandoned typed links completely".[^link-types] Agents may instead force the nearest relation onto a link that plays several roles. Even trained annotators agree only in part on typed relations: SciERC's domain experts reached a kappa of 67.8% on its relations.[^scierc-agreement] If two writers would choose different relations for the same pair, a synthesis that searches by relation misses links.

## Decision

Option 5. It puts ideas and problems where synthesis can find them, says how they relate rather than only that they do, and keeps everything in the reviewed wiki, while borrowing what fits from the models of option 4.

## Consequences

- `wiki/CLAUDE.md` gains the types `concept` and `problem`, both descriptions, and the list of relations a Connections section may use, with the page types each goes from and to. The list starts small, and grows when a real need arises.
- The lint checks that each connection uses a listed relation between the right types of page, links to a page that exists, and cites a source or says it's our reading. Its inverse isn't required, because `vpr wiki backlinks` lists each connection to a page with its relation.
- Concepts and problems are grouped in topic indexes, which split past 30 entries, as every index does. Past a few hundred pages, navigating by index may need help, such as the generated graph of option 3.
- Explanations and references stay as they are, and link to the concepts and problems they draw on.
- Existing pages are split into concepts and problems as research touches them, not all at once.
- The bet needs a test that can fail, as literature-based discovery tests its systems by time-slicing. A test should:
  - compare syntheses over the graph with syntheses over publication pages alone, over pages found by meaning, as SciMON's results suggest, and over pairs ranked by link prediction on a graph of co-occurring concepts, which [Science4Cast](https://doi.org/10.1038/s42256-023-00735-0) (Krenn and others, Nature Machine Intelligence 2023) found hard to beat with simple network features;
  - use several pairs of ideas combined after the model's training data ends, since a model may already know an older pair, such as syntactics', whose README has been public since 2023;
  - build the graph only from sources published before the pairs were combined, with searches limited to the same date, since following later work, as the research skill does, would find the paper that combined them;
  - compare pairs of similarly connected pages, since SciMuse found ideas from more connected concepts rated less interesting;
  - measure whether two writers, working apart, choose the same relations for the same pairs;
  - be judged by someone who doesn't know which synthesis came from which pages;
  - say beforehand what result counts as failure.

  If the graph does no better, a new record should replace this one.

- SciERC-style extraction could propose connections for people to check, or build the generated graph of option 3.

[^scierc-agreement]: Yi Luan, Luheng He, Mari Ostendorf and Hannaneh Hajishirzi, [Multi-Task Identification of Entities, Relations, and Coreference for Scientific Knowledge Graph Construction](https://aclanthology.org/D18-1360/), EMNLP 2018, section 2, "Human Agreements".

[^link-types]: [Link Types: a second look](https://eastgate.com/HypertextNow/archives/Trigg.html), Eastgate Systems, 2005, on Randall Trigg's link types for scientific literature, read on 2027-01-01.

[^preiss]: Preiss, Stevenson and Gaizauskas, ["Exploring relation types for literature-based discovery"](https://doi.org/10.1093/jamia/ocv002), JAMIA 22(5), 2015, read on 2027-01-01.
