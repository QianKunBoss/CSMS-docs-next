---
title: Apply for Onboarding
icon: school
---

# Apply for Onboarding

CSMS uses a **multi-tenant, hierarchical** architecture: every school has its own isolated database, and schools, grades, and classes nest level by level. However, "onboarding" is **not limited to schools** — anyone may submit a single public application and complete onboarding at the level they apply for (class / grade / school-wide) in one go:

- **School-wide onboarding**: provide only the school name; after super-admin approval the system auto-creates the school and a **school admin** account.
- **Grade onboarding**: also provide a grade name; after approval the system auto-creates that grade and a **grade admin** account.
- **Class onboarding**: provide both a grade name and a class name; after approval the system auto-creates the grade (defaults to "默认年级" / "Default Grade" if no grade name is given) and the class, plus a **class admin (homeroom teacher)** account.

At every level the flow is the same: **one public application → super-admin review → system creates everything in a single step**. It does NOT require a manual chain where "the school is created first, then we wait for the grade admin to create the grade, then for the class admin to create the class."

```mermaid
flowchart TD
  A["Anyone submits a public onboarding application<br/>Required: school name, applicant, reason, email + code<br/>Optional: grade name, class name"] --> B{Determine level<br/>from provided fields}
  B -- "School name only" --> L3["School-wide"]
  B -- "School + grade name" --> L2["Grade"]
  B -- "School + grade + class name" --> L1["Class"]
  L3 --> R
  L2 --> R
  L1 --> R
  R{Super admin review} -->|Rejected| Z["Email applicant, process ends"]
  R -->|Approved| C["System auto-creates in one step:<br/>find/create school + school DB<br/>create grade/class if provided<br/>create admin of matching role"]
  C --> C1["Role matches level:<br/>School-wide → school admin<br/>Grade → grade admin<br/>Class → class admin"]
  C1 --> C2["Email credentials to contact address<br/>account, initial password 123456, school ID"]
  C2 --> D["Admin logs in<br/>optionally builds out more levels / imports students"]
  D --> J(["Onboarding complete: scores / seating / stats / announcements available"])
```

> **Conflict checks**: when submitting, the system detects conflicts — if the same school (and same grade/class) already has an approved record or a pending application, it prompts you to contact the existing applicant instead of creating duplicates. Rejected applications and deleted schools are not counted as conflicts.

---

## View onboarding by level

No matter which level you apply for, once the review is approved the system auto-creates the school / grade / class and the admin for that level. The pages below explain what each role can do after logging in:

- [School Onboarding](./apply-school.md) — school-wide application: super admin reviews and creates the school, generating a school admin.
- [Grade Onboarding](./apply-grade.md) — grade-level application, or a school admin adds a grade in the console and assigns a grade admin.
- [Class Onboarding](./apply-class.md) — class-level application, or a grade admin adds a class in the console and assigns a homeroom teacher.
- [Student Import](./apply-student.md) — class admin imports the student roster; the system auto-creates class users.

---

## Onboarding checklist

- [ ] A public onboarding application was submitted (school name required; grade / class optional)
- [ ] The super admin has approved it (or a rejection notice was received)
- [ ] The school / grade / class for the applied level has been created
- [ ] An admin account of the matching role was generated (school-wide → school admin / grade → grade admin / class → class admin)
- [ ] The contact email received the onboarding email (with account, initial password 123456, and School ID)
- [ ] The admin has logged in and changed the initial password
- [ ] Any additional grades / classes / students have been created or imported by the relevant admins

When done, continue to **[User Operations](./user-ops.md)** for role-specific daily usage.
