---
date: 2026-12-29
title: "افحص smtp4dev لديك: ذكر ملف README إعدادًا خاطئًا"
tags: [charts, security]
summary: "ذكر ملف README لمخطط smtp4dev أن الإعداد ServerOptions__AuthenticationRequired يطلب كلمة مرور. وهو يحمي SMTP وIMAP وPOP3 فقط، وتبقى صفحة الويب التي تعرض كل الرسائل الملتقطة مفتوحة لمن يصل إليها. انتقل إلى المخطط 1.3.2026122900 أو أحدث، ثم اضبط أيضًا ServerOptions__WebAuthenticationRequired على true مع مستخدم. وكان فحص السلامة في المخططات الأقدم يفشل مع هذا الإعداد فيعيد Kubernetes تشغيل الـ Pod مرارًا. وأصلحنا الخلل نفسه في مخطط LubeLogger 1.0.2026122900."
issue: https://github.com/quenchworks/charts/issues/88
---
