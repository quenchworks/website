---
title: "newsletter-stack: newsletters from your own server"
date: 2026-12-23
summary: "The new newsletter-stack chart (1.0.2026122300) installs listmonk for lists and campaigns, Stalwart as the mail server, and PostgreSQL. Set your domain and a setup Job creates the mailbox and tells listmonk to send through it. The release test sends a campaign, reads it from the mailbox with its DKIM signature, checks that Stalwart relays nothing for strangers, and repeats after a restart and an upgrade. It does not test delivery to other providers: for that you need DNS records, port 25 out and reverse DNS, and the README lists the steps."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/112
---
