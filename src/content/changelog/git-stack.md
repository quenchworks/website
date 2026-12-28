---
date: 2026-12-28
title: "New stack: Gitea with single sign-on"
tags: [charts]
summary: "Code, reviews, issues and packages in Gitea, and Keycloak for the sign-in, connected after one install. Groups in Keycloak decide who is an admin, and can fill the teams."
issue: https://github.com/quenchworks/charts/issues/161
---

- **One install connects both.** Set two addresses and your e-mail address, and sign in with the generated password.
- **No passwords in Gitea.** It has no password form, and git and the API take tokens only.
- **Groups fill teams.** Name a group in Keycloak and a team in Gitea, and people join it at their next sign-in.
- **Git goes on when Keycloak is down.** Nobody can sign in then, but tokens work and Gitea starts.
- **When somebody leaves,** block the account in Gitea too. An open session, tokens and SSH keys otherwise go on.
- **The Gitea chart alone** can use any OpenID Connect provider now, with the setting `oauth`. It is on Gitea 29.
