---
title: "package-registry-stack: registros privados para npm, Go, Python y Maven"
date: 2026-12-23
summary: "El nuevo chart package-registry-stack (1.0.2026122300) instala Verdaccio para npm, Athens para módulos de Go, pypiserver para Python y Reposilite para Maven. Puedes desactivar los que no necesites. Para publicar hace falta una contraseña, que cada registro genera al instalarse; Athens no tiene inicio de sesión. Quien pueda conectarse a un registro puede leer de él, así que limita quién tiene acceso. La prueba de publicación usa los clientes reales de npm, go, pip y Maven, comprueba que se rechazan las contraseñas incorrectas y vuelve a descargar cada paquete después de reiniciar los cuatro registros."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/110
---
