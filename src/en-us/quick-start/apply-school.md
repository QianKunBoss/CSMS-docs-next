---
title: School Onboarding
icon: school
---

# 1. School Onboarding (school-wide application)

**Who:** Platform operator (super admin) or an authorized onboarding reviewer.

**Prerequisites**

- Email service (SMTP or Resend) is configured, otherwise onboarding notifications cannot be sent automatically.
- The applicant must provide: school name (required), contact name, contact email and verification code, and a reason. A school-wide application does **not** require a grade / class.

**Steps**

1. The applicant submits a **school-wide** application on the "Apply for Onboarding" page (school name only).
2. The super admin opens **Workbench → School Management**, finds the request in the pending list, and clicks **Review**.
3. Choose **Approve**:
   - The system creates the school record and its dedicated database, and generates a **school admin** account;
   - The account and initial password (123456, must be changed on first login) are emailed to the applicant's contact email;
   - The email includes the **School ID** (used for API credentials and data ownership).
4. (Optional) If the information is invalid or not yet approved, choose **Reject** — the system also emails the applicant and the process ends.

> The School ID uniquely identifies a school's data. Cross-school physical isolation depends on it — keep it safe and fill it in accurately when integrating external systems. See [Data Model](/en-us/guide/data-model.md).

---

**Next:** After the school admin logs in, continue to [Grade Onboarding](./apply-grade.md) (create a grade and assign a grade admin).
