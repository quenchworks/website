---
title: "Corregido: Gitea y Forgejo rechazaban todos los git push"
date: 2026-12-22
summary: "Nuestras imágenes de Gitea y Forgejo no incluían herramientas de shell que necesitan los hooks de git, así que se rechazaba cada push y fallaba la creación de un repositorio con README. Gitness no podía crear ningún repositorio. Las tres imágenes están corregidas, y también los charts de Gitea, Forgejo y dev-platform-stack: actualiza a la versión más reciente. Las pruebas solo comprobaban que se abría la página web. Ahora crean un repositorio, lo clonan y hacen push. El mismo día, el chart de Gitea pasó a 28.5.0. Lee antes su README: Gitea 28 borra las ejecuciones de Actions de más de 400 días y bloquea los webhooks a direcciones privadas si no las permites. También sale Matomo 6.0.1, y su imagen ahora renueva los archivos de configuración propios de la versión, que una instalación actualizada conservaba de la versión anterior. KrakenD 3 necesita version 4 en su configuración, y Argo Workflows 4.1 necesita que apliques sus CRD antes de actualizar."
tags: [images, charts]
issue: https://github.com/quenchworks/images/issues/338
---
