---
title: "Fixed: upgrading the TimescaleDB chart from 2.30.2"
date: 2026-12-22
summary: "TimescaleDB moved from 2.30.2 to 2.32.3 in chart 1.1.2026121500 on 15 December. After that upgrade every query failed on a database made with 2.30.2, because its extension was not updated. The data itself was not lost. Chart 1.2.2026122202 updates the extension by itself, and its release test upgrades a real 2.30.2 database, as a single server and as a high-availability cluster. Back up first, and expect queries to fail for a short time during the upgrade. The chart README has a manual repair command. An earlier version of this note said the fix was tested before it was. New versions today: OpenLDAP 2.7, Gravitee 4.14, Dragonfly 2.2, Mastodon 5 and Kuma 3."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/88
---
