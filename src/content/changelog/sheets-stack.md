---
date: 2026-12-29
title: "New stack: Grist with single sign-on"
tags: [charts]
summary: "Spreadsheets that are also a database in Grist, and Keycloak for the sign-in, connected after one install."
issue: https://github.com/quenchworks/charts/issues/165
---

- **One install connects both.** Set two addresses and your e-mail address, and sign in with the generated password. You are the admin of Grist.
- **Nothing without a sign-in.** Grist's setup page is skipped, and every page goes to Keycloak first.
- **It waits for the sign-in.** Grist ends when Keycloak does not answer at its start, and Kubernetes starts it again until it does.
- **Formulas are Python,** and each document runs them in a gVisor sandbox.
- **Switch on "Email verified" for the people you add** in Keycloak. Grist refuses an address that nobody verified.
- **When somebody leaves,** switch the account off in Keycloak and remove the person from every shared document. Without that an open session still reads and changes them.
- **If you use the Grist chart alone, check its sign-in.** Without a login system, everybody who presses "Sign in" becomes the admin, with no password. The README says so clearly now, and explains the setup page of a new install and where to find its boot key.
