---
date: 2026-12-28
title: "New stack: Vikunja with single sign-on"
tags: [charts]
summary: "Tasks, boards and calendars for a team, and Keycloak for the sign-in, connected after one install. Every group in Keycloak is a team to share a project with."
issue: https://github.com/quenchworks/charts/issues/160
---

- **One install connects both.** Set two addresses and your e-mail address, and sign in with the generated password.
- **Groups are teams.** Put people into a group in Keycloak, and share a project with the team of that name in Vikunja. It applies at their next sign-in.
- **Only Keycloak signs people in.** Vikunja has no password form of its own.
- **Your own certificate authority works too.**
- **When somebody leaves,** switch the account off in Keycloak and disable the person in Vikunja. That ends an open session. The README has the two commands.
- **In the Vikunja chart alone,** people now stay signed in when the pod restarts.
