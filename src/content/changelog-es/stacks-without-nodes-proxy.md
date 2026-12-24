---
title: "Seguridad: cuatro stacks de monitorización con menos permisos"
date: 2026-12-24
summary: "observability-stack, lgtm-stack, victoria-stack y cost-stack ya no tienen el permiso nodes/proxy, que también permitía ejecutar comandos en cualquier Pod. Ahora leen las métricas de cada nodo directamente, por el puerto 10250. Si usas tu propia configuración de Prometheus en cost-stack u observability-stack, copia los nuevos jobs de los nodos desde el values.yaml del chart: los antiguos reciben un error 403."
tags: [charts, security]
issue: https://github.com/quenchworks/charts/issues/134
---
