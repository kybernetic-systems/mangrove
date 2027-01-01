---
description: Mangrove's code is licensed under the AGPL, version 3 or later, held by Kybernetic Systems
date: 2027-01-01
deciders:
  - Aadit Shah
aliases:
  - AGPL
  - GNU Affero General Public License
  - Licence
  - Copyright
---

# License the code under the AGPL, version 3 or later

Everything in the repository except the wiki's pages and the project's own media is licensed under the GNU Affero General Public License, version 3 or any later version, with Kybernetic Systems Private Limited as the copyright holder.

## Context

The repository was public with no license, so nobody else had permission to use, change or share its code ([#86](https://github.com/kybernetic-systems/mangrove/issues/86)). Aadit chose a copyleft license from the GNU family, held by Kybernetic Systems Private Limited, which owns the repository, and weighed the GPL against the AGPL in a conversation on 2027-01-01, which #86 records.

Mangrove has two programs: the app, which people use through its interface, and a daemon, to be built later, which runs the app's code without an interface. What mattered was that a changed Mangrove stays free for the people who use it, including through a network, and that people using Mangrove unchanged, and the systems they make with it, aren't burdened. Losing companies that avoid copyleft was acceptable.

The AGPL is the GPL with one added requirement, in its section 13: "if you modify the Program, your modified version must prominently offer all users interacting with it remotely through a computer network … an opportunity to receive the Corresponding Source of your version".[^agpl-13] Neither covers what people make with a program: "the output of a program is not, in general, covered by the copyright on the code of the program", except where it copies substantial parts of the program.[^gpl-output]

## Options

1. **The GPL for the app and the AGPL for the daemon.**
   - Pros: the app's license is the better known of the two.
   - Cons: the daemon is the app's code without an interface, so anyone could build their own network service around the GPL-licensed code and offer it without sharing their changes, which is what the AGPL exists to prevent.
2. **The GPL for both.**
   - Pros: the best-known copyleft license, and fewer companies avoid it.
   - Cons: a changed Mangrove offered as a network service needn't share its changes.
3. **The AGPL for both.**
   - Pros: one license for the whole program, and a changed Mangrove offered over a network shares its changes with its users. Running Mangrove unchanged, even as a service, asks nothing more.
   - Cons: some companies won't use or contribute to AGPL code.

For the version, "version 3 only" keeps the license fixed, and "version 3 or any later version" lets the code move to a later version of the AGPL without asking every contributor, as the Free Software Foundation urges.[^or-later] The cost of "or later" is trusting the Foundation with what a later version says.

## Decision

Option 3, with "or any later version". The AGPL is the only option that keeps a changed Mangrove free for the people using it over a network, and it costs people running Mangrove unchanged nothing. "Or later" follows the Foundation's advice, and Kybernetic Systems, once it holds the rights to the code, can add permissions if a later version falls short.

## Consequences

- `LICENSE` holds the AGPL's text, unchanged, and `package.json`, `src-tauri/Cargo.toml` and each experiment's `Cargo.toml` say `AGPL-3.0-or-later`.
- The copyright notice is "Copyright (C) 2026-2027 Kybernetic Systems Private Limited". The repository's first commit is from 2026-11-23. Parts written by AI may not be covered by copyright at all, as [Publish research in the public wiki](decision-publish-research-in-the-wiki.md) notes, and the license doesn't change that.
- The README says that the systems, data and templates people make with Mangrove are theirs, and that Mangrove's license doesn't cover them unless they copy parts of Mangrove. Templates the project ships, such as the task system that [becomes a plugin](explanation-mangrove.md) once plugins exist, are in the repository, so the AGPL covers them, and systems built from them may be adaptations. Whether those templates get a more permissive license is left for when plugins exist.
- The README, the `CLAUDE.md` files, the skills and the experiments' READMEs are prose outside the wiki's pages, so the AGPL covers them. They change with the code and instruct the people and agents who work on it, so they stay with it.
- Plugins are planned as templates of systems, which Mangrove reads as data, so they needn't be licensed like Mangrove. A plugin that runs as code inside Mangrove and shares its data structures would count as part of one combined program, in the Free Software Foundation's view,[^gpl-plugins] so plugins like that would need a new record, such as one granting an additional permission under the AGPL's section 7.
- The wiki's pages are licensed separately, as [License the wiki under CC BY-SA 4.0](decision-license-the-wiki-under-cc-by-sa.md) records, and contributions as [Accept contributions under the project's licenses](decision-accept-contributions-under-the-licenses.md) records.

[^agpl-13]: [GNU Affero General Public License, version 3](../../LICENSE), section 13.

[^gpl-output]: Free Software Foundation, [Frequently Asked Questions about the GNU Licenses](https://www.gnu.org/licenses/gpl-faq.html), "Is there some way that I can GPL the output people get from use of my program?" and "In what cases is the output of a GPL program covered by the GPL too?", read on 2027-01-01.

[^or-later]: Free Software Foundation, [For Clarity's Sake, Please Don't Say "Licensed under GNU GPL 2"!](https://www.gnu.org/licenses/identify-licenses-clearly.html), read on 2027-01-01.

[^gpl-plugins]: Free Software Foundation, [Frequently Asked Questions about the GNU Licenses](https://www.gnu.org/licenses/gpl-faq.html), "When is a program and its plug-ins considered a single combined program?", read on 2027-01-01.
