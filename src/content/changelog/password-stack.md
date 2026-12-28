---
date: 2026-12-28
title: "New stack: Vaultwarden with single sign-on"
tags: [charts]
summary: "A password manager for the Bitwarden apps, and Keycloak for the sign-in, connected after one install. Switch an account off, and its open session ends too."
issue: https://github.com/quenchworks/charts/issues/157
---

- **One install connects both.** People sign in with their Keycloak account, then open their vault with a master password that only they know.
- **No open sign-up.** Nobody without an account in Keycloak gets a vault, and signing in with a password at Vaultwarden itself is off.
- **When somebody leaves,** switch the account off in Keycloak. New sign-ins stop at once, and an open session ends within 10 minutes.
- **Your own certificate authority works too.** Put its certificate into one Secret before the install.
- **Good to know:** nobody can reset a master password. Whoever forgets it loses the vault.
