---
date: 2026-12-29
title: "Rauthy: single sign-on in one small Pod"
tags: [images, charts]
summary: "Rauthy is an OpenID Connect provider written in Rust, with passkeys and an admin UI. The new image is built from source, and the chart needs no database: Rauthy keeps its data in an embedded one."
issue: https://github.com/quenchworks/images/issues/355
---

- **No open setup page.** The chart makes the first admin on the first start and keeps the password in a Secret.
- **What the release gate tests:** the generated admin signs in and a wrong password does not; a client and the admin survive a Pod restart; a move from `http://localhost:8080` to an https address keeps the data and the secrets; and with https, a request from a proxy you did not list is refused.
- **One replica.** Rauthy can run as a cluster of three; this chart does not set that up.
- **Back up two things:** the volume and the Secret. Without the encryption key, stored client secrets cannot be read.
- Start with the [chart's page](https://quench-works.com/charts/rauthy/).
