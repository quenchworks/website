---
title: "Chart de Longhorn 1.13 y una corrección en sus imágenes"
date: 2026-12-22
summary: "Longhorn ya tiene un chart que funciona por completo con imágenes del catálogo: almacenamiento de bloques replicado con snapshots, copias de seguridad en S3 o NFS y volúmenes ReadWriteMany sobre NFSv4. Al escribir su prueba de publicación en un nodo real vimos que a nuestras imágenes longhorn-manager y longhorn-share-manager les faltaban blkid y otras herramientas de sistemas de archivos, así que los volúmenes se conectaban pero nunca se montaban. Ambas están reconstruidas; si descargaste alguna antes del 2026-12-22, descárgala de nuevo. La prueba escribe y relee volúmenes ReadWriteOnce y ReadWriteMany, amplía uno mientras está montado, genera un paquete de soporte, actualiza y desinstala. La prueba aún no cubre las copias de seguridad, y solo se admite el motor de datos V1."
tags: [charts, images]
issue: https://github.com/quenchworks/charts/issues/98
---
