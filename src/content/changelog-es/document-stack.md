---
title: "Nuevo stack: Paperless-ngx con inicio de sesión único"
date: 2026-12-28
summary: "Paperless-ngx para los documentos escaneados y Keycloak para iniciar sesión, conectados con una sola instalación. Los grupos de Keycloak deciden en cada inicio de sesión: quien está en paperless-admins es administrador, y quien sale del grupo deja de serlo la próxima vez que entra. La página solo ofrece Keycloak; el administrador local sigue sirviendo para la API y para /admin/ si Keycloak no responde. El chart de Paperless-ngx 1.8.2026122800 también corrige dos fallos: con PAPERLESS_URL definida, el Pod se reiniciaba una y otra vez porque Paperless-ngx rechazaba la comprobación de estado, y no se podían importar archivos de texto. Además, la imagen ahora lee documentos escaneados en árabe, francés, alemán, italiano y español. Recomendamos actualizar."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/155
---
