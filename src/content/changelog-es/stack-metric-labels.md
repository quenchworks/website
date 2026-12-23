---
title: "Corregido: los filtros de los paneles para objetos de Kubernetes en dos stacks"
date: 2026-12-23
summary: "En observability-stack y lgtm-stack, las métricas sobre pods, deployments y otros objetos de Kubernetes llevaban el namespace, el pod y el nodo del recolector que las publica. Los filtros por namespace y por nodo de los paneles incluidos no funcionaban con esas métricas, y buscar un pod por su nombre no daba resultados. Corregido en observability-stack 1.15.2026122301 y lgtm-stack 1.10.2026122300. Si tus propias consultas usan exported_namespace, exported_pod o exported_node, cámbialas por namespace, pod y node al actualizar. Las métricas guardadas antes de la actualización conservan los nombres antiguos."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/108
---
