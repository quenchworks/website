---
title: "L7 waypoints for the Istio ambient mesh"
date: 2026-12-22
summary: "The istiod chart and mesh-stack can now run waypoints, the L7 half of Istio's ambient mode, on the catalog's istio-proxyv2 image. Create a Gateway of class istio-waypoint, label the namespace, and HTTPRoutes attached to a Service apply to traffic inside the mesh. It is on by default in mesh-stack and off by default in istiod, because it lets istiod create Deployments and Services in any namespace. The Gateway API CRDs must be installed first. The release gate requires a waypoint to route a GET and refuse a POST. Ingress gateways and sidecar injection are not included yet."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/99
---
