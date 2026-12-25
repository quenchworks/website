---
title: "إصلاح: الحاوية الثالثة في SeaweedFS لم تكن تستطيع تخزين أي شيء"
date: 2026-12-25
summary: "يخزّن SeaweedFS البيانات في وحدات تخزين ويسمح بعشر منها ما لم تحدد غير ذلك. تأخذ الحاوية (bucket) الأولى سبعًا والثانية ما تبقى، فكانت كل كتابة إلى حاوية ثالثة تفشل بالخطأ InternalError. تسمح الصورة الآن بألف وحدة لا تشغل مساحة قبل استخدامها، ويظل SeaweedFS يوقف الكتابة قبل امتلاء القرص. حدّث مخطط seaweedfs، أما backup-stack وlakehouse-stack وkubeflow-pipelines فيصلها الإصلاح مع إصدارها القادم. تبقى بياناتك في مكانها، وإذا حددت -volume.max بنفسك فقيمتك هي المعتمدة."
tags: [images, charts]
issue: https://github.com/quenchworks/images/issues/335
---
