---
title: "Corregido: Pi-hole no bloqueaba nada y las copias restic de VolSync fallaban"
date: 2026-12-25
summary: "A cuatro imágenes les faltaban herramientas GNU que sus propios scripts necesitan. Pi-hole no descargaba ninguna lista de bloqueo y aun así decía «Done»: actualiza y ejecuta una vez Update Gravity en el menú Tools. En VolSync fallaban todas las copias con restic, y una restauración con restoreAsOf no recuperaba nada pero decía que había ido bien: actualiza y comprueba que aparece una copia nueva. Las copias con rsync-tls funcionaban. También se han corregido la limpieza diaria de Apprise API y los scripts de certificados de la imagen de Wazuh indexer. Nuestras pruebas arrancaban las apps sin ejecutar estos scripts; ahora Pi-hole y VolSync se prueban con una lista y una copia reales."
tags: [images, charts]
issue: https://github.com/quenchworks/images/issues/335
---
