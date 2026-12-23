---
title: "15 charts tenían ajustes que los rompían o no hacían nada"
date: 2026-12-23
summary: "Generamos nuestros charts con todos los ajustes comunes que ofrecen. Traefik con extraArgs, Gitea con initContainers y Karakeep con extraEnvVars no se podían generar. Otros doce aceptaban un ajuste y lo ignoraban, sobre todo extraEnvVarsCM y extraEnvVarsSecret, que cargan variables de entorno desde un ConfigMap o un Secret. Los 15 están corregidos. Si ya usabas uno de estos ajustes, se aplicará con esta actualización, así que revisa antes su valor."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/119
---
