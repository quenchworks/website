---
date: 2026-12-30
title: "go2rtc: your cameras in every browser and recorder"
tags: [images, charts]
summary: "New image and chart. It turns RTSP, WebRTC and other camera streams into one another, with a password from the first start."
issue: https://github.com/quenchworks/images/issues/362
---

- **[Image](https://quench-works.com/images/go2rtc/) and [chart](https://quench-works.com/charts/go2rtc/)** for go2rtc 1.11.0, with ffmpeg for the formats that a browser cannot play.
- **A password from the first start** on the web page, the API and RTSP. go2rtc itself leaves all three open, and its API can start any program on the server.
- **ffmpeg is the only program it may start.** Somebody with the password cannot change that on the web page of the chart.
- **Tested with real video.** The release test reads a stream as JPEG and RTSP, sends it to a second server over WebRTC, and repeats the picture and RTSP checks after a restart, an upgrade to TLS and a new install.
- **Not included:** drivers for hardware video, HomeKit and camera discovery in a cluster.
