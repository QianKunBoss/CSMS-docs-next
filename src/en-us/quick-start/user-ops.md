---
title: User Operations
icon: user
---

# User Operations

CSMS runs on a **four-level admin + student** model. This chapter splits daily operations into four **collapsible sections by identity**: System Admin, School Admin, Grade Admin, and Class Admin. Even where steps overlap, each role is written out fully so you only focus on your own.

Click any identity below to expand its instructions:

> Not sure which level you are? Check the role matrix in [Roles & Permissions](/en-us/guide/roles.md).

---

<details>
<summary>System Admin (Super Admin)</summary>

The system admin holds the highest platform privilege: school onboarding review, cross-school management, and system-level settings.

### Scope

- **Global** (no owning school)
- School onboarding review, announcement publishing, system settings, admin management
- Passwordless login to any admin account (for ops / troubleshooting)
- Cross-school bans (ban schools or admins)

### Login & Entry

1. Open the homepage and click **Login** (top right).
2. Log in with the super admin account and enter the **System Administration Workbench**.

### Common operations

**1. School onboarding review**

1. Go to **School Management → Pending**.
2. Open the onboarding request and click **Review**.
3. **Approve**: the system creates the school and a school admin account, and emails the applicant (account, initial password, School ID).
4. **Reject**: emails the applicant and ends the process.

**2. Admin management**

1. Go to **Admin Management**.
2. Create / edit admin accounts at any level.
3. Edit an admin's "affiliation" level (school / grade / class); options are constrained by level.

**3. Publish school-wide announcements**

1. Go to **Announcement Management → New**.
2. Enter title and rich-text content (auto XSS-filtered).
3. Choose audience and publish; the announcement shows on the student homepage.

**4. Cross-school ban**

1. Go to **School Management / Admin Management**.
2. **Ban** the target school or admin; the banned party can no longer log in or operate.

**5. Passwordless login for troubleshooting**

1. Find the target account in the admin list.
2. Click **Passwordless Login** to enter their workbench as that admin for investigation.

**6. System settings**

1. Go to **System Settings**.
2. Configure email service (SMTP / Resend), global parameters, etc.

**7. Global statistics**

1. Go to **Statistics**.
2. Use school / grade / class multi-level filters to aggregate scores and rankings across grades and classes.

### Notes

- The super admin has no owning school and operations affect the whole platform — be careful.
- Passwordless login is for troubleshooting only; all actions are still audited.

</details>

<details>
<summary>School Admin</summary>

The school admin manages grades, teacher accounts, and classes within their own school.

### Scope

- **Own school only**
- Manage the school's grades, teacher accounts, classes
- View school-wide statistics
- Issue API credentials scoped to the school

### Login & Entry

1. Open the homepage and click **Login**.
2. Log in with the school admin account and enter the **School Workbench**.

### Common operations

**1. Grade management**

1. Go to **Grade Management → New Grade**.
2. Enter the grade name and assign a grade admin (new or existing teacher).
3. Save — the grade is now part of the system.

**2. Create class admin (homeroom) accounts**

1. Go to **Teacher Management / Account Management**.
2. Create class admin accounts within the school and link them to a grade or class.

**3. Class management**

1. Go to **Class Management**.
2. View all school classes; intervene in class settings when needed.

**4. School statistics**

1. Go to **Statistics**.
2. View scores and rankings by school / grade / class.

**5. View announcements**

1. Go to **Announcements**.
2. View school-wide announcements published by the super admin (publish right stays with the super admin).

**6. Issue API credentials**

1. Go to **API Credential Management**.
2. Create a credential with scope **School**; configure scopes and confirm with a second password prompt.

### Notes

- Cannot operate other schools' data.
- Affiliation is fixed to the school and cannot be escalated.

</details>

<details>
<summary>Grade Admin</summary>

The grade admin manages classes within their own grade.

### Scope

- **School + Grade**
- Manage the grade's classes, view grade data
- Issue API credentials scoped to the grade

### Login & Entry

1. Open the homepage and click **Login**.
2. Log in with the grade admin account and enter the **Grade Workbench**.

### Common operations

**1. Class management**

1. Go to **Class Management → New Class**.
2. Enter the class name and assign a class admin (homeroom teacher).
3. Save — the class is now part of the system.

**2. Create class admin accounts**

1. Go to **Account Management**.
2. Create class admin accounts within the grade, linked to specific classes.

**3. Grade statistics**

1. Go to **Statistics**.
2. View scores and rankings by grade / class for comparison.

**4. Issue API credentials**

1. Go to **API Credential Management**.
2. Create a credential with scope **Grade**; configure scopes and confirm with a second password prompt.

### Notes

- Can only operate classes within the grade, not across grades.
- Affiliation is fixed to the grade.

</details>

<details>
<summary>Class Admin (Homeroom Teacher)</summary>

The class admin (homeroom teacher) directly manages their own class's students, scores, and seating.

### Scope

- **School + Grade + Class (own class)**
- Student management, score adjustments, seating, statistics
- Issue API credentials scoped to the class only

### Login & Entry

1. Open the homepage and click **Login**.
2. Log in with the class admin account and enter the **Class Workbench**.

### Common operations

**1. Student management**

1. Go to **Student Management**.
2. **Bulk import** a roster or **add one by one**.
3. After accounts are created, edit non-sensitive info such as username.

**2. Score management**

1. Go to **Score Management**.
2. **Add / deduct** points for students and fill in the reason.
3. Use **score templates** for common items (e.g. "Excellent homework +2").
4. Fix mistakes via **revoke**; every change is logged and auditable.

**3. Seating chart**

1. Go to **Seating**.
2. Drag-and-drop to edit the class layout; rows/columns are customizable.
3. Generate the seating chart in one click and bind students to seats; layout is saved automatically.

**4. Statistics**

1. Go to **Statistics**.
2. View class rankings (TOP 10, with Chinese/English sorting support).

**5. Issue API credentials**

1. Go to **API Credential Management**.
2. Create a credential scoped to **the class only**; configure scopes and confirm with a second password prompt.

### Notes

- Can only operate your own class, not across classes.
- Issued API credentials can only be scoped to your class, never broader.

</details>

---

## Related docs

- Role model and scope logic → [Roles & Permissions](/en-us/guide/roles.md)
- Feature modules → [Features](/en-us/guide/features.md)
- Database organization → [Data Model](/en-us/guide/data-model.md)
- Third-party integration → [External Open API v1](/en-us/reference/api-v1.md)
