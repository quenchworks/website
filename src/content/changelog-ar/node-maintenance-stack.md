---
title: "node-maintenance-stack: اكتشاف مشاكل العقد وإعادة تشغيلها بأمان"
date: 2026-12-23
summary: "يثبّت مخطط node-maintenance-stack الجديد (1.0.2026122300) ثلاث أدوات معًا. يُبلغ node-problem-detector عن مشاكل النواة وبيئة التشغيل في كل عقدة. ويُفرغ kured العقدة التي تطلب إعادة التشغيل ثم يعيد تشغيلها، عقدة واحدة في كل مرة. ثم يعيد descheduler الـ pods إليها. يجري اختبار الإصدار على cluster فيه عقدتا عمل، بأمر إعادة تشغيل لا يفعل شيئًا. يمكن لـ kured افتراضيًا إعادة التشغيل في أي ساعة، لذلك اضبط kured.rebootDays و kured.startTime و kured.endTime قبل استخدامه في الإنتاج."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/105
---
