---
date: 2026-12-23
title: "El registro de cambios, más fácil de seguir"
tags: [website, security]
summary: "Cada cambio es ahora una línea que se abre, agrupada por día y con un filtro. Una nueva página explica cómo leer un informe de seguridad."
---

- **Registro de cambios.** Filtra por charts, imágenes, seguridad o sitio web. Se marcan las entradas que te piden algo antes de actualizar. Cada entrada tiene su enlace.
- **Leer un informe de seguridad.** Una nueva página explica CVE, nota, digest, SBOM y VEX, y qué hacer con un CVE abierto. Las páginas de imagen la enlazan.
- **Páginas de imagen.** La página dice qué hacer cuando hay CVE abiertos, y cuándo un CVE descartado en un paquete sigue abierto por otro.
- **Usa tu propia imagen.** El formulario pide un digest o una etiqueta, deja fuera del comando los valores no válidos y rechaza el usuario root.
- **Valores del chart.** Un ajuste que va solo se muestra directamente, sin abrir nada. La página indica cuándo el chart genera la contraseña.
- **Corregido en la documentación.** Decía que los charts rechazan una etiqueta. Una etiqueta funciona para tu imagen si image.digest está vacío; sola, se ignora.
