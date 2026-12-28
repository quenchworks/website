---
date: 2026-12-29
title: "Appsmith: las claves SSH habituales ya funcionan en los túneles a bases de datos"
tags: [images, security]
summary: "La imagen de Appsmith ya no incluye la biblioteca abandonada eddsa, que tiene una vulnerabilidad publicada y ninguna versión corregida. Cambiamos las dos bibliotecas que la necesitaban por versiones más nuevas, y la compilación se detiene si alguna vez vuelve. Además, una fuente de datos detrás de un túnel SSH rechazaba las claves en el formato que ssh-keygen escribe por defecto. Ahora funcionan, y el formato anterior también. Lo probamos con un servidor OpenSSH real y con las propias pruebas de Appsmith. Actualiza el chart de Appsmith para recibirlo; no cambia ningún ajuste."
issue: https://github.com/quenchworks/images/issues/343
---
