---
title: "Sidecars de Istio y actualizaciones de seguridad para Navidrome y ntfy"
date: 2026-12-23
summary: "El chart istiod (1.6.2026122300) ya puede inyectar sidecars de Envoy: activa sidecarInjection.enabled=true, instala el chart istio-cni y etiqueta un namespace con istio-injection=enabled. El tráfico entre dos pods con sidecar usa TLS mutuo, y los pods no necesitan root ni NET_ADMIN. Está desactivado por defecto. El nuevo chart istio-crds añade los tipos propios de Istio, como PeerAuthentication para rechazar el tráfico sin cifrar y AuthorizationPolicy para limitar quién puede llamar a qué. También corrige dos errores anteriores: istiod no llegaba a estar listo en un clúster con los CRD de Gateway API si los waypoints y los gateways estaban desactivados, y activarlos después no tenía efecto hasta reiniciar istiod. Navidrome 0.66.0 corrige nueve vulnerabilidades, dos de ellas de gravedad alta, y ntfy 2.39.0 corrige dos; ambos charts están en 1.2.2026122300. Navidrome convierte todas las fechas de su base de datos en el primer arranque, así que haz una copia de seguridad del volumen de datos antes de actualizar."
tags: [charts, security]
issue: https://github.com/quenchworks/charts/issues/102
---
