---
title: "TimescaleDB chart: wait before upgrading from 2.30.2"
date: 2026-12-22
summary: "Correction: an earlier version of this note said this upgrade was fixed and tested. It was not. TimescaleDB moved from 2.30.2 to 2.32.3 in chart 1.1.2026121500 on 15 December. Chart 1.2.2026122201 adds a job that updates the extension after every helm upgrade, but our test did not start from 2.30.2. If your database was created with chart 1.0.2026121400 or older, wait for the result in the linked issue. New versions today: OpenLDAP 2.7, Gravitee 4.14, Dragonfly 2.2, Mastodon 5 and Kuma 3. Back up and read the README of each chart before you upgrade."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/88
---
