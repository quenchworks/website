---
title: "مخططات Capsule 0.16 و Contour 1.34 و Velero 1.19"
date: 2026-12-22
summary: "انتقلت خمسة مخططات إلى إصدارات جديدة من المصدر. يعالج Capsule 0.16.1 و Contour 1.34.0 معًا سبعة تنبيهات أمنية من المصدر. يشغّل Capsule الآن النسخ المتماثل في Deployment ثانٍ، ويثبت اختبار الإصدار أن مالك المستأجر لا يستطيع تعديل كائن منسوخ. يزيل Velero 1.19.0 دعم restic، لذا خذ نسخة احتياطية باستخدام kopia قبل الترقية. يطبّق Temporal 1.33.0 تحديث مخطط الرؤية عند بدء الـ pod. ويضيف مشغّل VictoriaMetrics 0.76.0 تعريف VMEstimator. لا يرقّي Helm تعريفات CRD، ويعطي كل README الأمر اللازم لتطبيقها أولًا."
tags: [charts]
action: true
issue: https://github.com/quenchworks/charts/issues/88
---
