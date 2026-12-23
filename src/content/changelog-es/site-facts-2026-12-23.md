---
date: 2026-12-23
title: "Datos corregidos y guías de construcción probadas"
tags: [website]
summary: "Varias afirmaciones de este sitio eran incorrectas. Están corregidas, y ahora la mayoría se comprueban al construir."
---
- **Digests de imagen.** El comando de descarga fijado en algunas páginas mostraba el digest de una imagen auxiliar o de una versión anterior. Cada página de versión muestra ahora el suyo.
- **Usuarios.** Las páginas decían que toda imagen se ejecuta con el uid 1001. Ahora muestran el usuario configurado en la imagen. Unas pocas que gestionan el host se ejecutan como root, y lo indican.
- **Recuento de CVE.** Un CVE contaba una vez por cada archivo que llevaba el paquete. Ahora cuenta una vez por imagen, desde el próximo análisis nocturno. Las notas no cambian.
- **Las versiones anteriores de los charts** ya no muestran la nota de la más reciente.
- **Guías de construcción.** Los Dockerfiles de Node, Python, PHP, Rust y otros lenguajes llamaban a herramientas que las imágenes no tienen. Se reescribieron todos, y se construyen y ejecutan con una aplicación de ejemplo sobre las imágenes publicadas. La página de npm necesita una corrección de la imagen de Node que aún se está publicando.
- **Valores de los charts.** Cada página de chart lista todos los ajustes con su valor por defecto. La guía de Bitnami nombraba mal la clave de almacenamiento de las bases de datos.
- **Documentación.** Los números de versión salen del catálogo, los enlaces van subrayados y las páginas largas tienen un índice.
