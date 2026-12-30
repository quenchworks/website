---
date: 2026-12-30
title: "coturn: calls that connect behind strict networks"
tags: [images, charts]
summary: "New image and chart. A TURN and STUN server that asks for a login and stays out of your private network."
issue: https://github.com/quenchworks/images/issues/372
---

- **[Image](https://quench-works.com/images/coturn/) and [chart](https://quench-works.com/charts/coturn/)** for coturn 4.19.2. It relays voice and video when two callers cannot reach each other directly. Matrix, Jitsi, Nextcloud Talk and LiveKit can use it.
- **A login is required.** The chart generates the shared secret once and keeps it. Your application signs short-lived logins with it.
- **Private addresses are refused.** A TURN server sends packets where its users ask it to. This one does not send them to private, loopback or link-local addresses unless you list them in `allowedPeers`.
- **Two ways to reach it.** The node's own network with the full port range, or a LoadBalancer with a small one.
- **Tested.** The release test relays data over UDP, TCP and TLS and tries a wrong password and a private address: both are refused.
