---
title: "matrix-stack: team chat on Matrix in one install"
date: 2026-12-23
summary: "The new matrix-stack chart (1.0.2026122300) installs the Synapse homeserver, the Element web app and PostgreSQL, already connected. You set the server's public address once, and Element's settings are written from it. Nobody can sign up unless you allow it. The release test takes the address from the settings that Element serves, sends a message from one user to another, and reads it again after Synapse and PostgreSQL restart."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/109
---
