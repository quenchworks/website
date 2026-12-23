---
title: "litellm: keys, teams and spend in PostgreSQL"
date: 2026-12-23
summary: "The litellm chart (1.6.2026122300) can now keep virtual keys, teams, budgets and spend in PostgreSQL. This option did not work before: with a database set, the proxy stopped at start, because the image lacked the tools for it. They are now in the image, so the pod downloads nothing. The release test creates a key, replaces the pod and uses the key again. There is no web admin page: the LiteLLM package that the image is built from does not contain it."
tags: [images, charts]
issue: https://github.com/quenchworks/images/issues/340
---
