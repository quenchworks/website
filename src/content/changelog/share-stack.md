---
date: 2026-12-29
title: "New stack: Zipline with single sign-on"
tags: [charts]
summary: "Files, screenshots and short links in Zipline, and Keycloak for the sign-in, connected after one install."
issue: https://github.com/quenchworks/charts/issues/167
---

- **One install connects both.** Set two addresses and your e-mail address, and sign in with the generated password.
- **Accounts come from Keycloak.** Nobody can sign up without one. An account appears in Zipline at the first sign-in.
- **Links are public.** Everybody who has the link of a file can open it. That is what Zipline is for.
- **Make yourself an admin.** You start as a normal user. The README shows how to do it with the account `admin`.
- **When somebody leaves,** switch the account off in Keycloak and delete the person in Zipline. Without that, their upload token goes on working.
