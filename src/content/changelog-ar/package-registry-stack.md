---
title: "package-registry-stack: سجلات خاصة لحزم npm وGo وPython وMaven"
date: 2026-12-23
summary: "يثبّت مخطط package-registry-stack الجديد (1.0.2026122300) برنامج Verdaccio لحزم npm، وAthens لوحدات Go، وpypiserver لحزم Python، وReposilite لحزم Maven. يمكنك إيقاف ما لا تحتاج إليه. يتطلب النشر كلمة مرور ينشئها كل سجل عند التثبيت، أما Athens فلا يوجد فيه تسجيل دخول. كل من يستطيع الوصول إلى سجل يستطيع القراءة منه، لذا قيّد من يصل إليه. يستخدم اختبار الإصدار عملاء npm وgo وpip وMaven الحقيقيين، ويتأكد من رفض كلمات المرور الخاطئة، ثم ينزّل كل حزمة من جديد بعد إعادة تشغيل السجلات الأربعة."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/110
---
