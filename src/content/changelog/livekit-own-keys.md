---
date: 2026-12-30
title: "LiveKit: every install gets its own API keys"
tags: [charts, security]
summary: "The chart started with a key pair that anybody could read in our repository. It is generated now."
issue: https://github.com/quenchworks/charts/issues/159
---

- **What was wrong.** The [LiveKit chart](https://quench-works.com/charts/livekit/) came with a fixed development key pair. Whoever could reach a server that still used it could sign tokens and join or manage any room.
- **What changed in 1.3.** The chart makes a pair on the first install and keeps it in a Secret. An upgrade and an uninstall leave it alone.
- **What to do.** Upgrade. If you ran on the default config, give the new pair to your backend: old tokens stop working. Keys that you set yourself stay in use.
- **Tested.** The release test calls LiveKit's API with both pairs: the generated one is accepted, the old one is refused.
