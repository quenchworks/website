---
title: "Gateways de entrada y salida para Istio"
date: 2026-12-22
summary: "El chart istiod y mesh-stack dan ahora a cada Gateway de clase istio su propio Envoy, con la misma imagen istio-proxyv2 que usan los waypoints. Asocia HTTPRoutes desde cualquier namespace; el tráfico del gateway a un pod de la malla va con TLS mutuo bajo la identidad del propio gateway. Activado por defecto en mesh-stack y desactivado en istiod (gateway.enabled). Antes hay que instalar los CRD de Gateway API. La prueba de publicación envía HTTP y HTTPS desde fuera de la malla, espera un 404 para un host sin ruta y comprueba esa identidad en el registro de ztunnel. La inyección de sidecars aún no está incluida."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/100
---
