---
title: "node-maintenance-stack: detecta problemas en los nodos y los reinicia con seguridad"
date: 2026-12-23
summary: "El nuevo chart node-maintenance-stack (1.0.2026122300) instala tres herramientas juntas. node-problem-detector informa de los problemas del kernel y del runtime en cada nodo. kured vacía y reinicia el nodo que pide un reinicio, de uno en uno. Después, descheduler vuelve a llevar pods a ese nodo. La prueba de publicación lo ejecuta en un clúster con dos workers, con un comando de reinicio que no hace nada. Por defecto kured puede reiniciar a cualquier hora, así que define kured.rebootDays, kured.startTime y kured.endTime antes de usarlo en producción."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/105
---
