---
date: 2026-12-28
title: "New: know when a secret stops syncing"
tags: [charts]
summary: "secrets-health-stack tells you when External Secrets or Sealed Secrets fail, before an app breaks on an old password."
issue: https://github.com/quenchworks/charts/issues/150
---

- **When a secret stops syncing, nothing breaks at first.** The app runs on with the old password, and fails days later when that password is changed. This stack tells you on the same day.
- **It finds External Secrets and Sealed Secrets by itself,** in any namespace, and works with one of them alone.
- **It tells you** when a secret does not sync, a store cannot be used, a push fails, a sealed secret cannot be opened, or a controller is down.
- **It cannot read a Secret.** It sees names, never values.
- **We broke each of these for real to test it.** The healthy secrets beside them stayed quiet.
- **Add your Slack or e-mail address.** Nobody is told until you do. The README has an example.
