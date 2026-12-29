---
date: 2026-12-29
title: "LinkAce and Dagu: a bookmark archive and a workflow engine"
tags: [images, charts]
summary: "Two new apps from the roadmap, each as an image and a chart. LinkAce keeps your bookmarks. Dagu runs workflows from YAML files without a database. In both apps the first visitor normally becomes the admin; our charts make the admin before the server takes its first request."
issue: https://github.com/quenchworks/images/issues/352
---

- **[LinkAce](https://quench-works.com/charts/linkace/)** 2.7.0 keeps bookmarks with tags, lists and link checks. The chart works with SQLite, PostgreSQL or MySQL and answers only for the address you set in `appURL`.
- **[Dagu](https://quench-works.com/charts/dagu/)** 2.32.1 runs workflows on a schedule and keeps the history and the logs of each run. You can write the workflows in the UI or in your values, and a stopping Pod can wait for running ones.
- **The first admin:** upstream, whoever opens the setup page first becomes the admin. Our charts make that account at install, with a generated password in a Secret.
- **Who edits Dagu workflows can run commands in its Pod.** Give that role only to people you trust with it.
- **Next on the roadmap:** Rauthy, a small sign-in server. Dkron, Libredesk, Apache Answer, InvoiceShelf and OpenList are new rows on it.
