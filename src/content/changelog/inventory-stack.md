---
date: 2026-12-28
title: "New stack: Homebox with single sign-on"
tags: [charts]
summary: "Items, places, warranties and receipts in Homebox, and Keycloak for the sign-in, connected after one install."
issue: https://github.com/quenchworks/charts/issues/164
---

- **One install connects both.** Set two addresses and your e-mail address, and sign in with the generated password.
- **No passwords in Homebox.** Its page goes straight to Keycloak, and an account appears at the first sign-in.
- **It waits for the sign-in.** Homebox looks for Keycloak only once, at its start, so the chart starts it again until Keycloak answers.
- **Share by invitation.** Everybody starts with a collection of their own and can invite others to it.
- **Switch on "Email verified" for the people you add** in Keycloak. Homebox refuses an address that nobody verified.
- **When somebody leaves,** switch the account off in Keycloak and remove the person from every shared collection. Without that an open session still reads and changes them.
- **The Homebox chart alone** accepts Helm templates in `settings` now.
