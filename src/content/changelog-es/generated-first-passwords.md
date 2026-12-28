---
title: "Los charts ya no empiezan con una contraseña conocida"
date: 2026-12-28
summary: "Algunas aplicaciones crean su primer administrador con una contraseña que aparece en su documentación. Ahora nuestros charts la generan. Actualiza BookStack, Kanboard, Mealie, Umami, Dependency-Track y EMQX: la actualización cambia la contraseña conocida si todavía funciona, y la que tú elegiste se queda. En Gotify cámbiala tú: el chart no puede hacerlo en una instalación existente. QuestDB 2.0 ahora pide iniciar sesión, así que da a tus clientes el usuario y la contraseña del Secret. Dex 2.0 ya no trae un usuario de ejemplo. Y la base de datos incluida recibe su propia contraseña en las instalaciones nuevas de Coolify, Fider, Gitea, Harbor, Keycloak, Miniflux, PgBouncer, Pgpool-II, PostgREST, Rundeck, Temporal y Tyk. En Temporal y Harbor, una contraseña de la base de datos o de la caché ya no está en un ConfigMap."
tags: [charts, security]
issue: https://github.com/quenchworks/charts/issues/159
---
