---
title: "Smokescreen: las apps solo llegan a los nombres externos que indiques"
date: 2026-12-23
summary: "La versión 1.2 de nuestro chart de Smokescreen trae dos ajustes nuevos. allowedDomains enumera los nombres externos a los que pueden llegar las apps. onlyWayOut indica los namespaces cuyos pods solo pueden salir del clúster a través del proxy, así que una app no puede ignorarlo sin más. Requiere un plugin de red que aplique NetworkPolicy, y las consultas de nombres siguen pasando por el DNS del clúster. También corregimos egressAcl, que rechazaba a todo cliente sin certificado TLS."
tags: [charts, networking]
issue: https://github.com/quenchworks/charts/issues/120
---
