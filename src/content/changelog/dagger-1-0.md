---
date: 2026-12-24
title: "Dagger 1.0 is off hold"
tags: [charts, images]
summary: "Dagger 1.0.0 now builds from source on our images, and the chart upgrades from 0.21."
issue: https://github.com/quenchworks/images/issues/335
---

- **Update both sides together.** The `dagger` command on your computer and the engine in the cluster must have the same version. Install Dagger 1.0 on your side when you upgrade the chart to 2.0.
- **Why it was on hold.** Upstream's engine image carries its Go SDK as prebuilt cache entries. A package built from source cannot have those, so ours reads the SDK from a directory and builds each Go module with one plain `go build`.
- **Go modules work out of the box.** The first one downloads the Go toolchain image, so the engine needs internet access.
- **Not included:** the older built-in Python and TypeScript SDKs. A module whose `dagger.json` names one of them does not load.
- **Tested as an upgrade.** The release test starts the 0.21 chart, uses its cache, upgrades, and then calls a function of a Go module.
