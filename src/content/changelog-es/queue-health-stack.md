---
title: "Nuevo: entérate cuando los mensajes se atascan"
date: 2026-12-25
summary: "queue-health-stack vigila los servidores Kafka, RabbitMQ y NATS JetStream que indiques. Te avisa cuando hay mensajes en espera y nadie los lee, cuando una cola supera el límite que elijas, cuando RabbitMQ frena a las apps que publican porque casi no queda disco o memoria, y cuando un servidor no responde. Puedes dejar fuera las colas de mensajes fallidos (dead-letter). Instala el stack en el namespace de los servidores, con metrics.enabled en true en el chart de RabbitMQ y networkPolicy.allowMonitoring en true en el de NATS. No avisa a nadie hasta que añadas tu Slack o correo."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/141
---
