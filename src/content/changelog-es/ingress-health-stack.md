---
title: "Nuevo: entérate cuando tus visitantes reciben errores"
date: 2026-12-25
summary: "ingress-health-stack encuentra por sí solo ingress-nginx, Traefik y Envoy Gateway en todos los namespaces y vigila cada sitio que hay detrás. Te avisa cuando más del 5% de las respuestas de un sitio son errores 5xx, cuando es lento, cuando un sitio con tráfico deja de recibir peticiones y cuando nginx rechaza su nueva configuración. Un panel muestra todos los sitios con sus peticiones, errores y tiempos de respuesta. Activa antes el recuento: controller.metrics.enabled=true en el chart de ingress-nginx y metrics.enabled=true en el de Traefik. No avisa a nadie hasta que añadas tu Slack o correo."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/142
---
