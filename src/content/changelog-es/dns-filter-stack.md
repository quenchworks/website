---
title: "dns-filter-stack: DNS sin anuncios y sin un servidor DNS externo"
date: 2026-12-23
summary: "El nuevo chart dns-filter-stack (1.0.2026122300) pone Blocky delante de Unbound. Blocky rechaza unos 92.000 nombres de anuncios, rastreadores y malware, y Unbound busca todo lo demás por su cuenta desde los servidores raíz y comprueba las firmas DNSSEC. Las consultas no se registran. Nuestra prueba descubrió que Blocky aún escribía en su registro el nombre de una consulta fallida, así que el chart también desactiva eso. Unbound pregunta sin cifrar, por lo que tu proveedor de internet todavía puede leer las consultas. Sirve solo a tu propia red: un servidor DNS abierto acaba siendo objeto de abusos."
tags: [charts, networking]
issue: https://github.com/quenchworks/charts/issues/116
---
