---
description: Contributions are accepted under the project's licenses, with no contributor agreement for now
date: 2027-01-01
deciders:
  - Aadit Shah
aliases:
  - Contributor license agreement
  - CLA
  - Inbound equals outbound
---

# Accept contributions under the project's licenses

A contribution is licensed under the license of the part of the repository it changes, the AGPL for code and CC BY-SA 4.0 for the wiki, and no contributor agreement is asked for until the first contribution from outside the project.

## Context

With the code under the AGPL and the wiki under CC BY-SA 4.0, as [License the code under the AGPL, version 3 or later](decision-license-the-code-under-the-agpl.md) and [License the wiki under CC BY-SA 4.0](decision-license-the-wiki-under-cc-by-sa.md) record, contributions need terms too ([#86](https://github.com/kybernetic-systems/mangrove/issues/86)). Kybernetic Systems Private Limited can add permissions to the AGPL, such as one for plugins that run as code, or change the license, only for the code it holds the rights to. So far only Aadit, Kybernetic Systems' founder and director, and Claude contribute. GitHub's terms already give contributions these terms: "Whenever you add Content to a repository containing notice of a license, you license that Content under the same terms", unless a separate agreement, such as a contributor license agreement, says otherwise.[^github-terms]

## Options

1. **A contributor agreement now,** which gives Kybernetic Systems the rights it needs over every contribution.
   - Pros: Kybernetic Systems can add permissions or relicense whatever it's given.
   - Cons: a document to write and maintain before anyone outside the project has contributed, and some people won't contribute under one.
2. **Contributions under the project's licenses, and no agreement until someone outside contributes.**
   - Pros: nothing to write now, and the terms are the ones everyone already sees.
   - Cons: once someone outside contributes, code they wrote can't get new permissions or a new license without their consent.

## Decision

Option 2. Only Aadit and Claude contribute, so an agreement would protect nothing yet.

## Consequences

- The README says that contributions are licensed under the license of what they change.
- Before the first contribution from outside the project is merged, a new record decides whether to ask for an agreement.
- Aadit has no employment contract or written assignment with Kybernetic Systems yet, so he, not the company, may own the copyright in what he has written, and the licenses hold as his grant until then. He plans an employment contract; a written assignment to Kybernetic Systems, of the work from before it as well, would give the company the rights these records assume.
- Only code Kybernetic Systems holds the rights to can be distributed on other terms, such as through app stores whose terms add restrictions the AGPL forbids. In 2010, the Free Software Foundation found that Apple's App Store terms did this for a GPL program, whose license forbids further restrictions as the AGPL's does.[^app-store] [What each platform needs](reference-distribution-platforms.md) plans releases through Apple's stores, so this bears on the agreement.

[^github-terms]: GitHub, [GitHub Terms of Service](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service), section D.6, "Contributions Under Repository License", read on 2027-01-01.

[^app-store]: Free Software Foundation, [More about the App Store GPL Enforcement](https://www.fsf.org/blogs/licensing/more-about-the-app-store-gpl-enforcement), 2010, read on 2027-01-01.
