---
title: "حاويات Istio الجانبية وتحديثات أمنية لـ Navidrome وntfy"
date: 2026-12-23
summary: "أصبح مخطط istiod (الإصدار 1.6.2026122300) قادرًا على حقن حاويات Envoy الجانبية: فعّل sidecarInjection.enabled=true، وثبّت مخطط istio-cni، وضع على مساحة الأسماء الوسم istio-injection=enabled. تستخدم الاتصالات بين أي اثنين من الـ pods لهما حاوية جانبية بروتوكول TLS المتبادل، ولا تحتاج الـ pods إلى صلاحيات root ولا إلى NET_ADMIN. الميزة معطّلة افتراضيًا. ويضيف مخطط istio-crds الجديد أنواع Istio الخاصة، مثل PeerAuthentication لرفض الاتصالات غير المشفّرة وAuthorizationPolicy لتحديد من يمكنه استدعاء ماذا. أُصلح أيضًا خطآن سابقان: لم يكن istiod يصبح جاهزًا في عنقود يحتوي على تعريفات Gateway API عندما تكون waypoints وgateways معطّلة، ولم يكن لتفعيلها لاحقًا أي أثر حتى إعادة تشغيل istiod. يصلح Navidrome 0.66.0 تسع ثغرات، اثنتان منها عاليتا الخطورة، ويصلح ntfy 2.39.0 ثغرتين، وكلا المخططين في الإصدار 1.2.2026122300. يحوّل Navidrome كل التواريخ في قاعدة بياناته عند أول تشغيل، لذا خذ نسخة احتياطية من وحدة تخزين البيانات قبل الترقية."
tags: [charts, security]
issue: https://github.com/quenchworks/charts/issues/102
---
