---
title: "Vault, Flux, Harbor, Traefik y los stacks de observabilidad en sus versiones más recientes"
date: 2026-12-22
summary: "Más charts pasan a las versiones más recientes de upstream, entre ellos Vault 2.2.3, Flux 2.10.2, Harbor 2.16.0, SPIRE 1.17.0, Tekton 1.19.0, Strimzi 1.4.0 con Kafka 4.4.0 y Traefik 3.8.3. NGINX Gateway Fabric 2.9.2 corrige cinco CVE y necesita Gateway API 1.7, así que actualiza antes el chart gateway-api-crds. Meilisearch 1.60 se niega a abrir una base de datos de una versión anterior: pon upgradeDatabase en true para esa actualización y haz antes una instantánea. Flux ya no recibe el permiso para la identidad de nube por objeto salvo que actives objectLevelIdentity.enabled. Los stacks de logging, tracing, observability y LGTM usan Vector 0.64, OpenTelemetry Collector 0.167 y kube-state-metrics 2.21. El README de cada chart indica qué hacer antes de actualizar. MediaWiki 1.47.1 incluye varias correcciones de seguridad de upstream, y el chart actualiza el esquema de la base de datos por ti."
tags: [charts]
action: true
issue: https://github.com/quenchworks/charts/issues/88
---
