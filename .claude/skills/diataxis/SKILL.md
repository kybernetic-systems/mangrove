---
name: diataxis
description: Choose the kind of a documentation page with the Diátaxis compass, write it as a tutorial, how-to guide, reference or explanation, test what it tells the reader to do, and improve existing documentation one step at a time. Use it whenever you write, review or improve documentation, in the wiki or elsewhere, such as the README.
argument-hint: "[the page or documentation to write, review or improve]"
---

Work on documentation: $ARGUMENTS

Documentation comes in four kinds, and each page is one kind. The definitions and the compass are in [`wiki/CLAUDE.md`](../../../wiki/CLAUDE.md#documentation-types).

## 1. Choose the kind

Ask what the reader is doing when they open the page:

- **Learning, under guidance:** a tutorial. Its purpose is the learner's skill, and the result of the lesson matters less than what they learn on the way.
- **Working towards a goal:** a how-to guide. Choose this even when the reader is new, as long as they came for the result. Getting a new person to their first merged pull request is a goal, so it's a how-to guide.
- **Looking something up while working:** reference.
- **Stepping back to understand why:** an explanation.

When the content serves two of these, write two pages and link them.

## 2. Write it

### A tutorial

- Open by saying what the learner will make: "In this tutorial, we will…".
- Make every choice for the learner: one tool, one name, one path.
- Start from what a new machine has, and install everything the lesson uses before the step that uses it.
- Give each step a visible result, and show what the learner should see: "The output should look something like…".
- Point out what to notice, in passing: "Notice that…".
- Keep explanation to a sentence at most, and link to the explanation page for the rest.
- Make it work for every learner, every time. Where a step is known to go wrong, say what the learner will see.

### A how-to guide

- Title it with the goal, in the imperative mood, such as "Sign your commits".
- Write for a competent reader with a job to do: state what they need before they start, then give the steps in the order they'd do them.
- Give the steps the goal needs and leave the rest to other pages: link to reference for full option lists, and to explanation for the reasons.
- Where readers' situations differ, branch: "If you want x, do y."
- Rely on other how-to guides by name and step number when a step is theirs.

### Reference

- Describe the thing, and only describe it: neutral, exact and complete.
- Mirror the structure of the thing described, and use the same pattern for every entry.
- Give an example of use where it makes an entry clearer, and warnings where a reader could get hurt.
- Link to how-to guides for tasks, and to explanation for reasons.

### An explanation

- Give it a title that takes an implicit "About", around a "why" question.
- Give the context: the decisions, history and constraints behind how things are.
- Weigh the alternatives, and say which is better and why.
- Make connections to other topics, and cite the decisions it describes.
- Keep it to its question, and link to how-to guides for the steps.

## 3. Test it

- Run every command a tutorial or how-to guide gives, as far as the machine allows, and compare what you see with what the page says.
- Read a tutorial or a setup guide as someone on a new machine: every tool, login and setting it uses is installed or set up before it's used.
- Check claims about outside tools against the tools themselves. Their docs can be wrong: say on the page where a claim comes from.
- Say what you couldn't test, such as steps that need a new account.

## 4. Improve existing documentation

Improve documentation one small step at a time:

1. Choose one piece: a page, a section or a paragraph.
2. Ask what reader need it serves, and which kind that makes it.
3. Decide on the one change that would improve it most, such as moving an explanation out of a how-to guide into the explanation page it belongs in.
4. Make that change, and commit it.
5. Choose the next piece.

Let the structure grow from these changes: add a page when there's content for it.
