---
date: 2026-12-29
title: "Check your smtp4dev: our README named the wrong setting"
tags: [charts, security]
summary: "Our smtp4dev README said that ServerOptions__AuthenticationRequired asks for a password. It does so for SMTP, IMAP and POP3, but the web page with every captured mail stays open. Set ServerOptions__WebAuthenticationRequired too, with chart 1.3.2026122900 or newer."
issue: https://github.com/quenchworks/charts/issues/88
---

- **Who is affected:** you followed our README, and other people can reach the web page of your smtp4dev. They can read every captured mail without a password.
- **What to do:** move to chart 1.3.2026122900 or newer first, then set `ServerOptions__WebAuthenticationRequired` and `ServerOptions__AuthenticationRequired` to `"true"`, with a user. The [README](https://quench-works.com/charts/smtp4dev/) has the lines to copy.
- **Why the newer chart:** with the right setting, the health check of older charts got the answer 401, so Kubernetes restarted the Pod again and again. The check now looks at the port.
- **LubeLogger had the same health check fault.** Chart 1.0.2026122900 keeps running when you switch the sign-in on in Settings.
- The release tests of both charts now switch the sign-in on, check that a stranger gets nothing, and check that the Pod does not restart.
