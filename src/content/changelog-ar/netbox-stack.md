---
date: 2026-12-29
title: "حزمة جديدة: NetBox بتسجيل دخول موحّد، وإصلاح مكتبة JSON في سبع صور"
tags: [charts, images, security]
summary: "سجّل شبكاتك وعناوينك وخزائن الخوادم والأجهزة في NetBox، ومعه Keycloak لتسجيل الدخول، متصلان بعد تثبيت واحد. تكون أنت مديرًا في NetBox، ولا يقرأ الشخص الجديد شيئًا حتى تمنح مجموعته الصلاحية. وأُصلحت الثغرة CVE-2026-9563 في مكتبة Parsson ضمن صور Keycloak 26.7 وOpenSearch وGraylog وDataHub الثلاث وWazuh indexer. أما LibreSpeed 1.1.7 فلم يعد يثق بأي وكيل افتراضيًا: إن كان خلف Ingress فاضبط trustedProxies على نطاق عناوين الـ Pods، وإلا ظهر كل زائر بعنوان الـ Ingress."
issue: https://github.com/quenchworks/charts/issues/171
---
