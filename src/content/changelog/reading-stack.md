---
title: "reading-stack: a private news reader"
date: 2026-12-23
summary: "The new reading-stack chart (1.0.2026122300) installs Miniflux for feeds, RSS-Bridge for sites that have none, Readeck for saved articles, and PostgreSQL. Miniflux refuses private addresses by default, so the chart lets it reach the other two. That also lets its users point a feed at other services in your cluster; the README explains how to keep the default. The release test reads a feed from RSS-Bridge, saves an entry to Readeck, and checks both again after every pod restarts."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/111
---
