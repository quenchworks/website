---
date: 2026-12-28
title: "Nuevo stack: Gitea con inicio de sesión único"
tags: [charts]
summary: "Código, revisiones, incidencias y paquetes en Gitea, y Keycloak para iniciar sesión, conectados con una sola instalación. Los grupos de Keycloak deciden quién administra y pueden llenar los equipos de Gitea en el siguiente inicio de sesión. No hay contraseñas en Gitea: git y la API solo aceptan tokens. Si Keycloak está caído nadie puede iniciar sesión, pero git sigue funcionando con tokens. Cuando alguien se va, bloquea también su cuenta en Gitea: si no, una sesión abierta, los tokens y las claves SSH siguen funcionando. Y el chart de Gitea por sí solo ya acepta cualquier proveedor OpenID Connect con el ajuste oauth, y usa Gitea 29."
issue: https://github.com/quenchworks/charts/issues/161
---
