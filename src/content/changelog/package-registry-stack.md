---
title: "package-registry-stack: private registries for npm, Go, Python and Maven"
date: 2026-12-23
summary: "The new package-registry-stack chart (1.0.2026122300) installs Verdaccio for npm, Athens for Go modules, pypiserver for Python and Reposilite for Maven. You can turn off the ones you do not need. Publishing needs a password, which each registry makes at install; Athens has no login. Anyone who can reach a registry can read from it, so limit who gets in. The release test uses the real npm, go, pip and Maven clients, refuses wrong passwords, and fetches every package again after all four registries restart."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/110
---
