---
home: true
icon: home
title: Home
heroImage: /logo.png
heroText: ClassFire Docs
tagline: Class Score Management System · Official Documentation
actions:
  - text: Quick Start
    icon: rocket
    link: /en-us/quick-start/
    type: primary

  - text: GitHub Repository
    icon: github
    link: https://github.com/QianKunBoss/ClassFire

features:
  - title: Multi-school Hierarchy
    icon: school
    details: Four-level roles (super admin / school admin / grade admin / class admin) with physically isolated databases per school.

  - title: Real-time Score Tracking
    icon: star
    details: Live score adjustments with templates, revocation and a full audit trail.

  - title: Visual Seating Chart
    icon: chair
    details: Drag-and-drop seating layout editor with one-click generation and persistence.

  - title: Open API
    icon: code
    details: External v1 Open API (Bearer auth + fine-grained scopes) for third-party integration.

  - title: PWA
    icon: mobile
    details: Installable on desktop / home screen, offline static assets, always-live data requests.

  - title: Email Notifications
    icon: envelope
    details: Automatic onboarding result emails with editable SMTP / Resend templates.

copyright: false
footer: |
  Licensed under CC BY-NC-SA 4.0.
---

# Welcome to ClassFire

**ClassFire (ClassScoreManageSystem)** is a class conduct-score (comprehensive quality evaluation) management system for schools. Built on Nuxt 4 + Vue 3 + TypeScript + Drizzle ORM + PostgreSQL, it supports multi-school hierarchical management and real-time score tracking.

## What this documentation covers

<div class="vp-card-container">
  <VPCard
    title="Quick Start"
    desc="Onboard to the system, role-based user operations, and the QQ bot roadmap — get up and running in three steps."
    link="/en-us/quick-start/"
  />
  <VPCard
    title="Developer Docs"
    desc="Guide (introduction, roles, features, data model, deployment, FAQ) and API Reference (External Open API v1, Internal API)."
    link="/en-us/guide/"
  />
  <VPCard
    title="Changelog"
    desc="See what changed across ClassFire versions."
    link="/en-us/changelog.html"
  />
</div>

## Tech Stack

- **Framework**: Nuxt 4 + Vue 3 + TypeScript
- **Database**: PostgreSQL + Drizzle ORM (multi-tenant: main DB + per-school DB)
- **Styling**: Tailwind CSS 4
- **Auth**: Session + BCrypt
- **Charts**: Chart.js
- **PWA**: @vite-pwa/nuxt (Workbox)
- **Runtime**: Node.js ≥ 18

> This documentation corresponds to **ClassFire v0.3.2**. For a quick start, see [Quick Start](/en-us/quick-start/); for production deployment, see [Deployment](/en-us/guide/deploy.html); for third-party integration, see [External Open API v1](/en-us/reference/api-v1.html).
