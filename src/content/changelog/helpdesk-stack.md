---
date: 2026-12-28
title: "New stack: a help desk with single sign-on"
tags: [charts]
summary: "Zammad for the tickets and Keycloak for the sign-in, connected after one install. The first admin exists before the page opens."
issue: https://github.com/quenchworks/charts/issues/152
---

- **One install connects both.** Before, somebody had to make a client in Keycloak, copy its settings into Zammad, and turn the sign-in on by hand.
- **Nobody else can claim it.** Zammad makes the first visitor the admin. Here, your admin exists before the page opens.
- **New people start as customers** and see only their own tickets. You make them agents in Zammad.
- **The Zammad chart alone can do more too:** it makes the first admin, sets Zammad settings from your values, and trusts your own certificate authority.
- **What you need:** two addresses with https. Zammad finds its sign-in server over https only.
