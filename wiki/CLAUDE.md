# Wiki conventions

This folder holds the project's wiki. It's for people and AI agents alike. It records what we decided and why, what we researched, and how things work. Plans live in GitHub issues.

Every change to the wiki goes through a reviewed pull request, like code. The lint tool in `wiki/tools/` checks most of these conventions, locally and in CI.

## Folders

- `wiki/pages/` holds every page, in one flat folder.
- `wiki/media/` holds images and other media, in one flat folder. Media files are named after their content, so several pages can use them.
- `wiki/tools/` holds the lint and backlinks tool.
- `wiki/LICENSE` is the license of the wiki's pages and the project's own media, CC BY-SA 4.0. The rest of the repository, including `wiki/tools/` and this file, is under the AGPL, as the decisions in [Licensing](pages/index-licensing.md) record.
- `wiki/sources/` holds copies of sources to read, such as papers someone downloaded for the agents, named after their authors and title, such as `chengzheng-sun-undo-any-operation-at-any-time-in-group-editors.pdf`. Git ignores it: the repository is public, and committing a paper would redistribute it. Before adding a paper, check that its license or the publisher's terms allow giving it to AI tools to read. A source's publication page keeps what we took from it, with page numbers, and its `url` says where to find it.

## Page names

- Each page is named `<type>-<name>.md`:
  - `<type>` is one of the page types listed below. It's a single lowercase word with no hyphens.
  - `<name>` is lowercase words and digits separated by hyphens, for example `example-some-topic.md`.
- The one exception is the root index, `wiki/pages/index.md`.
- File names are permanent. A page keeps its name for good, because other pages, including records, link to it by that name.

## Records and descriptions

Every page type is one of three kinds:

- **Record:** a source of truth captured at a point in time, such as a decision or an incident analysis. Records are **immutable**. A record is itself the source, so instead of citations it links to its context, such as the issue, the pull request or the research behind it.
- **Description:** explains or summarises something, such as a concept or how a system works. Descriptions are **mutable**: when they're out of date, edit them. Their claims need citations.
- **Source:** describes an external source we learned from, such as a paper or a book. Sources are mutable. The source itself usually isn't in the repository, so its page keeps what we took from it, with page or section numbers, so we can find it again. It says what we took in our own words, and quotes only the short passages a claim needs, so the page never stands in for the source.

## Page types

Each type has a kind and, optionally, the `##` sections every page of that type must have. The lint tool reads this table.

| Type          | Kind        | Purpose                                                                                                 | Sections                                         |
| ------------- | ----------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `index`       | description | Lists the child indexes or pages for one topic.                                                         |                                                  |
| `tutorial`    | description | "An experience that takes place under the guidance of a tutor." Learning-oriented.                      |                                                  |
| `howto`       | description | "Directions that guide the reader through a problem or towards a result." Goal-oriented.                |                                                  |
| `reference`   | description | "Technical descriptions of the machinery and how to operate it." Information-oriented.                  |                                                  |
| `explanation` | description | "A discursive treatment of a subject, that permits reflection." Understanding-oriented.                 |                                                  |
| `decision`    | record      | One choice made at a point in time, with its context, the options considered and their consequences.    | `Context`, `Options`, `Decision`, `Consequences` |
| `publication` | source      | A published work we learned from, such as a guide, a paper, a book or an article.                       |                                                  |
| `concept`     | description | One idea, technique, structure or result: where it comes from, what it assumes, and what it's good for. | `Connections`                                    |
| `problem`     | description | One open problem: why it matters, what's been tried and by whom, and what a solution would need.        | `Connections`                                    |

The purposes of the four documentation types are quoted from [Diátaxis](https://diataxis.fr/).

Add a type when a real need for it arises. A new type doesn't need a page in the same pull request. For example, the first incident analysis adds an `incident` type of the record kind.

### Documentation types

The wiki follows the [Diátaxis](https://diataxis.fr/) framework, which [Diátaxis](pages/explanation-diataxis.md) explains. Choose a page's type with two questions. Does the content inform action or cognition? Does it serve the reader's acquisition of a skill, while studying, or its application, while working?

|               | Acquisition (study) | Application (work) |
| ------------- | ------------------- | ------------------ |
| **Action**    | `tutorial`          | `howto`            |
| **Cognition** | `explanation`       | `reference`        |

Each page is one type. When a page starts to need another type, such as a how-to guide that stops to explain, split it and link the two pages.

### Decisions and explanations

- **A decision** records one choice, made at a point in time, with the options considered. Once merged, it stays as written: a changed mind is a new decision that supersedes it.
- **An explanation** describes how things are now and why, and cites the decisions behind them. When things change, edit it.

For example, "Why GitHub Issues over Jira" is a decision, and "How we track work" is an explanation that cites it.

When choices could change independently of each other, give each its own record, so a later change supersedes only the record it affects. For example, who reviews and who merges are two records, not one record on pull request roles.

A decision's lead paragraph states the decision in one sentence. Its sections:

- **Context:** the problem and what mattered, linking to the issue or discussion.
- **Options:** every option seriously considered, including the chosen one, each with its pros and cons.
- **Decision:** the option chosen, and why.
- **Consequences:** what follows, good and bad, including follow-up work.

A decision is merged once it's made; the discussion before that happens in the issue or the pull request. A merged decision is in force until `superseded_by` says otherwise.

### Concepts and problems

Concepts and problems make the wiki a graph of knowledge, so that ideas from different sources and fields can be found and combined, as [Organize knowledge as a graph of concepts and problems](pages/decision-organize-knowledge-as-a-graph.md) records.

- **A concept** is one idea, such as fair disjunction in LogicT, a pushout of patches, or invariant confluence. One idea per page, so a synthesis can bring two together. Because whether two ideas fit together depends on what each assumes, the page says the assumptions the idea needs and where it stops holding. It cites the sources it comes from, which have publication pages of their own.
- **A problem** is one open problem, ours or the field's, such as sending a peer only its part of a patch. It states what a solution must do in the problem's own terms rather than one field's, and collects what's been tried, so synthesis can look for a concept from one field that answers a problem in another. When a problem is solved, its page keeps its name and says so in its lead, and the concept that solves it connects to it with "Addresses".
- **When an idea gets a page:** when it could be used outside the source it comes from, even if only one source holds it so far. Ideas that sit in one source, with no links yet, are the ones synthesis most needs to find. What matters only within one source stays on its publication page. Name the page after the idea, not its source.
- **The same idea under other names:** people in different fields rarely choose the same name for an idea. Before writing a concept or a problem, search the wiki for what the idea does and assumes, in leads and descriptions, as well as for the names you know, and add other fields' names to `aliases`. Two ideas are the same when both the things they're about and the relations among those things match: write one page. When only the relations correspond, and the things differ, write two pages, joined by "Is analogous to".
- **Before a page calls anything new, or calls a problem open,** search for prior work or a solution, and say on the page where and when you searched, and the terms and names you searched for, so a later reader can judge how thorough it was.
- **Later work:** when later work corrects or refutes a source, its publication page says so in a `## Later work` section, with citations, and the concepts and problems that rely on it say so too, so a synthesis doesn't build on a claim that fell.
- **Sources not yet read:** a concept or problem page can list them in a `## Not yet read` section, each with why it might matter, so a later session can pick them up.
- **Explanations and references** say how ideas fit together for Mangrove, and link to the concepts and problems they draw on.

## Connections

A concept or a problem links to the pages it relates to in its `## Connections` section, one list item per link: a relation in bold, the linked page, and why, such as:

```markdown
- **Generalizes** [Backtracking](concept-backtracking.md): fair disjunction interleaves the branches that backtracking tries in turn.[^kiselyov-p2]
- **Is analogous to** [Three-way merge](concept-three-way-merge.md): Our reading: both combine two changes to a common ancestor.
```

- **The why is a claim,** so it cites, in a footnote, a source outside the project that states the connection, or an experiment that tests it: a publication page with a page or section, a web page, or a file in `experiments/`. A footnote that cites only pages or issues the project wrote, such as concepts, problems, explanations, decisions or issues, passes an inference along as if it were a finding, since those hold our own analysis. The lint checks what a footnote links to, and doesn't count a link to the project's own repository, such as an issue, as a source, but it can't tell who wrote a web page, so that's for the writer and the reviewer to check. When the connection is our inference, the why starts with "Our reading:" instead, so synthesis never mistakes a guess for a finding. The Our reading column says which relations allow it.
- **The relation** is one of those in this table, which the lint tool reads. It joins only the pairs of page types its Joins column lists, from the page the connection is on to the linked page. Add a relation when a real need arises.
- **One relation per item.** When two relations hold between the same pages, write two items.
- **One page is enough.** A connection reads from the page it's on to the linked page. Its inverse, such as "Is a special case of" for "Generalizes", isn't repeated on the other page: `vpr wiki backlinks` lists each connection to a page with its relation. The symmetric relations, "Is an alternative to", "Conflicts with" and "Has been combined with", go on one of the two pages, not both.
- **Chains aren't assumed.** A part of one way of solving a problem isn't always part of the problem, and parts of different kinds don't chain, so write every connection you mean. A tool may suggest a chain, such as A is part of B and B is part of C, for a person to confirm, but may not treat it as stated. Following written "Is part of" connections never leads back to where it started, nor does following "Generalizes" connections forwards and "Is a special case of" connections backwards, taken together, since they order ideas from general to special. "Addresses" and "Was tried on" don't both join the same pair of pages: the page says which the latest source supports.
- **Connect at the right level.** A concept addresses the smallest problem that holds everything it solves or helps with, and that problem "Is part of" any larger one, so a match isn't missed because the two sit at different levels. A concept that solves all of a problem addresses that problem, not its parts. Among a problem and its special cases, it addresses the most general one it solves.
- **Each connection is one top-level list item,** with no list nested in it. A page with no connections yet says `_None yet._`.

| Relation               | Joins                                    | Our reading | Use it when                                                                                                                                                                               |
| ---------------------- | ---------------------------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Builds on              | `concept → concept`                      | Allowed     | This idea starts from the linked one.                                                                                                                                                     |
| Generalizes            | `concept → concept`, `problem → problem` | Allowed     | The linked idea or problem is a special case of this one.                                                                                                                                 |
| Is a special case of   | `concept → concept`, `problem → problem` | Allowed     | This idea or problem is a special case of the linked one.                                                                                                                                 |
| Is an alternative to   | `concept → concept`                      | Allowed     | Both ideas solve the same problem in different ways.                                                                                                                                      |
| Is analogous to        | `concept → concept`, `problem → problem` | Allowed     | The linked idea or problem corresponds to this one in how its parts relate, though the parts are different things. It goes on the page that borrows, and links to the page borrowed from. |
| Conflicts with         | `concept → concept`                      | Allowed     | The two ideas can't both hold, or can't be used together.                                                                                                                                 |
| Has been combined with | `concept → concept`                      | No          | Someone has combined the two ideas, as a cited source says.                                                                                                                               |
| Addresses              | `concept → problem`                      | Allowed     | This idea solves, or helps solve, the linked problem.                                                                                                                                     |
| Was tried on           | `concept → problem`                      | No          | Someone tried this idea on the linked problem, and it fell short, as a cited source says.                                                                                                 |
| Is part of             | `problem → problem`                      | Allowed     | This problem is part of the linked, larger problem.                                                                                                                                       |

## Page structure

Every page follows this order:

1. **Front matter**, described below.
2. **`# Title`**, the page's only level-one heading.
3. **Lead paragraph:** a short paragraph that answers the page's main question first. Readers, and agents deciding whether to read on, may read only this.
4. **Body:** the sections the page type requires, then any others.
5. **`## Still open`** (optional, on descriptions): the questions the page raises but doesn't answer yet, each with what would settle it. A record can't change once merged, and its issue closes when its pull request merges, so the open questions a decision leaves go in a new issue, or in the explanation that cites it.
6. **`## See also`** (optional): a short, curated list of related pages for readers, limited to pages the body doesn't already link to.
7. **Footnote definitions**, at the end of the file.

## Front matter

Front matter holds only what can't be derived. The type comes from the file name, the title from the heading, and the dates and authors of each change from git history.

```yaml
---
description: A one-line summary of the page
aliases:
  - Another name
---
```

- `description` (required): a short description of the page, in 100 characters or fewer. Index entries repeat it word for word.
- `aliases` (optional): other names and abbreviations people might search for.
- For record kinds only:
  - `date` (required): the day the record was written, as `YYYY-MM-DD`. Until it merges, change it to the day of any change to its text.
  - `deciders` (required): a list of the names of the people who made it.
  - `supersedes` (optional): the file name of the record this one replaces.
  - `superseded_by` (optional): the file name of the record that replaces this one.

  Git can't supply the date or the deciders: review rewrites a branch's commits, so their dates don't show when a record's text last changed, and a record is often committed by someone other than the people who decided.

- For source kinds only:
  - `url` (required): where to find the source, such as a DOI link.
  - `authors` (optional): a list of the authors' names.
  - `year` (optional): the year it was published.

These are the only fields, so the schema stays the same across pages.

## Links

- Pages link to each other by file name alone, for example `[Some topic](example-some-topic.md)`.
- Links to other files in the repository use relative paths, for example `[README](../../README.md)`. Relative paths work both on GitHub and in a local viewer.
- Links to headings, such as `example-some-topic.md#some-heading`, are fine.
- Images live in `wiki/media/` and always have alt text: `![Review flow](../media/review-flow.svg)`. Prefer text formats you can diff, such as Mermaid diagrams or SVG, to binary images.

## Media from outside the project

Media made outside the project, such as a diagram from another website, can go in `wiki/media/` when its license allows copying, as Creative Commons licenses do.

- Credit it in a caption under every image that shows it: the title, the author, a link to where it came from, and the license, with a link to the license.
- Copy it unchanged. When you have to change it, such as by cropping it, say so in the caption, and share the changed version under the license's terms.

For example:

```markdown
![The Diátaxis map](../media/diataxis-map.png)

_Diátaxis_, by Daniele Procida, from [Start here](https://diataxis.fr/start-here/), licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
```

## Citations

Every claim a description or source page makes about the project, its code, its history or the outside world is backed by a citation. Statements about the wiki itself, such as what an index covers, are their own provenance. Citations are footnotes:

```markdown
Some claim about the topic.[^1]

[^1]: [Some topic](example-some-topic.md)
```

A footnote can cite:

- another wiki page;
- a source page, with a page or section number, for example `[^2]: [Knuth 1984](example-knuth-literate-programming.md), p. 42.`;
- a file in the repository, with a relative link;
- an issue, a pull request or a commit, with its GitHub link;
- a web page, with its URL and the date you read it.

## Indexes and the hierarchy

The hierarchy comes from index pages.

- An index is a page of type `index`, named `index-<name>.md`. The root index is `index.md`.
- The root index lists only indexes, in its `## Indexes` section.
- Every other index lists child indexes in an `## Indexes` section, pages in a `## Pages` section, or both.
- Each entry is one list item, followed by the target page's description:

  ```markdown
  - [Some topic](example-some-topic.md) — A one-line summary of the page
  ```

- Every index other than the root is listed by at least one other index, so every index can be reached from `index.md`.
- Every page is listed by at least one index, except a superseded record, which the record that replaces it links to. A page can be listed by several indexes.
- When an index grows past 30 entries, split it into child indexes.
- Concepts and problems are listed in topic indexes, such as patch theory, access control or parsing, beside the explanations and sources of the topic.

An index groups pages by how they relate. Before listing pages together, ask how they're related, and group them when the relationship tells the reader something, such as an explanation and the decisions it cites. A page's type is already in its file name, so `ls wiki/pages/decision-*` lists every decision.

## Superseding a record

Once a record is merged into `main`, it stays as it was written. Until then, it can be changed in its pull request like any other file.

A new record replaces the old one in full. Its Decision section restates whatever of the old decision still holds, and its Context says what changed, so a reader needs only the new record to know what's in force.

To replace a merged record:

1. Write a new record of the same type, with `supersedes:` set to the old record's file name.
2. Add `superseded_by:` with the new record's file name to the old record's front matter. This is the one change a merged record ever receives.
3. In every index that lists the old record, replace its entry with the new record. The old record stays reachable through the new one.

## History

The wiki is in git, so every page's history is already recorded. When you need to know how something changed, ask git:

- `git log -p -- wiki/pages/<page>` shows every change to a page.
- `git log -S '<text>' -- wiki/` finds the commits that added or removed some text, such as a claim.
- `git blame wiki/pages/<page>` shows which commit last changed each line.
- A commit's pull request often explains why the change was made: `gh pr list --search <commit> --state merged`.

## Tools

The tool is part of the root package, so `vp install` at the repository root installs its dependencies. Then, from the repository root:

- `vpr wiki lint` checks these conventions. Errors fail CI. Warnings point at things worth a look. By default it compares against `origin/main` to check that merged records and page names stay as they were. Use `--base <ref>` to compare against another ref.
- `vpr wiki backlinks <page>.md` lists the pages that link to a page, with the section each link is in, and the relation of each connection.

## Skills

Claude works with the wiki through seven skills in `.claude/skills/`:

- `wiki-query` answers a question from the wiki, with provenance.
- `wiki-update` adds or changes pages, after the user has agreed that something should be recorded.
- `wiki-lint` runs the lint tool and reports the results.
- `wiki-review` looks for problems a tool can't find, such as contradictions, stale claims and missing pages, and proposes changes.
- `research` researches a question into the wiki: it reads sources in parallel, follows citations, writes publication, concept and problem pages, and has the result questioned. Its readers are `source-reader` agents, defined in `.claude/agents/`, which can only read files, and a hook keeps them to the wiki, the experiments and the session's scratchpad.
- `socratic-review` questions pages through adversarial reviewers who ask rather than correct. Its reviewers are `socratic-reviewer` agents, which have no tools to edit files.
- `diataxis` chooses the kind of a documentation page, writes and tests it, and improves existing documentation. It works outside the wiki too, such as on the README.
