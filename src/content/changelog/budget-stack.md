---
date: 2026-12-29
title: "New stack: Actual Budget with single sign-on"
tags: [charts]
summary: "A shared household budget in Actual, and Keycloak for the sign-in, connected after one install."
issue: https://github.com/quenchworks/charts/issues/166
---

- **One install connects both.** Set two addresses and your e-mail address, and sign in with the generated password. The first person who signs in is the admin of Actual.
- **No passwords in Actual.** Everybody signs in with Keycloak, and an account appears at the first sign-in.
- **Closed until the sign-in works.** Actual gets no traffic before Keycloak answers.
- **Share a budget** with people who have signed in once. The admin sees every budget, so switch on end-to-end encryption for one that only its owner may read.
- **When somebody leaves,** switch the account off in Keycloak and delete the person in Actual. Without that an open session still reads the shared budgets, for up to a week.
