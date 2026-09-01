---
title: System Admin
icon: user
---

# System Admin (Super Admin)

The system admin holds the highest platform privilege: school onboarding review, cross-school management, and system-level settings.

### Scope

- **Global** (no owning school)
- School onboarding review, announcement publishing, system settings, admin management
- Passwordless login to any admin account (for ops / troubleshooting)
- Cross-school bans (ban schools or admins)

### Login & Entry

1. Open the homepage and click **Login** (top right).
2. Log in with the super admin account and enter the **System Administration Workbench**.
3. **First login:** change your initial password when prompted before continuing (the initial password is in your onboarding email).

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

---

**Back:** [User Operations overview](./user-ops.md)　**Next:** [School Admin](./user-school-admin.md)
