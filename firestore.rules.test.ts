/**
 * StudentSolve Firestore Security Rules — Dirty Dozen Verification Suite
 * Defines all 12 adversarial payloads from security_spec.md and asserts expected PERMISSION_DENIED outcomes.
 */

export interface DirtyDozenCase {
  id: number;
  name: string;
  path: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  auth: { uid: string; email: string; email_verified: boolean } | null;
  payload?: Record<string, unknown>;
  expectedOutcome: 'PERMISSION_DENIED';
  enforcedByRule: string;
}

export const DIRTY_DOZEN_CASES: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Self-Assigned Admin on Signup',
    path: '/users/student_1',
    operation: 'create',
    auth: { uid: 'student_1', email: 's1@college.edu', email_verified: true },
    payload: { uid: 'student_1', displayName: 'Attacker', email: 's1@college.edu', branch: 'CSE', semester: 'Semester 3', role: 'admin', status: 'Active' },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'users.create enforces incoming().role == "student" for non-admins',
  },
  {
    id: 2,
    name: 'Role Escalation Shadow Update',
    path: '/users/student_1',
    operation: 'update',
    auth: { uid: 'student_1', email: 's1@college.edu', email_verified: true },
    payload: { role: 'admin', isVerified: true },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'users.update enforces affectedKeys().hasOnly(["displayName","photoURL","branch","semester","savedCgpa","updatedAt"]) and isValidUserProfile()',
  },
  {
    id: 3,
    name: 'PII Snooping (Non-Owner Read)',
    path: '/users/student_2',
    operation: 'get',
    auth: { uid: 'student_1', email: 's1@college.edu', email_verified: true },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'users.get restricts read strictly to userId == request.auth.uid || isAdmin()',
  },
  {
    id: 4,
    name: 'Email Spoofing Attack (Unverified Admin Email)',
    path: '/study_materials/mat_1',
    operation: 'create',
    auth: { uid: 'spoof_uid', email: 'abhishekkumar407865@gmail.com', email_verified: false },
    payload: { title: 'Spoofed Note' },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'isBootstrappedAdmin() mandates request.auth.token.email_verified == true',
  },
  {
    id: 5,
    name: 'ID Poisoning Attack',
    path: '/study_plans/bad$id!chars',
    operation: 'create',
    auth: { uid: 'student_1', email: 's1@college.edu', email_verified: true },
    payload: { userId: 'student_1', taskTitle: 'Test' },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'isValidId(planId) enforces ^[a-zA-Z0-9_\\-]+$ and size <= 128',
  },
  {
    id: 6,
    name: 'Cross-Tenant Study Plan Hijack',
    path: '/study_plans/plan_victim',
    operation: 'create',
    auth: { uid: 'student_1', email: 's1@college.edu', email_verified: true },
    payload: { userId: 'victim_uid', subject: 'DSA', taskTitle: 'Hijacked' },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'isValidStudyPlan() enforces data.userId == request.auth.uid',
  },
  {
    id: 7,
    name: 'Blanket List Scraping of Users',
    path: '/users',
    operation: 'list',
    auth: { uid: 'student_1', email: 's1@college.edu', email_verified: true },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'users.list allows only isBootstrappedAdmin()',
  },
  {
    id: 8,
    name: 'Counter Tampering Jump on Material Downloads',
    path: '/study_materials/mat_1',
    operation: 'update',
    auth: { uid: 'student_1', email: 's1@college.edu', email_verified: true },
    payload: { downloads: 999999 },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'study_materials.update counter action enforces incoming().downloads == existing().downloads + 1',
  },
  {
    id: 9,
    name: 'Resource Exhaustion Oversized Feedback',
    path: '/feedback/fb_1',
    operation: 'create',
    auth: { uid: 'student_1', email: 's1@college.edu', email_verified: true },
    payload: { userId: 'student_1', message: 'A'.repeat(5000) },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'isValidFeedback() enforces data.message.size() <= 1500',
  },
  {
    id: 10,
    name: 'Array Type Poisoning in Project Tech Stack',
    path: '/projects/proj_1',
    operation: 'create',
    auth: { uid: 'admin_1', email: 'abhishekkumar407865@gmail.com', email_verified: true },
    payload: { techStack: [12345] },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'isValidProject() checks data.techStack.size() <= 10 && data.techStack[0] is string',
  },
  {
    id: 11,
    name: 'Terminal State Mutation on Resolved Feedback',
    path: '/feedback/fb_resolved',
    operation: 'update',
    auth: { uid: 'student_1', email: 's1@college.edu', email_verified: true },
    payload: { message: 'Altered after resolution' },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'feedback.update blocks non-admin writes when existing().status == "Resolved"',
  },
  {
    id: 12,
    name: 'Timestamp Forgery / Backdating',
    path: '/study_plans/plan_fake_time',
    operation: 'create',
    auth: { uid: 'student_1', email: 's1@college.edu', email_verified: true },
    payload: { userId: 'student_1', createdAt: '2020-01-01T00:00:00Z' },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'study_plans.create requires incoming().createdAt == request.time',
  },
];
