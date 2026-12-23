---
title: "nats-stack: خادم NATS مع إدارة الـ streams والمقاييس في تثبيت واحد"
date: 2026-12-23
summary: "يثبّت مخطط nats-stack الجديد (1.0.2026122300) خادم NATS مع JetStream، ومتحكّمًا ينشئ الـ streams والـ consumers من موارد Kubernetes، ومُصدِّر مقاييس لـ Prometheus، وكلها موصولة ببعضها. يحفظ اختبار الإصدار رسالة ثم يعيد تشغيل الخادم ثم يقرأ الرسالة من جديد. حذف مورد Stream يحذف رسائله من الخادم أيضًا. وفي مخطط NATS (1.2.2026122300) قيمة جديدة هي networkPolicy.allowMonitoring، فقد كانت الـ NetworkPolicy تمنع حتى الآن مُصدِّر المقاييس الخاص بنا أيضًا. القيمة معطّلة افتراضيًا، ويفعّلها nats-stack."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/106
---
