---
date: 2026-12-29
title: "Appsmith: the usual SSH keys work for database tunnels"
tags: [images, security]
summary: "The Appsmith image no longer has the abandoned eddsa library, and database tunnels accept the keys that ssh-keygen makes."
issue: https://github.com/quenchworks/images/issues/343
---

- **An abandoned library is gone.** The eddsa library in Appsmith has a published vulnerability and no fixed version. We replaced the two libraries that needed it with newer releases, and the build stops if it ever comes back.
- **Tunnels accept OpenSSH keys.** A data source behind an SSH tunnel used to refuse a key in the format that `ssh-keygen` writes by default. Those keys work now, and the older format still does.
- **Tested against a real OpenSSH server,** and with Appsmith's own tests for tunnels and Git.
- **Upgrade the Appsmith chart** to get it. No setting changes.
