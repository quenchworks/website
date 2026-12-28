---
date: 2026-12-29
title: "Actual Budget with OpenID: closed until the sign-in works"
tags: [charts, security]
summary: "A new Actual server gets no traffic before its OpenID sign-in is set up. Before, the first visitor could choose the server password when the provider did not answer."
issue: https://github.com/quenchworks/charts/issues/166
---

- **What was wrong.** Actual starts even when it cannot set up OpenID, because a setting is missing or the provider does not answer. On a new server the first visitor could then choose the server password, also with OpenID as the only allowed method.
- **What the chart does now.** With the provider's address in `settings`, a new server gets no traffic before the sign-in is set up, and starts again until it is.
- **Our README had a broken example.** It lacked `ACTUAL_OPENID_SERVER_HOSTNAME`, the address of Actual. If you copied it, OpenID was never set up.
- **Check your server.** Open it in a private window. If it asks for a password that you did not choose, or asks you to choose one, look for `OpenID configured!` in the log.
- **Upgrade the Actual chart to 1.2.** If the Pod does not become ready afterwards, the log says why: `configuration-error` means a missing setting or a provider that does not answer.
