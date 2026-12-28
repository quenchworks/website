---
date: 2026-12-29
title: "Actualiza Fider: la 0.43.0 es una versión de seguridad"
tags: [charts, security]
summary: "En la 0.42.0, una sola petición sin iniciar sesión podía detener el servidor (GHSA-7xj9-wgwp-hr37). Actualiza el chart de Fider a la 1.2 para recibir la versión corregida. Ya no compilamos la 0.42.0, porque no tiene corrección en su propia línea. Un JWT_SECRET copiado de los ejemplos de la documentación de Fider ya no sirve: el chart genera el suyo, así que solo te afecta si lo pusiste tú, y uno nuevo cierra la sesión de todos. La actualización cambia la base de datos en el primer arranque; haz antes una copia de seguridad."
issue: https://github.com/quenchworks/charts/issues/88
---
