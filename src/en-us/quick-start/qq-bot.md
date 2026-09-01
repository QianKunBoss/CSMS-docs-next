---
title: QQ Bot Integration
icon: robot
---

# QQ Bot Integration

::: info Coming soon
CSMS **QQ bot integration** currently has **no schedule and no plan**. This page is a placeholder and vision note only. When the feature officially lands, this document will be updated with the full integration flow, configuration options, and examples.
:::

## What we plan to support

The following are **directional ideas only**, not implemented commitments — everything is subject to the future official documentation:

- **Group message notifications**: school announcements, score changes, and ranking updates pushed proactively via a QQ group bot.
- **Score queries**: query a student's conduct score and ranking in a QQ group via commands (e.g. `score @ZhangSan`).
- **Check-in / reminders**: scheduled reminders and anomaly alerts based on statistics and seating data.
- **Self-service onboarding guide**: collect school / grade / class onboarding info through bot conversations.

## What you can do now

- Complete system onboarding via [Apply for Onboarding](./apply.md) and start daily management using the steps in [User Operations](./user-ops.md) for your role.
- For automation, explore the [External Open API v1](/en-us/reference/api-v1.md) now — it already provides stable endpoints for scores, students, and structure, and can replace the bot for most system integrations.

## How to stay updated

- Check the [Changelog](/en-us/changelog.md) for version changes.
- Join the QQ group **1074247379** for first-hand announcements.
- Watch the source repository [QianKunBoss/ClassScoreManageSystem](https://github.com/QianKunBoss/ClassScoreManageSystem).

> Once QQ bot integration officially ships, this page will be replaced with a complete guide (create the bot, configure callbacks, permission scope, message templates, and example commands).
