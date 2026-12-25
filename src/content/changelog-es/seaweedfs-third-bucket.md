---
title: "Corregido: un tercer bucket de SeaweedFS no podía guardar nada"
date: 2026-12-25
summary: "SeaweedFS guarda los datos en volúmenes y permite 10 si no se indica otra cosa. El primer bucket ocupa 7 y el segundo el resto, así que toda escritura en un tercero fallaba con InternalError. La imagen permite ahora 1000 volúmenes, que no ocupan disco hasta que se usan, y SeaweedFS sigue dejando de escribir antes de llenar el disco. Actualiza el chart seaweedfs; backup-stack, lakehouse-stack y kubeflow-pipelines reciben el arreglo con su próxima versión. Tus datos se quedan donde están, y si defines -volume.max se respeta tu valor."
tags: [images, charts]
issue: https://github.com/quenchworks/images/issues/335
---
