---
title: "Istio ingress and egress gateways"
date: 2026-12-22
summary: "The istiod chart and mesh-stack now give every Gateway of class istio its own Envoy, on the same istio-proxyv2 image as the waypoints. Attach HTTPRoutes from any namespace; traffic from the gateway to a meshed pod is mutual TLS under the gateway's own identity. On by default in mesh-stack, off in istiod (gateway.enabled). Install the Gateway API CRDs first. The release gate sends HTTP and HTTPS in from outside the mesh, expects a 404 for a host with no route, and checks that identity in ztunnel's log. Sidecar injection is not covered yet."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/100
---
