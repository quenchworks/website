---
title: "batch-stack: una cola compartida para trabajos pesados"
date: 2026-12-23
summary: "El nuevo chart batch-stack (1.0.2026122300) da a cada equipo una cuota de CPU, memoria y GPU. Los Jobs, clústeres de Ray y entrenamientos que no caben esperan y empiezan solos cuando hay sitio. Un equipo puede tomar prestada la cuota que otros no usan; cuando su dueño la necesita, el trabajo prestado se detiene y vuelve a empezar más tarde. Combina Kueue, KubeRay y Kubeflow Trainer. El chart de Kueue ofrece ahora también los ajustes de su controlador en los valores."
tags: [charts, ai]
issue: https://github.com/quenchworks/charts/issues/123
---
