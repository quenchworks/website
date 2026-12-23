---
title: "APISIX Ingress Controller 2.3.0: read this before you upgrade"
date: 2026-12-23
summary: "The apisix-ingress-controller chart (1.1.2026122300) and apisix-hybrid-stack (1.7.2026122300) move to controller 2.3.0 with adc 0.33.1. Apply the new CRDs before the upgrade; the READMEs have the command. Your routes get new names in APISIX once. We tested the upgrade from 2.2.0: the route was renamed, not duplicated, and answered afterwards. Two limits remain: delete the GatewayClass before you uninstall, or the uninstall hangs, and plain Ingress still needs Gateway API support switched on."
tags: [charts, images]
action: true
issue: https://github.com/quenchworks/images/issues/342
---
