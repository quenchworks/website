---
date: 2026-12-30
title: "Zigbee2MQTT: lamps and sensors without the maker's cloud"
tags: [images, charts]
summary: "New image and chart. It connects Zigbee devices to MQTT, with a radio on the network or on a USB port."
issue: https://github.com/quenchworks/images/issues/375
---

- **[Image](https://quench-works.com/images/zigbee2mqtt/) and [chart](https://quench-works.com/charts/zigbee2mqtt/)** for Zigbee2MQTT 2.14.4. It works with our [Mosquitto chart](https://quench-works.com/charts/mosquitto/).
- **Closed from the start.** Upstream opens a setup page that anybody can use. Ours keeps it shut, makes a network key of its own on the first start, and the chart's web page asks for a token.
- **Radio on the network or on USB.** For a USB stick the container has to be privileged. A radio on the network does not need that.
- **Your devices stay paired.** The network key is on a volume, and an upgrade keeps it.
- **Tested without a real radio.** The tests simulate one: the program forms a network, reports to MQTT and has the same network after a restart. We did not test it with real Zigbee devices.
