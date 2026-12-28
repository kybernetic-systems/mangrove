---
description: Finck's 2019 study for the European Parliament on erasure, controllers and hashing on blockchains
aliases:
  - "Blockchain and the General Data Protection Regulation"
  - Finck 2019
  - PE 634.445
url: https://doi.org/10.2861/535
authors:
  - Michèle Finck
year: 2019
---

# Blockchain and the GDPR

"Blockchain and the General Data Protection Regulation: Can distributed ledgers be squared with European data protection law?", by Michèle Finck, argues that blockchains clash with the GDPR for two reasons. The GDPR assumes that each piece of personal data has a controller whom a person can hold to account, and that data can be changed or erased, while a blockchain spreads control across many peers and makes changing data hard on purpose. It finds the clash is made worse by what the GDPR leaves unclear, such as what "erasure" means and when hashed or encrypted data stops being personal data, and asks regulators for guidance rather than a change to the law. It's a study for the European Parliamentary Research Service's Panel for the Future of Science and Technology (STOA), PE 634.445, July 2019, pp. I–VIII and 1–105.

We read the copy Aadit supplied on 2026-12-29. Page numbers are the printed ones: roman for the executive summary, arabic from the introduction on.

## What erasure means

- **The GDPR doesn't say.** "Article 17 GDPR does not define erasure, and the Regulation's recitals are equally mum". In the dictionary sense, erasure would be destruction.[^p75]
- **Regulators accept less than destruction, but don't agree.** The Article 29 Working Party thought destroying the hardware could count, the Austrian authority accepted anonymising as erasing and left the technical means to the controller, and the UK's ICO accepts putting data "beyond use". There's no consensus across member states.[^p76] Beyond use means the controller won't use the data to affect anyone, gives no one else access, secures it, and commits to deleting it when it can.[^p70]
- **The court once said destroyed.** In _Nowak_, the Court of Justice described erasure as "erased, that is to say, destroyed", though in a case that wasn't about the right to erasure.[^p76]
- **As close to destruction as the controller can get.** From _Google Spain_, where delisting counted as erasure, Finck reads the duty as securing "a result as close as possible to the destruction of their data" within what the controller can actually do.[^p76]
- **Every copy counts.** Erasure is effective only when the data is erased from every node that holds it. A controller asked to erase has to remove it from its own copy and start erasure at the other controllers and processors.[^p77] Article 17(2) asks only "reasonable steps" to tell other controllers: an obligation of means, not of result.[^p78]
- **Forking to erase is hard.** Peers could agree to fork to a new version of the chain at intervals to carry out erasure requests, but that coordination is "difficult to achieve among potentially thousands of nodes".[^p73]
- **Correcting by adding is allowed, sometimes.** Article 16 lets incomplete data be completed "by means of providing a supplementary statement", which an append-only ledger can do. Finck doubts that's always enough, where data should be removed and replaced rather than supplemented.[^p73]
- **Telling recipients.** Article 19 has the controller tell every recipient of the data about an erasure or rectification. A permissioned network knows who can read the data, so that's straightforward; a public one can't know, so the duty may lapse as impossible.[^p80]
- **Limits.** The right to erasure is qualified and limited: data a law requires the controller to keep, such as financial records, needn't be erased.[^p78] Consent is a poor legal basis for data on a ledger, because withdrawing it means stopping the processing.[^p61][^p62]
- **Append-only and replicated data strains other principles too:** data minimisation, because obsolete data can't be removed and every node holds a copy,[^p68] and storage limitation.[^p69]

## Hashes, keys and who is responsible

- **Pseudonymised data is still personal data.** Article 4(5) describes a method, not an outcome.[^p17] Article 11 spares a controller that can't identify a person from keeping extra data just to do so.[^p18]
- **When data stops being personal is unsettled.** Recital 26 asks whether identification is reasonably likely, but the Working Party asked that anonymisation "irreversibly prevent identification".[^p20] The Austrian authority held that anonymisation used to erase needn't be irreversible.[^p22]
- **A ledger kept forever may never be anonymous.** Identifiability is judged against future technology, so data on a ledger meant to last indefinitely may have to be treated as personal data.[^p24] It's also open whether identifiability is judged by the controller alone or by anyone who could identify the person.[^p24][^p25]
- **Encryption doesn't anonymise,** at least for whoever holds the key.[^p29]
- **Neither does hashing.** The same input always gives the same hash, so anyone who can guess the input can check it: hashing every email address in the world would take about ten milliseconds. A salted hash is still personal data. A peppered (keyed) hash is stronger, but it still singles a person out by a unique value, and the Working Party said only that deleting the key "can reduce the reasonable likelihood of identification".[^p30][^p31]
- **Keeping data off the ledger.** Personal data should be stored off-chain where possible, linked by a hash, so it can be rectified and erased. Whether the hash left on the ledger after the data is erased is still personal data is "an era where confusion reigns".[^p32] Identifiers such as public keys can't be moved off-chain,[^p32] and one known transaction can expose every other transaction under the same key.[^p23]
- **Deleting a key.** The French authority suggested erasing by deleting a keyed hash's secret key, with the data held in other systems.[^p76][^p77] Pruning doesn't anonymise, because a node keeps what it needs to rebuild the old state,[^p35] and an editable chain may defeat the reason for using one.[^p34]
- **Many controllers.** Controllership follows the purposes of processing more than its means,[^p39] and the Court reads joint control broadly.[^p40][^p42] In a permissioned network, the company or consortium running it is the controller, and members using it for their own purposes may be joint controllers.[^p44][^p45] On a public ledger, users who submit transactions are likely controllers, nodes may be, and developers and miners likely aren't.[^p45][^p46][^p47][^p48] A user may be the controller of the data they upload and a processor for the full copy they store.[^p47]
- **Responsibility without control.** A person can exercise their rights against any joint controller, whatever the controllers agreed among themselves, yet a user can't erase data from the network and a node may see only encrypted data.[^p53][^p54]
- **Policy options.** Regulatory guidance from the EDPB rather than a change to the GDPR, codes of conduct and certification, and research funding for ways to erase and to coordinate controllers.[^p96][^p97][^p98][^p99] Its questions for guidance include whether anonymising counts as erasing, whether deleting a key erases, and what the hash left on the ledger is.[^p97][^p98]
- **Later guidance answered some of them.** The EDPB's 2025 guidelines say a keyed or salted hash is personal data but shouldn't be linkable to the data once its key or salt is deleted, that erasure can be met by rendering on-chain data anonymous if the off-chain data that identifies the person is erased, and that rectification can sometimes be a later transaction cancelling an earlier one.[^edpb]

## Where we use it

[Inverting patches](reference-inverting-patches.md) uses it for what erasure means under the GDPR, for why hashing or encrypting personal data doesn't make it anonymous, and for keeping data apart from a history so it can be erased.

[^p17]: Section 3.1, p. 17.

[^p18]: Section 3.1, p. 18.

[^p20]: Section 3.1.1, p. 20.

[^p22]: Section 3.2, p. 22.

[^p23]: Section 3.2, p. 23.

[^p24]: Section 3.2, p. 24.

[^p25]: Section 3.2, p. 25.

[^p29]: Section 3.4.1, p. 29.

[^p30]: Section 3.4.2, p. 30.

[^p31]: Section 3.4.2, p. 31.

[^p32]: Section 3.4.3, p. 32.

[^p34]: Section 3.5.6, p. 34.

[^p35]: Section 3.5.8, p. 35.

[^p39]: Section 4.1, p. 39.

[^p40]: Section 4.2, p. 40.

[^p42]: Section 4.2, p. 42.

[^p44]: Section 4.3.2, p. 44.

[^p45]: Sections 4.3.2 and 4.3.3, p. 45.

[^p46]: Section 4.3.3, p. 46.

[^p47]: Section 4.3.3, p. 47.

[^p48]: Section 4.3.3, p. 48.

[^p53]: Section 4.6, p. 53.

[^p54]: Section 4.6, p. 54.

[^p61]: Section 6.1.1, p. 61.

[^p62]: Section 6.1.1, p. 62.

[^p68]: Section 6.5, p. 68.

[^p69]: Section 6.7, p. 69.

[^p70]: Section 6.7, p. 70.

[^p73]: Section 7.2, p. 73.

[^p75]: Section 7.3.1, p. 75.

[^p76]: Sections 7.3.1 and 7.3.2, p. 76.

[^p77]: Sections 7.3.2 and 7.3.3, p. 77.

[^p78]: Sections 7.3.3 and 7.3.4, p. 78.

[^p80]: Section 7.5, p. 80.

[^p96]: Section 12.1, p. 96.

[^p97]: Section 12.1, p. 97.

[^p98]: Sections 12.1 and 12.2, p. 98.

[^p99]: Section 12.3, p. 99.

[^edpb]: European Data Protection Board, [Guidelines 02/2025 on processing of personal data through blockchain technologies](https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf), version 2.0, paragraphs 52, 103 and 106, read on 2026-12-29.
