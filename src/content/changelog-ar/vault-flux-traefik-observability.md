---
title: "Vault و Flux و Harbor و Traefik وحزم المراقبة على أحدث إصداراتها"
date: 2026-12-22
summary: "انتقلت مخططات أخرى إلى أحدث إصدارات المصدر، منها Vault 2.2.3 و Flux 2.10.2 و Harbor 2.16.0 و SPIRE 1.17.0 و Tekton 1.19.0 و Strimzi 1.4.0 مع Kafka 4.4.0 و Traefik 3.8.3. يعالج NGINX Gateway Fabric 2.9.2 خمس ثغرات CVE ويحتاج إلى Gateway API 1.7، لذا رقِّ مخطط gateway-api-crds أولًا. يرفض Meilisearch 1.60 فتح قاعدة بيانات من إصدار أقدم: اضبط upgradeDatabase على true لهذه الترقية، وخذ لقطة قبلها. لم يعد Flux يحصل على إذن الهوية السحابية لكل كائن إلا إذا فعّلت objectLevelIdentity.enabled. تعمل حزم logging و tracing و observability و LGTM الآن على Vector 0.64 و OpenTelemetry Collector 0.167 و kube-state-metrics 2.21. يوضح README كل مخطط ما يجب فعله قبل الترقية. يتضمن MediaWiki 1.47.1 مجموعة من الإصلاحات الأمنية من المصدر، ويحدّث المخطط قاعدة البيانات تلقائيًا."
tags: [charts]
action: true
issue: https://github.com/quenchworks/charts/issues/88
---
