---
date: 2026-12-29
title: "حزمة جديدة: Semaphore بتسجيل دخول موحّد، وإصلاح لمهام Bash وOpenTofu"
tags: [charts, images]
summary: "شغّل Ansible وOpenTofu والسكربتات من المتصفح في Semaphore، ومعه Keycloak لتسجيل الدخول، متصلان بعد تثبيت واحد. تكون أنت من مديري Semaphore، ولا يرى الشخص الجديد أي مشروع حتى تضيفه إليه. إن كنت تستخدم Semaphore من عندنا فحدّثه إلى الإصدار 1.3 من الـ chart: كانت قوالب Bash وOpenTofu تفشل لأن الصورة لم تتضمن البرنامجين، وكان تشغيل Ansible على ‎localhost يفشل لأن المجلد الرئيسي كان للقراءة فقط. لا تتضمن الصورة برنامج Terraform لأن رخصته ليست مفتوحة المصدر، فاختر قالب OpenTofu بدلًا منه."
issue: https://github.com/quenchworks/charts/issues/170
---
