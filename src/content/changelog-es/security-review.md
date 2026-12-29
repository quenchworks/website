---
date: 2026-12-29
title: "Revisamos nuestro propio trabajo: flujos de compilación, scripts de arranque e inicio de sesión"
tags: [images, charts]
summary: "El control de CVE encuentra vulnerabilidades conocidas en los paquetes, pero no un flujo de compilación débil ni una página de inicio de sesión abierta. Por eso revisamos nuestros flujos, scripts de arranque y charts. En Backrest, Dockge y Zoraxy el primer visitante ya no se convierte en administrador: el chart crea la cuenta al instalar. La imagen de ClickHouse sin contraseña ya no acepta conexiones de la red, solo desde el propio contenedor. Y solo el trabajo que firma la imagen puede pedir una identidad de firma."
issue: https://github.com/quenchworks/images/issues/353
---
