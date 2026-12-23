---
title: "waf-stack: a web application firewall in front of your app"
date: 2026-12-23
summary: "The new waf-stack chart (1.0.2026122300) puts HAProxy and Coraza, with the OWASP Core Rule Set, in front of an HTTP service in your cluster. Start with detect mode, read the log, then switch to block with one setting. Our test found that an attack behind 200 KB of padding got through unchecked, so in block mode the chart now refuses requests over 48000 bytes. That includes file uploads, and a setting lets them pass. Only requests are checked, and anything that can reach your app directly skips the firewall."
tags: [charts, security]
issue: https://github.com/quenchworks/charts/issues/115
---
