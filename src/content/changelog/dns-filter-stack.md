---
title: "dns-filter-stack: DNS without ads and without an outside resolver"
date: 2026-12-23
summary: "The new dns-filter-stack chart (1.0.2026122300) puts Blocky in front of Unbound. Blocky refuses about 92,000 ad, tracker and malware names, and Unbound looks everything else up from the root servers itself and checks DNSSEC signatures. Lookups are not logged. Our test found that Blocky still named a lookup in its log when it failed, so the chart switches that off too. Unbound asks without encryption, so your internet provider can still read the lookups. Serve your own network only: an open resolver gets abused."
tags: [charts, networking]
issue: https://github.com/quenchworks/charts/issues/116
---
