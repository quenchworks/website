---
title: "Corregido: actualizaciones de charts que una instalación nueva no mostraba"
date: 2026-12-23
summary: "Del 13 al 22 de diciembre muchos charts pasaron a una versión nueva de su aplicación solo con una prueba de instalación. Después tomamos 170 charts tal como estaban el 13 de diciembre e intentamos actualizar cada uno. Cuatro aplicaciones no volvieron a arrancar: Keycloak, SonarQube, Leantime y JupyterHub. Versiones corregidas: keycloak 1.4.2026122201, sonarqube 1.3.2026122201, leantime y jupyterhub 1.2.2026122201, y los stacks que los incluyen: identity-stack 1.6.2026122201, secrets-stack 1.7.2026122201 y ml-stack 1.8.2026122201. El chart de Matomo no arrancaba con su almacenamiento predeterminado; 1.3.2026122201 lo corrige. Meilisearch necesita upgradeDatabase=true, como indica su README. Después de actualizar SonarQube, abre /setup para iniciar la migración de la base de datos. Superar la prueba significa que el servidor arranca con sus datos antiguos, no que se haya probado cada función, así que haz antes una copia de seguridad. Sin probar: Matomo de 5 a 6, mesh-stack y los exporters de MongoDB y MySQL. También está disponible DocumentDB 1.3, con una prueba de actualización desde 0.114."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/101
---
