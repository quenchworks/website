---
date: 2026-12-28
title: "New stack: Immich with single sign-on"
tags: [charts]
summary: "Immich for photos and videos and Keycloak for the sign-in, connected after one install. Nobody can take the first admin account before you."
issue: https://github.com/quenchworks/charts/issues/156
---

- **One install connects both,** for the web page and for the phone app. Before, somebody had to make a client in Keycloak and copy its secret into the settings of Immich.
- **The admin account cannot be taken.** A new Immich lets whoever opens it first create the admin. In this stack that form is closed, and the first person of the chart is the admin.
- **A group decides, at every sign-in.** Whoever is in `admin` in Keycloak is an admin of Immich. Take a person out of the group, and they are no admin after the next sign-in.
- **Good to know:** when Keycloak is down, nobody new can sign in. Whoever is signed in stays so.
