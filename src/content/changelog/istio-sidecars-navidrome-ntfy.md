---
title: "Istio sidecars, and security updates for Navidrome and ntfy"
date: 2026-12-23
summary: "The istiod chart (1.6.2026122300) can now inject Envoy sidecars: set sidecarInjection.enabled=true, install the istio-cni chart and label a namespace istio-injection=enabled. Traffic between two pods with sidecars is mutual TLS, and the pods need no root and no NET_ADMIN. It is off by default. The new istio-crds chart adds Istio's own types, such as PeerAuthentication to refuse plain-text traffic and AuthorizationPolicy to limit who may call what. Two older bugs are fixed as well: istiod did not become ready on a cluster that has the Gateway API CRDs while waypoints and gateways were off, and turning those on later did nothing until istiod restarted. Navidrome 0.66.0 fixes nine vulnerabilities, two rated High, and ntfy 2.39.0 fixes two; both charts are at 1.2.2026122300. Navidrome converts all dates in its database on the first start, so back up the data volume before you upgrade."
tags: [charts, security]
issue: https://github.com/quenchworks/charts/issues/102
---
