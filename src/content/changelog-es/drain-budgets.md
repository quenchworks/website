---
title: "kubectl drain ya no espera para siempre"
date: 2026-12-25
summary: "Unos 180 charts retenían su único Pod en su nodo, así que vaciar el nodo o actualizar el clúster no terminaba nunca. Ahora un Pod puede dejar su nodo a la vez. Con una sola réplica, la app se detiene mientras se mueve; ejecuta dos o más para evitarlo. Si definiste minAvailable o maxUnavailable, nada cambia para ti. Actualiza con --reset-then-reuse-values y no con --reuse-values, que conserva el valor antiguo."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/138
---
