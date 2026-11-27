export type PageRoute =
  | 'home'
  | 'materials'
  | 'questions'
  | 'tools'
  | 'projects'
  | 'login'
  | 'signup'
  | 'profile'
  | 'admin'
  | 'static-page';

export type ToolKey =
  | 'cgpa'
  | 'sgpa'
  | 'percentage'
  | 'attendance'
  | 'study-planner'
  | 'exam-prep'
  | 'code-playground'
  | 'unit-converter';

export type AdminSection =
  | 'dashboard'
  | 'users'
  | 'tools'
  | 'materials'
  | 'questions'
  | 'projects'
  | 'content'
  | 'announcements'
  | 'feedback'
  | 'analytics'
  | 'settings';

export const BLUEPRINT_LIMITS = {
  displayName: 100,
  email: 160,
  branch: 60,
  semester: 30,
  materialTitle: 180,
  materialSubtitle: 160,
  materialSubject: 100,
  materialContent: 15000,
  questionTitle: 500,
  questionSolution: 4000,
  projectTitle: 150,
  projectDescription: 400,
  projectAbstract: 4000,
  projectSourceCode: 12000,
  projectReportSummary: 4000,
  taskTitle: 200,
  announcementTitle: 180,
  announcementContent: 2000,
  pageTitle: 140,
  pageContent: 10000,
  feedbackMessage: 1500,
  adminReply: 1000,
} as const;

export const BRANCHES = [
  'Computer Science (CSE)',
  'Information Technology (IT)',
  'Electronics (ECE)',
  'Electrical (EE)',
  'Mechanical (ME)',
  'Civil (CE)',
  'All Branches',
] as const;

export const SEMESTERS = [
  'Semester 1',
  'Semester 2',
  'Semester 3',
  'Semester 4',
  'Semester 5',
  'Semester 6',
  'Semester 7',
  'Semester 8',
] as const;

export interface UserProfile {
  id: string;
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  branch: string;
  semester: string;
  role: 'student' | 'admin';
  status: 'Active' | 'Inactive' | 'Blocked';
  savedCgpa?: number;
  createdAt?: unknown;
  updatedAt?: unknown;
  createdAtLabel?: string;
}

export interface StudyMaterial {
  id: string;
  title: string;
  subtitle: string;
  branch: string;
  semester: string;
  subject: string;
  materialType: 'PDF' | 'Notes' | 'PYQ' | 'Summary' | 'Syllabus';
  fileSize: string;
  content: string;
  views: number;
  downloads: number;
  status: 'Active' | 'Inactive';
  createdBy: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface QuestionItem {
  id: string;
  title: string;
  type: 'MCQ' | 'Important' | 'PYQ' | 'Theory';
  branch: string;
  semester: string;
  subject: string;
  chapter: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  options: string[];
  correctOptionIndex: number;
  solution: string;
  marks: number;
  year: string;
  uses: number;
  status: 'Active' | 'Inactive';
  createdBy: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface EngineeringProject {
  id: string;
  title: string;
  category: string;
  branch: string;
  semester: string;
  projectType: string;
  description: string;
  abstract: string;
  techStack: string[];
  sourceCode: string;
  codeLanguage: string;
  reportSummary: string;
  downloads: number;
  views: number;
  status: 'Active' | 'Inactive';
  createdBy: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface StudyPlanTask {
  id: string;
  userId: string;
  subject: string;
  taskTitle: string;
  durationHours: number;
  semester: string;
  dueDate: string;
  completed: boolean;
  goalTag: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ExamPlan {
  id: string;
  userId: string;
  examType: string;
  semester: string;
  subjects: string[];
  examDate: string;
  dailyHours: number;
  durationDays: number;
  completedSteps: string[];
  practiceTestsDone: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  category: 'General' | 'Exam & Result' | 'Academic' | 'Events' | 'Important' | 'Others';
  priority: 'High' | 'Medium' | 'Low';
  status: 'Published' | 'Scheduled' | 'Draft';
  pinned: boolean;
  publishedDate: string;
  views: number;
  createdBy: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface SitePage {
  id: string;
  title: string;
  pageType: 'Static Page' | 'Legal Page' | 'Guide Page' | 'Other Page';
  slug: string;
  content: string;
  status: 'Published' | 'Draft';
  views: number;
  createdBy: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface FeedbackItem {
  id: string;
  userId: string;
  userName: string;
  category: 'General' | 'Feature Request' | 'Report Issue' | 'Suggestion' | 'Query / Help' | 'Appreciation';
  message: string;
  rating: number;
  status: 'Pending' | 'In Review' | 'Resolved';
  adminReply: string;
  createdAt?: unknown;
  updatedAt?: unknown;
  dateLabel?: string;
}

export interface ToolConfig {
  id: string;
  toolKey: ToolKey;
  name: string;
  category: string;
  description: string;
  status: 'Active' | 'Inactive';
  totalUses: number;
  updatedAt?: unknown;
}

export interface SiteSettings {
  websiteName: string;
  tagline: string;
  description: string;
  allowRegistration: boolean;
  emailNotifications: boolean;
  commentApproval: boolean;
  maintenanceMode: boolean;
  primaryColor: string;
  updatedAt?: unknown;
}

export interface ActivityLog {
  id: string;
  actorId: string;
  actorName: string;
  action: string;
  target: string;
  category: 'User' | 'Material' | 'Question' | 'Project' | 'Announcement' | 'Tool' | 'Settings' | 'Content';
  createdAt?: unknown;
  timeLabel?: string;
}
