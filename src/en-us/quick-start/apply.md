---
title: Apply for Onboarding
icon: school
---

# Apply for Onboarding

CSMS uses a **multi-tenant, hierarchical** architecture: every school has its own isolated database, and schools, grades, and classes nest level by level. "Onboarding" is therefore not a single form but a **top-down, level-by-level creation** process:

- A **school** is reviewed and created by the **super admin**;
- A **grade** is created by the **school admin** under that school;
- A **class** is created by the **grade admin** under that grade;
- **Students / class users** are imported by the **class admin**.

The full onboarding chain is shown below:

```mermaid
flowchart TD
  A[School submits onboarding request to platform] --> B{Super admin review}
  B -- Approved --> C[Create school and generate school admin account]
  B -- Rejected --> Z[Email applicant, process ends]
  C --> C1[Send onboarding result email<br/>with account, initial password, school ID]
  C1 --> D[School admin logs in]
  D --> E[Create grade in Grade Management<br/>assign a grade admin]
  E --> F[Grade admin logs in]
  F --> G[Create class in Class Management<br/>assign a class admin / homeroom teacher]
  G --> H[Class admin imports student roster]
  H --> I[System auto-creates class user accounts]
  I --> J([Onboarding complete: scores / seating / stats / announcements all available])
```

---

## Step-by-step guide

Onboarding proceeds through the four stages below — click to open each step:

- [School Onboarding](./apply-school.md) — super admin reviews and creates the school, generating the school admin account and School ID.
- [Grade Onboarding](./apply-grade.md) — school admin creates a grade and assigns a grade admin.
- [Class Onboarding](./apply-class.md) — grade admin creates a class and assigns a homeroom teacher.
- [Student Import](./apply-student.md) — class admin imports the student roster; the system auto-creates class users.

---

## Onboarding checklist

- [ ] School created; school admin received the onboarding email (including School ID)
- [ ] At least one grade created with a grade admin assigned
- [ ] At least one class created with a class admin assigned
- [ ] Student roster imported; accounts can log in normally
- [ ] Workbench shows the corresponding scores / seating / statistics entries after login

When done, continue to **[User Operations](./user-ops.md)** for role-specific daily usage.
