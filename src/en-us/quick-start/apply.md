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

## 1. School Onboarding

**Who:** Platform operator (super admin) or an authorized onboarding reviewer.

**Prerequisites**

- Email service (SMTP or Resend) is configured, otherwise onboarding notifications cannot be sent automatically.
- The applicant must provide: school name, contact name, contact email, and expected grade / class scale.

**Steps**

1. The super admin opens **Workbench → School Management**.
2. Find the onboarding request in the pending list and click **Review**.
3. Choose **Approve**:
   - The system creates the school record and generates a **school admin** account;
   - The account and initial password are emailed to the applicant's contact email;
   - The email includes the **School ID** (used for API credentials and data ownership).
4. (Optional) If information is invalid or not yet approved, choose **Reject** — the system also emails the applicant and the process ends.

> The School ID uniquely identifies a school's data. Cross-school physical isolation depends on it — keep it safe and fill it in accurately when integrating external systems. See [Data Model](/en-us/guide/data-model.md).

---

## 2. Grade Onboarding

**Who:** The school's **school admin**.

**Steps**

1. The school admin logs in and opens **School Workbench → Grade Management**.
2. Click **New Grade** and enter the grade name (e.g. "Class of 2026").
3. Assign a **grade admin** (create a new account or pick an existing teacher).
4. After saving, the grade is part of the system and its grade admin can log in to manage classes.

> A school admin can only operate **their own school**; a grade admin can only operate **their own grade**. See [Roles & Permissions](/en-us/guide/roles.md).

---

## 3. Class Onboarding

**Who:** The grade's **grade admin**.

**Steps**

1. The grade admin logs in and opens **Grade Workbench → Class Management**.
2. Click **New Class** and enter the class name (e.g. "Grade 10 (3)").
3. Assign a **class admin (homeroom teacher)** (create a new account or pick an existing teacher).
4. After saving, the class is part of the system and the class admin can start managing students and scores.

---

## 4. Student / Class User Import

**Who:** The **class admin (homeroom teacher)**.

**Steps**

1. The class admin opens **Class Workbench → Student Management**.
2. Import students via **bulk import** (upload a roster) or **add one by one**.
3. The system automatically creates a class user account for each student and issues login credentials (students use an independent Token, isolated from admin Sessions).
4. Once imported, the class can record scores, arrange seating, and view statistics.

> Students can only view their own scores, their class ranking, and edit non-sensitive personal info (e.g. username). See [Roles & Permissions - Student side](/en-us/guide/roles.md#student-side).

---

## Onboarding checklist

- [ ] School created; school admin received the onboarding email (including School ID)
- [ ] At least one grade created with a grade admin assigned
- [ ] At least one class created with a class admin assigned
- [ ] Student roster imported; accounts can log in normally
- [ ] Workbench shows the corresponding scores / seating / statistics entries after login

When done, continue to **[User Operations](./user-ops.md)** for role-specific daily usage.
