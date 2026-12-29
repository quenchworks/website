---
date: 2026-12-29
title: "13 charts create the first admin before the server gets traffic"
tags: [charts, security]
summary: "The first account was made only after the whole install was ready. In a stack with a slow part, a stranger could take the server first."
issue: https://github.com/quenchworks/charts/issues/168
---

- **What was wrong.** These charts made the first account, or replaced a default password, in a job that runs after the install. With `helm --wait` it runs only when every part is ready. In our test with Zipline and one slow part, the setup page was open to anybody for 84 seconds.
- **What changed.** The Pod does it itself, and gets no traffic before it is done.
- **The charts:** Audiobookshelf, Cloudreve, ConvertX, gonic, Jellyfin, Kavita, Komga, Kutt, PentAGI, SonarQube, Traccar, Trilium, Zipline.
- **Your password stays.** The charts leave an account alone that exists already, also when you changed its password in the app.
- **What to do.** Upgrade. If such a server was open to the internet while it was installed, look at its list of users: there should be nobody that you do not know.
