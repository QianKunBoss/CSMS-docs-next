---
title: User Operations
icon: user
---

# User Operations

ClassFire runs on a **four-level admin + student** model. This chapter splits daily operations into four sections by identity: System Admin, School Admin, Grade Admin, and Class Admin. Even where steps overlap, each role is written out fully so you only focus on your own.

> Not sure which level you are? Check the role matrix in [Roles & Permissions](/en-us/guide/roles.md).

::: warning Change your password on first login
When your account is created it uses a **system-generated initial password** (sent in your onboarding email). **Change it immediately after your first login**, before doing anything else — it's the first step in protecting your class and student data.
:::

---

## Operations by role

- [System Admin (Super Admin)](./user-super-admin.md) — school onboarding review, cross-school management, system settings, passwordless troubleshooting.
- [School Admin](./user-school-admin.md) — manage the school's grades / classes / teacher accounts, school statistics, issue school-scoped API credentials.
- [Grade Admin](./user-grade-admin.md) — manage the grade's classes, grade statistics, issue grade-scoped API credentials.
- [Class Admin (Homeroom Teacher)](./user-class-admin.md) — manage the class's students, score adjustments, seating chart, class statistics.

---

## Related docs

- Role model and scope logic → [Roles & Permissions](/en-us/guide/roles.md)
- Feature modules → [Features](/en-us/guide/features.md)
- Database organization → [Data Model](/en-us/guide/data-model.md)
- Third-party integration → [External Open API v1](/en-us/reference/api-v1.md)
