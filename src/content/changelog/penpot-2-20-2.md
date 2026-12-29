---
date: 2026-12-29
title: "Penpot 2.20.2: update now"
tags: [images, charts, security]
summary: "Penpot 2.20.2 fixes an SQL injection that gives any signed-in user full access to the database, and a way to keep a password on an account whose address was never proved. Our images and chart are on it."
issue: https://github.com/quenchworks/images/issues/335
---

- **SQL injection in the importer** for old (v1) `.penpot` files: [GHSA-hj6w-xhw9-4j85](https://github.com/penpot/penpot/security/advisories/GHSA-hj6w-xhw9-4j85). Any user could reach the whole database.
- **Accounts with an address that was never proved:** [GHSA-rm42-fgjx-722p](https://github.com/penpot/penpot/security/advisories/GHSA-rm42-fgjx-722p). When the owner of the address signed up later, the first person's password stayed on the account.
- **What to do:** run `helm upgrade` to the newest [Penpot chart](https://quench-works.com/charts/penpot/).
- Also out today with security fixes: [Shaarli 0.18.0](https://github.com/shaarli/Shaarli/releases/tag/v0.18.0) (open redirect and requests to private addresses) and [WeKan 14.12](https://github.com/wekan/wekan/releases/tag/v14.12) (rule links and list limits). Both images and charts are updated.
