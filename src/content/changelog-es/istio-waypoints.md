---
title: "Waypoints L7 para la malla ambient de Istio"
date: 2026-12-22
summary: "El chart istiod y mesh-stack ya pueden ejecutar waypoints, la parte L7 del modo ambient de Istio, con la imagen istio-proxyv2 del catálogo. Crea un Gateway de clase istio-waypoint, etiqueta el namespace y los HTTPRoute asociados a un Service se aplican al tráfico dentro de la malla. Está activado por defecto en mesh-stack y desactivado en istiod, porque permite a istiod crear Deployments y Services en cualquier namespace. Antes hay que instalar los CRD de Gateway API. La prueba de publicación exige que un waypoint enrute un GET y rechace un POST. Los gateways de entrada y la inyección de sidecars aún no están incluidos."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/99
---
