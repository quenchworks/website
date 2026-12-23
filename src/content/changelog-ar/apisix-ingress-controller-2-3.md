---
title: "APISIX Ingress Controller 2.3.0: اقرأ هذا قبل الترقية"
date: 2026-12-23
summary: "ينتقل المخططان apisix-ingress-controller (1.1.2026122300) وapisix-hybrid-stack (1.7.2026122300) إلى وحدة التحكم 2.3.0 مع adc 0.33.1. طبّق تعريفات CRD الجديدة قبل الترقية، وستجد الأمر في ملفات README. تحصل مساراتك على أسماء جديدة في APISIX مرة واحدة. اختبرنا الترقية من 2.2.0: تغيّر اسم المسار دون أن يتكرر، وظل يستجيب بعدها. يبقى قيدان: احذف GatewayClass قبل إلغاء التثبيت وإلا توقفت العملية، وما زال Ingress العادي يحتاج إلى تفعيل دعم Gateway API."
tags: [charts, images]
action: true
issue: https://github.com/quenchworks/images/issues/342
---
