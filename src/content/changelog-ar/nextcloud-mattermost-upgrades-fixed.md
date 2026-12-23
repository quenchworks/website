---
title: "تم الإصلاح: ترقية مخططي Nextcloud و Mattermost"
date: 2026-12-22
summary: "لم تكن ترقية هذين المخططين تعمل. بقي Nextcloud على رسالة «يلزم التحديث» لأن المخطط لم يشغّل ترقية قاعدة البيانات أبدًا. ورفض Mattermost الأمر helm upgrade بخطأ يخص volumeClaimTemplates. الإصداران الجديدان يصلحان المشكلتين، وللتثبيتات الحالية أيضًا: خذ نسخة احتياطية ثم رقِّ. إذا كنت تنشر Mattermost عبر Argo CD فاقرأ ملف README للمخطط أولًا، لأنه يحتاج إلى خطوة إضافية. اختبارات الإصدار تثبّت الآن المخطط المنشور، وتكتب بيانات، ثم ترقّيه وتقرأ البيانات من جديد. الإصدارات الجديدة اليوم: Nextcloud 35 و Mattermost 12 و Koel 10 و Tyk 5.17 و Glances 5. اقرأ README كل مخطط قبل الترقية: يحتاج Mattermost 12 إلى PostgreSQL 15 أو أحدث، وانتقلت واجهة Glances البرمجية إلى ‎/api/5."
tags: [charts]
action: true
issue: https://github.com/quenchworks/charts/issues/88
---
