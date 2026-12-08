# Security Specification & Payload-First Audit

## 1. Data Invariants
1. **CaseStudyOverride (`/projects/{projectId}`)**:
   - `projectId` must match `^[a-zA-Z0-9_\-]+$` and length `<= 128`.
   - Public visitors can read (`get`, `list`) published case study details.
   - Only verified admins (`isAdmin()`) can `create`, `update`, or `delete` case studies.
   - `updatedBy` must equal `request.auth.uid`, and `updatedAt` must equal `request.time`.
   - All strings have explicit `.size()` boundaries matching `firebase-blueprint.json`.
2. **ProjectEnquiry (`/enquiries/{enquiryId}`)**:
   - Contains PII (`name`, `email`, `description`).
   - Public visitors may `create` new enquiries only with `status == 'new'`, `createdAt == request.time`, valid `enquiryType`, and bounded fields.
   - `get`, `list`, `update`, and `delete` are strictly restricted to verified admins (`isAdmin()`).
3. **AdminRole (`/admins/{uid}`)**:
   - Users cannot self-assign admin privileges.
   - Only existing verified admins (`isAdmin()`) can `create`, `update`, `delete`, or `list` `/admins/{uid}`.
   - Signed-in users can `get` only their own `/admins/$(request.auth.uid)` record to verify admin status.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated Case Study Write**: Anonymous request attempting `update` on `/projects/teleagent` -> `PERMISSION_DENIED`.
2. **Non-Admin Signed-In Case Study Write**: Verified Google user `visitor@example.com` attempting `update` on `/projects/teleagent` -> `PERMISSION_DENIED`.
3. **Unverified Email Admin Spoof**: Token with `email: "sudharsand246@gmail.com"` and `email_verified: false` -> `PERMISSION_DENIED`.
4. **Shadow Field Injection on Case Study**: Admin attempting to write `{ ..., isFeatured: true }` -> `PERMISSION_DENIED` (`hasOnly` check).
5. **Oversized String DoW Attack**: Admin attempting to write a 50KB `overview` string -> `PERMISSION_DENIED` (`size() <= 2000`).
6. **Impersonated `updatedBy` UID**: Admin writing `updatedBy: "other-uid"` -> `PERMISSION_DENIED`.
7. **Forged Timestamp on Case Study**: Admin passing a client `Date` instead of `request.time` -> `PERMISSION_DENIED`.
8. **PII Read Leak on Enquiries**: Non-admin signed-in user attempting `get` or `list` on `/enquiries` -> `PERMISSION_DENIED`.
9. **State Shortcutting on Enquiry Create**: Visitor submitting `/enquiries/{id}` with `status: "reviewed"` -> `PERMISSION_DENIED` (`status == 'new'` required).
10. **Self-Assigned Admin Escalation**: Non-admin user attempting `setDoc` on `/admins/{ownUid}` -> `PERMISSION_DENIED`.
11. **ID Poisoning**: Creating `/projects/` with 500-char ID or invalid characters (`$bad!`) -> `PERMISSION_DENIED` (`isValidId`).
12. **Terminal Enquiry Deletion by Non-Admin**: Non-admin attempting `delete` on `/enquiries/{id}` -> `PERMISSION_DENIED`.
