---
title: "limits-stack: corrige los límites de CPU, memoria y almacenamiento con un solo chart"
date: 2026-12-23
summary: "El nuevo chart limits-stack (1.0.2026122300) instala tres herramientas de QuenchWorks a la vez. Informan de los contenedores ralentizados por un límite de CPU (unthrottle), cerrados por falta de memoria (unoom) o desalojados por usar demasiado almacenamiento efímero (unevict). No cambian nada hasta que anotas una carga de trabajo; entonces quitan o suben el límite por ti. Cada una se puede desactivar. Su prueba también encontró un error en unoom y unevict: durante un despliegue lento, los pods que aún tenían el límite antiguo podían provocar una segunda subida innecesaria. unoom 1.1.2026122300 y unevict 1.0.2026122300 suben el límite una vez por cada falta real; sus charts son 1.1.2026122301 y 1.0.2026122300."
tags: [charts, tools]
issue: https://github.com/quenchworks/charts/issues/104
---
