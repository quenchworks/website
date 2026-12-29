---
date: 2026-12-29
title: "authentik 2026.11: configura la Base URL antes de actualizar"
tags: [charts]
summary: "authentik 2026.11 no arranca en una instancia ya configurada que no tenga Base URL. El chart 1.6.2026122901 añade el valor config.baseUrl; si lo dejas vacío, usa el primer host del Ingress. Usa esa versión y no la 1.6.2026122900. Si usas el acceso remoto (RAC), revisa los proveedores después de actualizar: los endpoints pasan a ser dispositivos y un proveedor puede llegar a más dispositivos que antes."
issue: https://github.com/quenchworks/charts/issues/88
---
