---
description: The Linux kernel's guide to submitting patches, with sign-offs, endorsement tags and maintainers
aliases:
  - Submitting patches
  - Developer's Certificate of Origin
  - DCO
  - Signed-off-by
  - Acked-by
  - Reviewed-by
url: https://www.kernel.org/doc/html/latest/process/submitting-patches.html
---

# Submitting patches to the Linux kernel

This guide from the Linux kernel's documentation tells contributors how to get a patch accepted, as "a collection of suggestions which can greatly increase the chances of your change being accepted".[^intro] A patch goes to the maintainers of the code it changes, whom the MAINTAINERS file lists, and travels up through "several layers of maintainers" to Linus Torvalds, "the final arbiter of all changes accepted into the Linux kernel".[^sob][^recipients] Everyone who writes or passes on a patch adds a Signed-off-by line, certifying the Developer's Certificate of Origin, and others endorse it with tags such as Acked-by, Reviewed-by and Tested-by, each meaning something different.[^sob][^acked][^reviewed] It's published in the `process` section of the kernel's documentation on kernel.org, and the copy names no authors and gives no date.

We read the "latest" version of the web page, as text, on 2027-01-02.

## Who accepts which patches

- A patch goes to "the appropriate subsystem maintainer(s) and list(s) on any patch to code that they maintain", found from "the MAINTAINERS file and the source code revision history".[^recipients]
- "Most subsystem maintainers run their own trees and want to see patches prepared against those trees".[^tree]
- Linus Torvalds is the final arbiter, but "very few patches go through Linus directly".[^recipients]
- Other trees choose their own patches: "the majority of Linux installations run kernels from secondary stable trees or vendor/product-specific trees that cherry-pick only specific patches from upstream".[^describe]

Our reading: which trees count as official rests on who runs them, and the guide doesn't say how someone becomes a maintainer or how the MAINTAINERS file changes.

## The sign-off

- It exists "To improve tracking of who did what, especially with patches that can percolate to their final resting place in the kernel through several layers of maintainers".[^sob]
- Signing off certifies the Developer's Certificate of Origin 1.1, whose clause (c) covers forwarding: "The contribution was provided directly to me by some other person who certified (a), (b) or (c) and I have not modified it."[^sob]
- The signer uses "a known identity (sorry, no anonymous contributions.)".[^sob]
- "SoB chains should reflect the real route a patch took as it was propagated to the maintainers and ultimately to Linus".[^sob]

Our reading: the guide describes no cryptographic signature. A sign-off is a statement under a known name, worth what the signer's accountability makes it.

## Endorsements

- **Acked-by** records approval from someone "not directly involved in the preparation or handling of a patch", most often a maintainer. It's "not as formal as Signed-off-by:" and "less formal than Reviewed-by:".[^acked]
- **An ack can cover part of a patch:** when a patch touches several subsystems, one maintainer's ack "usually indicates acknowledgement of just the part which affects that maintainer’s code. Judgement should be used here."[^acked]
- **Reviewed-by** says the reviewer "carried out a technical review of this patch to evaluate its appropriateness and readiness for inclusion into the mainline kernel", and is "a statement of opinion".[^reviewed]
- **Tested-by** says the patch "has been successfully tested (in some environment) by the person named".[^reviewed]
- **Endorsements belong to a version:** "if the patch has changed substantially in following version, these tags might not be applicable anymore and thus should be removed".[^reviewed]
- **Consent:** most tags need "explicit permission of the person named".[^permission]
- **Tags inform a decision without making it:** "signers (i.e. submitters and maintainers) may use their discretion in applying offered tags."[^reviewed]

The guide sets no threshold, such as a number of reviews a patch needs.[^whole]

## Dependencies between patches

A patch notes "this patch depends on patch X", and each patch "should be justifiable on its own merits".[^separate] A Fixes: tag helps "the stable kernel team in determining which stable kernel versions should receive your fix".[^reviewed]

## Where we use it

Research on trust for changes, in [#70](https://github.com/kybernetic-systems/mangrove/issues/70), uses it for:

- **Policies:** maintainers accept patches to the code they maintain, and each tree cherry-picks its own.
- **Endorsements:** tags that mean different things, acks scoped to part of a patch, and tags that lapse when the patch changes.
- **Delegation:** a patch climbs through layers of maintainers, each certifying on the strength of the one before.
- **Assumptions:** known, accountable identities and a final arbiter. Authority rests on people rather than on technology.

[^intro]: The introduction.

[^tree]: "Obtain a current source tree".

[^describe]: "Describe your changes".

[^separate]: "Separate your changes".

[^recipients]: "Select the recipients for your patch".

[^sob]: "Sign your work - the Developer’s Certificate of Origin".

[^acked]: "When to use Acked-by:, Cc:, and Co-developed-by:".

[^reviewed]: "Using Reported-by:, Tested-by:, Reviewed-by:, Suggested-by: and Fixes:".

[^permission]: "Tagging people requires permission".

[^whole]: The whole copy, from the introduction to "References".
