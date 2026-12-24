---
date: 2026-12-25
title: "New: know when visitors get errors"
tags: [charts]
summary: "ingress-health-stack finds your ingress-nginx, Traefik and Envoy Gateway by itself and warns you when a site fails, is slow or has lost its visitors."
issue: https://github.com/quenchworks/charts/issues/142
---

- **Nothing to list by hand.** It finds the gateways in every namespace, from our charts or from upstream's, and watches every site behind them.
- **It names the site that fails.** More than 5% of the answers are 5xx errors: you get an alert with the host or route.
- **It notices slow sites.** One answer in 20 takes longer than 2 seconds. You choose the limits.
- **It notices silence.** A site that nobody can reach raises no errors. If a busy site gets no request for 10 minutes, look at DNS, the certificate and the load balancer.
- **It tells you when nginx refuses its new configuration.** The old one keeps running, so it is easy to miss.
- **One dashboard** lists every site with its requests, errors and answer times.
- **Turn the counts on first:** `controller.metrics.enabled=true` in our ingress-nginx chart (new in 1.3), `metrics.enabled=true` in Traefik (new in 1.4). Envoy Gateway counts by default.
- **Add your Slack or e-mail address.** Nobody is told until you do. The README has an example.
