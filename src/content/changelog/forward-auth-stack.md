---
title: "forward-auth-stack: one sign-in in front of apps that have none"
date: 2026-12-23
summary: "The new forward-auth-stack chart (1.0.2026122300) puts a sign-in, and a second factor if you want one, in front of apps that have no login of their own. Traefik asks Authelia about every request to an app that carries one annotation, and an app without that annotation stays open. There is no default user: you create the users in a Secret before you install. When Authelia is down, protected apps are closed. While building it we found that any extra flag made our Traefik chart fail to render, which 1.3.2026122300 fixes."
tags: [charts, security]
issue: https://github.com/quenchworks/charts/issues/118
---
