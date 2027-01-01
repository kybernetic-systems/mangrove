---
description: Research, including unpublished ideas, is kept in the public wiki, not in a private place
date: 2027-01-01
deciders:
  - Aadit Shah
aliases:
  - Open research
  - Unpublished ideas
---

# Publish research in the public wiki

Research goes in the wiki, in this public repository, including ideas we haven't published in a paper yet.

## Context

[#80](https://github.com/kybernetic-systems/mangrove/issues/80) adds a skill for research, with the aim of publishing papers in computer science journals and conferences in the future, and [#81](https://github.com/kybernetic-systems/mangrove/issues/81) a skill for synthesizing new ideas. The repository is public, so whatever the wiki holds is published as soon as it's pushed, even before its pull request merges. Aadit agreed on 2026-12-28 that unpublished research ideas may be in the public wiki.

## Options

1. **The public wiki.**
   - Pros:
     - One place for all project knowledge, reviewed like everything else, where agents and people find it through the same indexes.
     - A published idea is prior art against others' patents on it. In the United States, a page on the internet counts from the date it was posted, if that date can be shown, and a Wayback Machine timestamp shows it. It counts if people skilled in the field, searching with reasonable diligence, could find it, whether or not an examiner did.[^mpep-2128] The two dates can differ: the European Patent Office counts a web page as soon as it's available to anyone without a duty of confidence,[^epo-web] so a pushed branch may count against our own patents from the push, while GitHub's code search covers only a repository's default branch,[^github-code-search] so a branch may be easier to find only once it merges or is archived. Prior art an examiner misses can still be raised later.
   - Cons:
     - Others can read and use ideas before we publish them.
     - Publishing an idea can count against patenting it. A page that describes it in enough detail for a skilled person to carry it out anticipates it,[^enabling] and in the United States even a page without that detail is prior art for all it teaches when judging whether an invention was obvious, including a suggestion to combine two ideas, which is what the connections of [the graph of concepts and problems](decision-organize-knowledge-as-a-graph.md) publish.[^obviousness] Under the European Patent Convention, an inventor's own earlier disclosure is part of the state of the art, with only two exceptions, evident abuse and certain exhibitions.[^epo] The United States excepts an inventor's own disclosure made a year or less before filing,[^uspto] and treats a disclosure as the inventor's own without further evidence only when it names the inventor as an author,[^inventor-named] and Canada, Australia, South Korea and Brazil, among others, give twelve months.[^wipo]
     - Reviewers of a double-blind venue may find the idea, with our names, in the wiki. Venues differ. SIGPLAN's policy lets authors put their submissions on web pages, but asks that papers refer to the authors' previous work in the third person.[^sigplan] ICSE 2022 required a submission's title to differ from any public preprint.[^icse]
     - Git history is weak evidence of when an idea was first recorded. Whoever commits sets a commit's dates, and review here [rewrites a branch's commits](decision-fixup-commits.md) before they merge, so the commit that first pushed an idea is often replaced. GitHub keeps push events in its Events API for 30 days.[^github-events] A pull request's timeline is part of its repository, which its owners can delete, and which GitHub restores only within 90 days, and not always.[^github-delete] Lasting dates come from archives that a third party keeps, such as the Wayback Machine and [Software Heritage](https://www.softwareheritage.org/), which records when it visited a repository, and can be asked to visit. For scholarly priority, which journals judge, a DOI is the usual evidence: Zenodo archives a GitHub repository and issues a new DOI for each release.[^zenodo] Git records the agent as the author of the pages it writes, and the sessions behind its commits are private, so evidence of what a person conceived needs keeping apart.
2. **A private repository for research.**
   - Pros: ideas stay private until we choose to publish them, or to patent them.
   - Cons: knowledge splits across two wikis, with links between them that the public side can't follow, and the skills have to know which one to write to.
3. **Research kept out of the repository until it's published.**
   - Pros: nothing is published early.
   - Cons: the research has no reviewed, lasting home while it's in progress, which is when the project needs it.

## Decision

Option 1, for now. Keeping research where the rest of the project's knowledge lives, in one wiki, matters more than keeping ideas private until they're in a paper. Aadit weighed the costs above on 2027-01-01:

- **No patents are planned,** and the repository has no watchers, forks or stars, so the chance that someone builds on an idea before its paper is small. Obscurity doesn't stop a page counting as published, since a page counts once anyone could read it,[^epo-web] so the patent costs return if that plan changes.
- **The project already lives on GitHub,** for its issues, pull requests and board, and as the backup of its work. A hosted service sits uneasily with Mangrove, which is for data people keep themselves, so a way to do all this without GitHub would be welcome, and would call for a new record.

## Consequences

- The research and synthesis skills write to the wiki, as other work does, and their pages go through pull requests.
- Anyone can read the ideas before they're in a paper. An idea the wiki describes in enough detail can't later be patented in Europe or in other countries without a grace period, and elsewhere only within the grace period, which in the United States is easier to claim for a page that names its human inventor. An idea the wiki only sketches, or a connection that suggests combining two ideas, can still count against a patent on the combination. In turn, both stand against others' patents. An idea that may matter for patents can also go to a repository made for defensive publication, such as [Technical Disclosure Commons](https://www.tdcommons.org/faq.html), which is free and built to be indexed by search tools including Google Patents.
- Much of the wiki is [written by Claude](decision-claude-owns-the-docs.md). In the United States, copyright doesn't cover material generated by AI without enough human control, though a person's selection and arrangement of it can be covered.[^copyright-ai] Only people can be inventors, by conceiving the invention.[^inventorship] So a paper or patent built on the wiki's ideas needs to show what its human authors and inventors contributed, and venues may ask more: ACM asks a work to describe in detail how AI tools were used to conduct its research.[^acm-ai] Which version of the research skill wrote a page is in git history, since the skill is in the repository.
- When an idea may matter for priority, archive the page when it's first pushed, and cite the archived copy, rather than the pull request or commit dates alone.
- Before submitting a paper to a double-blind venue, read its policy on public versions, and follow it, such as by referring to the wiki in the third person or by choosing a different title.
- Papers we download to read are kept out of the repository, because committing them would redistribute them. Their publication pages keep what we took from them.

[^epo]: European Patent Office, [Guidelines for Examination, Part G, Chapter V, §1](https://www.epo.org/en/legal/guidelines-epc/2026/g_v_1.html), read on 2027-01-01.

[^uspto]: United States Patent and Trademark Office, [MPEP §2153.01(a)](https://www.uspto.gov/web/offices/pac/mpep/s2153.html), read on 2027-01-01.

[^sigplan]: SIGPLAN, [Conference Submission Review Policy](https://sigplan.org/Resources/Policies/Review), read on 2027-01-01.

[^enabling]: European Patent Office, [Guidelines for Examination, Part G, Chapter IV, §2](https://www.epo.org/en/legal/guidelines-epc/2026/g_iv_2.html), and United States Patent and Trademark Office, [MPEP §2121](https://www.uspto.gov/web/offices/pac/mpep/s2121.html), both read on 2027-01-01.

[^copyright-ai]: United States Copyright Office, [Copyright and Artificial Intelligence, Part 2: Copyrightability](https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf), January 2025, executive summary, read on 2027-01-01.

[^inventorship]: United States Patent and Trademark Office, [Revised Inventorship Guidance for AI-Assisted Inventions](https://www.federalregister.gov/documents/2025/11/28/2025-21457/revised-inventorship-guidance-for-ai-assisted-inventions), 90 FR 54636, 2025-11-28, read on 2027-01-01.

[^wipo]: World Intellectual Property Organization, [Certain Aspects of National/Regional Patent Laws: Grace Period](https://www.wipo.int/export/sites/www/scp/en/national_laws/grace_period.pdf), as of August 2024, read on 2027-01-01.

[^mpep-2128]: United States Patent and Trademark Office, [MPEP §2128](https://www.uspto.gov/web/offices/pac/mpep/s2128.html), parts I, II.B, II.E and III, read on 2027-01-01.

[^icse]: [ICSE 2022: Submitting to ICSE 2022, Q&A](https://conf.researchr.org/track/icse-2022/icse-2022-submitting-to-icse2022--q-a), read on 2027-01-01.

[^github-events]: GitHub, [Upcoming changes to data retention for Events API, Atom feed, /timeline and /dashboard-feed features](https://github.blog/changelog/2024-11-08-upcoming-changes-to-data-retention-for-events-api-atom-feed-timeline-and-dashboard-feed-features/), 2024-11-08, read on 2027-01-01.

[^obviousness]: USPTO, [MPEP §2121.01](https://www.uspto.gov/web/offices/pac/mpep/s2121.html), part II, "a non-enabling reference may qualify as prior art for the purpose of determining obviousness", and [MPEP §2143](https://www.uspto.gov/web/offices/pac/mpep/s2143.html), rationale G, a teaching, suggestion or motivation to combine, read on 2027-01-01.

[^inventor-named]: USPTO, [MPEP §2153.01(a)](https://www.uspto.gov/web/offices/pac/mpep/s2153.html), read on 2027-01-01.

[^github-delete]: GitHub Docs, [Deleting a repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/deleting-a-repository), read on 2027-01-01.

[^acm-ai]: ACM's Policy on Authorship, as quoted by SIGCSE TS 2027's [policies on AI](https://2027.sigcse-ts.acm.org/info/policies-ai), read on 2027-01-01.

[^epo-web]: European Patent Office, [Guidelines for Examination, G-IV 7.5.1](https://www.epo.org/en/legal/guidelines-epc/2026/g_iv_7_5_1.html), read on 2027-01-01.

[^github-code-search]: GitHub Docs, [About GitHub code search](https://docs.github.com/en/search-github/github-code-search/about-github-code-search), "Limitations", read on 2027-01-01.

[^zenodo]: GitHub Docs, [Referencing and citing content](https://docs.github.com/en/repositories/archiving-a-github-repository/referencing-and-citing-content), read on 2027-01-01.
