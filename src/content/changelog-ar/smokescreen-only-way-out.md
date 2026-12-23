---
title: "Smokescreen: لا تصل التطبيقات إلا إلى الأسماء الخارجية التي تحددها"
date: 2026-12-23
summary: "يضيف الإصدار 1.2 من مخطط Smokescreen إعدادين جديدين. يحدد allowedDomains الأسماء الخارجية التي يجوز للتطبيقات الوصول إليها. ويحدد onlyWayOut مساحات الأسماء التي لا تخرج الـ pods فيها من العنقود إلا عبر الوكيل، فلا يستطيع التطبيق تجاهله. يحتاج ذلك إلى إضافة شبكة تطبّق NetworkPolicy، وتبقى استعلامات الأسماء تمر عبر DNS العنقود. وأصلحنا أيضًا egressAcl الذي كان يرفض كل عميل بلا شهادة TLS."
tags: [charts, networking]
issue: https://github.com/quenchworks/charts/issues/120
---
