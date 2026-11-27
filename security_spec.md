# StudentSolve Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Default Deny**: All unspecified paths are denied by default (`match /{document=**}`).
2. **PII Isolation**: `/users/{userId}` contains `email` and is strictly readable only by the profile owner (`request.auth.uid == userId`) or a verified admin. Never blanket readable.
3. **Anti-Privilege Escalation**: Users registering at `/users/{userId}` can ONLY set `role: "student"` and `status: "Active"`. Self-updates cannot alter `role`, `status`, `uid`, `email`, or `createdAt`.
4. **Verified Identity**: All writes require `request.auth != null && request.auth.token.email_verified == true`.
5. **Email Spoofing Guard**: Bootstrapped admin check verifies BOTH `request.auth.token.email == 'abhishekkumar407865@gmail.com'` AND `request.auth.token.email_verified == true`.
6. **Owner-Scoped Personal Data**: `/study_plans/{planId}` and `/exam_plans/{planId}` require `resource.data.userId == request.auth.uid` for read, list, update, and delete.
7. **Admin-Only Catalog Mutations**: Only verified admins may create, edit content, or delete `/study_materials`, `/questions`, `/projects`, `/announcements`, `/site_pages`, `/tool_configs`, and `/site_settings`.
8. **Safe Counter Increments**: Verified students may only increment `views`/`downloads`/`uses`/`totalUses` by strictly `+1` with `updatedAt == request.time`.
9. **Terminal State Locking**: Once a `/feedback/{feedbackId}` document reaches `status == 'Resolved'`, non-admins cannot mutate it.
10. **Strict Timestamps & Schema**: Every document enforces `hasAll` + `hasOnly`, string `.size()` bounds, array `.size()` bounds + first-element type validation, and `request.time` on `createdAt`/`updatedAt`.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. **Self-Assigned Admin on Signup**: `POST /users/{uid}` with `{ role: "admin", ... }` by a regular user.
2. **Role Escalation Shadow Update**: `PATCH /users/{uid}` changing `{ role: "admin" }` or injecting ghost field `{ isVerified: true }`.
3. **PII Snooping (Non-Owner Read)**: `GET /users/{otherUid}` by an authenticated student.
4. **Email Spoofing Attack**: `POST /study_materials/mat_1` with `email: "abhishekkumar407865@gmail.com"` and `email_verified: false`.
5. **ID Poisoning Attack**: `PUT /study_plans/invalid$id!with*bad#chars` or 200-char ID.
6. **Cross-Tenant Study Plan Hijack**: `GET /study_plans/{otherUserPlanId}` or `POST /study_plans/p1` with `userId: "victim_uid"`.
7. **Blanket List Scraping**: `LIST /study_plans` without matching `userId == request.auth.uid`, or `LIST /users` by a regular student.
8. **Counter Tampering Jump**: `PATCH /study_materials/mat_1` setting `downloads: 999999` (jumping by more than +1) as a student.
9. **Resource Exhaustion (Oversized String)**: `POST /feedback/fb_1` with `message` > 1500 characters.
10. **Array Type Poisoning**: `POST /projects/proj_1` with `techStack: [12345]` (non-string array element) or > 10 items.
11. **Terminal State Mutation**: Student updating a `/feedback/{id}` document whose `status` is already `"Resolved"`.
12. **Timestamp Backdating / Forgery**: `POST /study_plans/p1` with client-supplied `createdAt: "2020-01-01"` instead of `request.time`.
