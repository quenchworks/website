---
title: "إصلاح: ترقية مخطط TimescaleDB"
date: 2026-12-22
summary: "نقل المخطط 1.2.2026122200 إصدار TimescaleDB من 2.30.2 إلى 2.32.3، لكن قاعدة البيانات التي أُنشئت بالإصدار القديم لا تستطيع تنفيذ الاستعلامات حتى يُحدَّث الامتداد فيها. الترقية لا تغيّر بياناتك. المخطط 1.2.2026122201 يحدّث الامتداد تلقائيًا بعد كل helm upgrade. لإصلاح قاعدة بيانات يدويًا، شغّل هذا الأمر أولًا في الجلسة: psql -X -d <database> -c \"ALTER EXTENSION timescaledb UPDATE\". إذا كنت تستخدم وضع التوافر العالي بدون auth.database فانتظر، لأن هذه الحالة لم تُختبر بعد. الإصدارات الجديدة اليوم: OpenLDAP 2.7 وGravitee 4.14 وDragonfly 2.2 وMastodon 5 وKuma 3. خذ نسخة احتياطية واقرأ ملف README لكل مخطط قبل الترقية."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/88
---
