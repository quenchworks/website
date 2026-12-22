---
title: "Fixed: upgrading the TimescaleDB chart"
date: 2026-12-22
summary: "Chart 1.2.2026122200 moved TimescaleDB from 2.30.2 to 2.32.3, but a database made with the old version cannot run queries until its extension is updated. The upgrade does not change your data. Chart 1.2.2026122201 updates the extension by itself after every helm upgrade. To repair a database by hand, run this as the first command of the session: psql -X -d <database> -c \"ALTER EXTENSION timescaledb UPDATE\". If you run the high-availability setup without auth.database, wait: that case is not tested yet. New versions today: OpenLDAP 2.7, Gravitee 4.14, Dragonfly 2.2, Mastodon 5 and Kuma 3. Back up and read the README of each chart before you upgrade."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/88
---
