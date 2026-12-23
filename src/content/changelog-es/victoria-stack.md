---
title: "victoria-stack: métricas y logs con VictoriaMetrics"
date: 2026-12-23
summary: "El nuevo chart victoria-stack (1.0.2026122300) instala en un solo paso las métricas y los logs de un clúster. VictoriaMetrics recoge las métricas del clúster, Vector envía los logs de cada pod a VictoriaLogs y Grafana trae cuatro paneles para las métricas. Sin operador y sin CRD. Los logs se buscan en la página propia de VictoriaLogs, porque Grafana necesita para ellos un plugin que nuestra imagen no contiene. La prueba de publicación escribe una línea desde un pod, la encuentra con el nombre de ese pod y la hora en que se escribió, y la vuelve a encontrar después de un reinicio."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/107
---
