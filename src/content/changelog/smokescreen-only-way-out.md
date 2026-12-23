---
title: "Smokescreen: apps reach only the outside names you list"
date: 2026-12-23
summary: "Version 1.2 of our Smokescreen chart has two new settings. allowedDomains lists the outside names that apps may reach. onlyWayOut names the namespaces whose pods can leave the cluster only through the proxy, so an app cannot simply ignore it. It needs a network plugin that enforces NetworkPolicy, and name lookups still go through the cluster's DNS. We also fixed egressAcl, which refused every client without a TLS certificate."
tags: [charts, networking]
issue: https://github.com/quenchworks/charts/issues/120
---
