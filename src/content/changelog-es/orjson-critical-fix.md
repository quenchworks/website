---
title: "Vulnerabilidad crítica de orjson corregida en ocho imágenes"
date: 2026-12-23
summary: "orjson, una biblioteca JSON para Python, tiene una vulnerabilidad crítica (CVE-2026-120506) y ninguna versión corregida. Checkov, Emissary, Garak, Immich machine learning, Karapace, Langflow, Mealie y vLLM usan ahora meteorjson, un fork con las correcciones de los investigadores que informaron de los fallos. Actualiza estas imágenes, o sus charts si los usas. meteorjson 3.13.0 tiene tres avisos propios de gravedad media, corregidos pero aún sin publicar; pasaremos a su próxima versión cuando salga. El catálogo de vLLM ya no incluye la 0.34.0, así que usa la 0.35.0."
tags: [images, charts, security]
issue: https://github.com/quenchworks/images/issues/339
---
