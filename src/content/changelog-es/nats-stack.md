---
title: "nats-stack: NATS con gestión de streams y métricas en una sola instalación"
date: 2026-12-23
summary: "El nuevo chart nats-stack (1.0.2026122300) instala NATS con JetStream, un controlador que crea streams y consumidores a partir de recursos de Kubernetes, y un exportador para Prometheus, ya conectados entre sí. La prueba de publicación guarda un mensaje, reinicia el servidor y vuelve a leer el mensaje. Borrar un recurso Stream también borra sus mensajes en el servidor. El chart de NATS (1.2.2026122300) tiene un valor nuevo, networkPolicy.allowMonitoring: hasta ahora su NetworkPolicy también bloqueaba nuestro propio exportador de métricas. Está desactivado por defecto, y el stack lo activa."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/106
---
