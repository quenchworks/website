---
date: 2026-12-30
title: "smtp4dev 3.22: security fixes, and a new setting behind a proxy"
tags: [images, charts, security]
summary: "Update smtp4dev. Other websites could use your browser to delete captured mail or change settings."
issue: https://github.com/quenchworks/charts/issues/88
---

- **Update to chart 1.4.** Until now, another website could use your browser to send, change or delete mail in smtp4dev.
- **POP3 is stricter.** A person who signed in could open another mailbox without its password.
- **Behind a proxy that changes the `Host` header,** set `ServerOptions__PublicOrigin` to the address you open in the browser. The [chart's README](https://github.com/quenchworks/charts/tree/main/quench/smtp4dev#behind-a-proxy) shows how.
