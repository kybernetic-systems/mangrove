---
description: The wiki's pages and the project's own media are licensed under CC BY-SA 4.0
date: 2027-01-01
deciders:
  - Aadit Shah
aliases:
  - Creative Commons
  - CC BY-SA
---

# License the wiki under CC BY-SA 4.0

The wiki's pages, and the media in `wiki/media/` that the project made, are licensed under Creative Commons Attribution-ShareAlike 4.0 International, with Kybernetic Systems Private Limited as the copyright holder.

## Context

The repository had no license ([#86](https://github.com/kybernetic-systems/mangrove/issues/86)), and the code is now licensed under the AGPL, as [License the code under the AGPL, version 3 or later](decision-license-the-code-under-the-agpl.md) records. The wiki is prose, decisions and research, which [Publish research in the public wiki](decision-publish-research-in-the-wiki.md) makes public. What mattered was that others may reuse it with credit, that changed copies stay as open as the original, like the code, and that the license fits prose.

## Options

1. **The AGPL, like the code.**
   - Pros: one license for the whole repository.
   - Cons: it's written for software, and its terms, such as the corresponding source, fit pages poorly.
2. **CC BY 4.0.**
   - Pros: written for prose, and the easiest to reuse.
   - Cons: a changed copy can be closed, unlike the code.
3. **CC BY-SA 4.0.**
   - Pros: written for prose, with a share-alike term that matches the code's copyleft, and the license of the [Diátaxis](explanation-diataxis.md) map the wiki already shows. Adaptations can be licensed under the GPL, version 3, though not the other way round.[^cc-gpl]
   - Cons: share-alike limits reuse in works under other licenses.

## Decision

Option 3. It's written for prose, and its share-alike term keeps changed copies as open as the code.

## Consequences

- `wiki/LICENSE` holds the license's legal code, unchanged, and the README says which license covers what.
- The short quotations from sources stay their authors'. They're quoted, not relicensed. Media from outside the project keep the licenses their captions give, as `wiki/CLAUDE.md` describes.
- The wiki's lint tool, in `wiki/tools/`, is code, and `wiki/CLAUDE.md` changes with the code, so the AGPL covers both.

[^cc-gpl]: Creative Commons, [Compatible Licenses](https://creativecommons.org/share-your-work/licensing-considerations/compatible-licenses/), "GPLv3", read on 2027-01-01.
