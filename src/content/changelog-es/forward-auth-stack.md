---
title: "forward-auth-stack: un inicio de sesión para las apps que no tienen"
date: 2026-12-23
summary: "El nuevo chart forward-auth-stack (1.0.2026122300) pone un inicio de sesión, y un segundo factor si lo quieres, delante de las apps que no tienen uno propio. Traefik consulta a Authelia en cada petición a una app que lleve una anotación, y una app sin esa anotación sigue abierta. No hay ningún usuario por defecto: creas los usuarios en un Secret antes de instalar. Si Authelia no responde, las apps protegidas quedan cerradas. Al crearlo vimos que cualquier opción adicional impedía generar nuestro chart de Traefik, y la versión 1.3.2026122300 lo corrige."
tags: [charts, security]
issue: https://github.com/quenchworks/charts/issues/118
---
