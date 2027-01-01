---
description: What Mangrove is, why it exists, who builds with it and who it's for
aliases:
  - Product
  - Vision
  - What Mangrove is
---

# What Mangrove is

Mangrove lets people own their digital world: their data, its schema, the infrastructure it runs on and the network that connects it. In it, people build systems to organize anything, from a family's tasks to a company's records, without renting a server. It's free and open source, forever.[^why]

## Why Mangrove exists

Aadit is building Mangrove to challenge the status quo of rentier capitalism as it shows up in software.[^why] Jathan Sadowski calls it the internet of landlords: digital platforms have become a dominant kind of rentier, and the "X-as-a-service" business model creates rentier relations "by another name", by making the platform a necessary intermediary that collects rent from the activity it mediates.[^sadowski]

Today, the default architecture for a software product is the client-server model, and few people think twice about it. A server needs infrastructure, which is rented by the month from providers such as AWS, GCP and Azure, and the cost is passed on to the product's customers. That's why most software is sold as a service. Whether it's Netflix, Slack or Jira, people pay a subscription for continued access to software that they or their business depend on, and that subscription is a rent.[^why]

The software company owns everything that matters: the software, the database and the network topology. Customers own their data but not its schema, and as Sadowski quotes UNCTAD, "what matters more are the control, access and rights over the data".[^sadowski-data] Leaving is hard, because of lock-in: the company hands the data back in a format that's inconvenient to use. Vendors even call their customers tenants. They build multi-tenant systems, celebrate how far their infrastructure scales, and measure success in daily and monthly active users.[^why]

These are fine technical solutions, but they trap customers in a bad relationship: people and businesses depend on the infrastructure, support and trustworthiness of institutions that are fundamentally exploitative. When the internet goes down, people in the same office can't talk to each other, because they can't reach Slack. When a provider lays off tens of thousands of employees, its customers can lose access to their email.[^why] Sadowski makes the same point about cloud infrastructure: if AWS went down, "it would take much of the Internet down with it".[^sadowski-aws]

Mangrove is about ownership, and so about freedom. People own their data, its schema, their infrastructure and their network topology. A family can build a task tracker without a server, and a business can organize itself without paying rent to a cloud provider.[^why]

## Systems

In Mangrove, people build systems. A system is a self-contained set of components, such as tables, views, forms, workflows and interfaces.[^agreed][^components] A system works with other systems only through their interfaces, so other systems can't reach into its internals.[^agreed]

A plugin packages systems for reuse. Installing one, such as a task list, gives you systems you're free to change. Mangrove will have a store of plugins, both official and made by the community.[^agreed] How to update systems you've changed when a new version of their plugin comes out is a problem for later, and no issue covers it yet.[^agreed] [Mangrove's vocabulary](reference-product-vocabulary.md) defines each of these terms.

## Who builds systems

Anyone who can use Excel should be able to build a simple system. Complex systems are built by programmers, or by AI through an MCP server.[^agreed]

Underneath, Mangrove is a version-controlled relational database. People create tables, add data, and query it to make live views and dashboards, as in Airtable, with forms and workflows on top.[^agreed] SQL is its main language.[^sql] Every transaction that changes the database is recorded as a patch, as [How Mangrove keeps history](explanation-history-and-conflicts.md) explains.

## Who it's for

1. **Aadit's family, first.** With his wife, he wants to use Mangrove for accounting, budgeting, personal finance, task tracking, sharing photos and videos, chat, media streaming and more. Task tracking will be the first system, and it ships as a plugin.[^agreed]
2. **The self-hosting community,** who could be the early adopters.[^agreed]
3. **Small and medium businesses** that run on paper ledgers or Excel, for whom Mangrove would make it easier to keep track of data, share it and govern it.[^agreed]

## Ownership and governance

Data and systems are owned by users or by organizations. An organization can be any group, and outlives any one user. Bots act for their owners. Each has its own identity, with key pairs.[^agreed] How identities work is researched in [#66](https://github.com/kybernetic-systems/mangrove/issues/66).

Owners share different parts of a system with different people, with different access, and governance is part of Mangrove.[^agreed] How fine-grained that access is, such as tables, rows or columns, is researched in [#64](https://github.com/kybernetic-systems/mangrove/issues/64).

Owners are responsible for their own information and its security, including what someone keeps after losing access, backups and keeping admin access.[^security]

## Devices and networks

Phones, laptops and desktops are all equal: none of them comes first.[^agreed] People collaborate over a peer-to-peer network, which supports standalone, federated and client-server applications as special cases. A plugin can carry the network settings its systems need, such as a chat plugin's relay servers, which people can keep, replace or leave out.[^agreed]

## Open source and money

The product itself will always be free and open source.[^why] Its code is licensed under the GNU Affero General Public License, version 3 or later, and its wiki under CC BY-SA 4.0, both held by Kybernetic Systems Private Limited.[^code-license][^wiki-license]

Mangrove can still make money, from paid services such as organizing a company's business on Mangrove, maintaining its infrastructure, and setting up and maintaining systems.[^why][^agreed] Donations, training, education and certification are other sources.[^agreed]

## Where it starts

The first version has no plugins, so its task system is built in Mangrove by hand, and becomes a plugin once plugins exist. It syncs only between devices that are near each other, over NFC, Bluetooth or the same LAN. It's built as a standalone app first, and networking comes after. Relays, and a Mangrove daemon running on a NAS, come later.[^agreed]

Each copy's data lives in SQLite, and Mangrove records patches in a layer of its own.[^db]

[^agreed]: [#67](https://github.com/kybernetic-systems/mangrove/issues/67), "What was agreed".

[^why]: Aadit, in [his review of #68](https://github.com/kybernetic-systems/mangrove/pull/68#discussion_r5056366074), 2026-12-25.

[^sadowski]: [The Internet of Landlords](publication-internet-of-landlords.md), pp. 5–6 and 13.

[^sadowski-aws]: [The Internet of Landlords](publication-internet-of-landlords.md), p. 7.

[^sadowski-data]: [The Internet of Landlords](publication-internet-of-landlords.md), p. 10.

[^components]: [Call the parts of a system components](decision-call-parts-components.md)

[^sql]: [Use SQL as Mangrove's main language](decision-sql.md)

[^security]: [Make owners responsible for their information's security](decision-owners-secure-their-information.md)

[^db]: [Build Mangrove's database on SQLite](decision-build-on-sqlite.md)

[^code-license]: [License the code under the AGPL, version 3 or later](decision-license-the-code-under-the-agpl.md)

[^wiki-license]: [License the wiki under CC BY-SA 4.0](decision-license-the-wiki-under-cc-by-sa.md)
