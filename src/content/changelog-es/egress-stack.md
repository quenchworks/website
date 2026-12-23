---
title: "egress-stack: ver y limitar lo que sale del clúster"
date: 2026-12-23
summary: "El nuevo chart egress-stack (1.0.2026122300) cierra los namespaces que indiques, de modo que sus pods solo llegan al exterior a través de un proxy. Un panel de Grafana muestra qué aplicación llamó a qué nombre y qué se rechazó, y una alerta avisa cuando se rechaza a menudo a una aplicación. Puedes instalarlo primero sin cerrar nada, para saber qué nombres usan tus aplicaciones. Combina Smokescreen, Vector, Loki y Grafana. Cerrar un namespace requiere un plugin de red que aplique NetworkPolicy."
tags: [charts, security]
issue: https://github.com/quenchworks/charts/issues/124
---
