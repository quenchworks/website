---
date: 2026-12-30
title: "InvoiceShelf: invoices, estimates and expenses"
tags: [images, charts]
summary: "New image and chart. Bill your customers, with PDFs, recurring invoices and a customer portal."
issue: https://github.com/quenchworks/images/issues/359
---

- **[Image](https://quench-works.com/images/invoiceshelf/) and [chart](https://quench-works.com/charts/invoiceshelf/)** for InvoiceShelf 2.4.9, on SQLite, PostgreSQL, MySQL or MariaDB.
- **The setup pages stay closed.** In the official image they open again while the database does not answer. Ours is set up before it listens and never opens them.
- **Clean PDFs.** Invoice PDFs from the official image start with HTTP header lines, which strict PDF readers refuse. Ours start as a PDF does.
- **Complete backups.** InvoiceShelf's own backup now includes your uploads, not only the database.
- **Tested with real invoices.** The release test bills a customer and reads every PDF again after a restart, an upgrade to TLS, and an uninstall with a new install.
- **LinkAce** got a fix on the way: its own backup now works with MySQL and MariaDB too.
