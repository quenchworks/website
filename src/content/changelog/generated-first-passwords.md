---
date: 2026-12-28
title: "Charts no longer start with a known password"
tags: [charts, security]
summary: "Some apps create their first admin with a password that is printed in their documentation. Our charts now generate it. Upgrade: in most of them that also replaces the known password, if you still use it."
issue: https://github.com/quenchworks/charts/issues/159
---

- **Upgrade these:** BookStack, Kanboard, Mealie, Umami, Dependency-Track and EMQX. The upgrade replaces the known password if it still works. A password that you chose stays. `helm status <release>` tells you which Secret has the new one.
- **Gotify: change it yourself.** The chart cannot replace the password of an existing install. If you still sign in with `admin` / `admin`, change it in Gotify today.
- **QuestDB 2.0 asks for a login.** Before, everybody who could reach it could read and write. Give your clients the user and password from the Secret, or set `auth.enabled=false`.
- **Dex 2.0 has no example user any more.** If you signed in with it, add your own user or connector first.
- **Bundled databases get their own password too,** in new installs of Coolify, Fider, Gitea, Harbor, Keycloak, Miniflux, PgBouncer, Pgpool-II, PostgREST, Rundeck, Temporal and Tyk. An upgrade keeps the password that your database has.
- **ProxySQL** generates the password of its monitor account. Create that account on your backends with it.
- **Temporal and Harbor:** a database or cache password is no longer in a ConfigMap, where more people can read it than in a Secret.
