---
title: "15 charts had settings that broke them or did nothing"
date: 2026-12-23
summary: "We rendered our charts with every common setting they offer. Traefik with extraArgs, Gitea with initContainers and Karakeep with extraEnvVars did not render at all. Twelve more accepted a setting and ignored it, mostly extraEnvVarsCM and extraEnvVarsSecret, which load environment variables from a ConfigMap or a Secret. All 15 are fixed. If you set one of these before, it takes effect with this upgrade, so check its value first."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/119
---
