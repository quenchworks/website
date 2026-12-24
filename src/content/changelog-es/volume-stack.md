---
title: "Nuevo: entérate antes de que se llene un volumen"
date: 2026-12-24
summary: "volume-stack mide todos los PersistentVolumes en uso y te avisa cuando queda menos del 10 % libre, cuando se llenará en menos de 4 días o cuando se agotan los inodos. Un panel los ordena por uso y muestra cuánto tiempo les queda. No ve los volúmenes hostPath ni local-path, porque Kubernetes no los mide. No avisa a nadie hasta que añadas tu Slack o correo; el README trae un ejemplo."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/133
---
