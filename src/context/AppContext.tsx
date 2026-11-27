import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  clampStr,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  sanitizeDocId,
} from '../lib/firebase';
import {
  DEFAULT_SITE_SETTINGS,
  DEFAULT_STUDY_TASKS,
  SEED_ACTIVITY_LOGS,
  SEED_ANNOUNCEMENTS,
  SEED_PROJECTS,
  SEED_QUESTIONS,
  SEED_SITE_PAGES,
  SEED_STUDY_MATERIALS,
  SEED_TOOL_CONFIGS,
} from '../data/seedData';
import {
  BLUEPRINT_LIMITS,
  type ActivityLog,
  type Announcement,
  type EngineeringProject,
  type ExamPlan,
  type FeedbackItem,
  type PageRoute,
  type QuestionItem,
  type SitePage,
  type SiteSettings,
  type StudyMaterial,
  type StudyPlanTask,
  type ToolConfig,
  type ToolKey,
  type UserProfile,
} from '../types/models';

export interface ToastMessage {
  id: number;
  type: 'success' | 'error' | 'info';
  text: string;
}

interface AppContextValue {
  // Navigation
  route: PageRoute;
  activeTool: ToolKey | null;
  activeStaticSlug: string | null;
  globalSearchQuery: string;
  navigate: (route: PageRoute, opts?: { tool?: ToolKey | null; slug?: string | null; search?: string }) => void;
  setGlobalSearchQuery: (q: string) => void;

  // Auth & Profile
  firebaseUser: User | null;
  userProfile: UserProfile | null;
  authReady: boolean;
  isAdmin: boolean;
  isBootstrappedAdmin: boolean;
  signInWithGoogle: (onboarding?: { branch?: string; semester?: string; displayName?: string }) => Promise<void>;
  logout: () => Promise<void>;
  updateOwnProfile: (patch: { displayName?: string; branch?: string; semester?: string; savedCgpa?: number }) => Promise<void>;

  // Data Collections (live Firestore with starter catalog fallback before initial admin seed)
  materials: StudyMaterial[];
  questions: QuestionItem[];
  projects: EngineeringProject[];
  announcements: Announcement[];
  toolConfigs: ToolConfig[];
  sitePages: SitePage[];
  siteSettings: SiteSettings;
  studyTasks: StudyPlanTask[];
  examPlan: ExamPlan | null;
  feedbackItems: FeedbackItem[];
  allUsers: UserProfile[];
  activityLogs: ActivityLog[];
  isFirestoreSeeded: boolean;
  seeding: boolean;

  // Student Actions
  incrementMaterialCounter: (id: string, field: 'views' | 'downloads') => Promise<void>;
  incrementProjectCounter: (id: string, field: 'views' | 'downloads') => Promise<void>;
  incrementQuestionUses: (id: string) => Promise<void>;
  incrementToolUses: (toolKey: ToolKey) => Promise<void>;
  addStudyTask: (task: Omit<StudyPlanTask, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  toggleStudyTask: (taskId: string) => Promise<void>;
  deleteStudyTask: (taskId: string) => Promise<void>;
  saveExamPlan: (plan: Omit<ExamPlan, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  submitFeedback: (input: { category: FeedbackItem['category']; message: string; rating: number }) => Promise<void>;

  // Admin Actions
  seedDatabaseCatalog: () => Promise<void>;
  saveMaterial: (item: Omit<StudyMaterial, 'id' | 'createdBy' | 'createdAt' | 'updatedAt'>, existingId?: string) => Promise<void>;
  deleteMaterial: (id: string) => Promise<void>;
  saveQuestion: (item: Omit<QuestionItem, 'id' | 'createdBy' | 'createdAt' | 'updatedAt'>, existingId?: string) => Promise<void>;
  deleteQuestion: (id: string) => Promise<void>;
  saveProject: (item: Omit<EngineeringProject, 'id' | 'createdBy' | 'createdAt' | 'updatedAt'>, existingId?: string) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  saveAnnouncement: (item: Omit<Announcement, 'id' | 'createdBy' | 'createdAt' | 'updatedAt'>, existingId?: string) => Promise<void>;
  deleteAnnouncement: (id: string) => Promise<void>;
  saveSitePage: (item: Omit<SitePage, 'id' | 'createdBy' | 'createdAt' | 'updatedAt'>, existingId?: string) => Promise<void>;
  deleteSitePage: (id: string) => Promise<void>;
  updateToolConfig: (id: string, patch: Partial<Pick<ToolConfig, 'status' | 'name' | 'description' | 'category'>>) => Promise<void>;
  updateUserAdmin: (uid: string, patch: Partial<Pick<UserProfile, 'role' | 'status' | 'branch' | 'semester' | 'displayName'>>) => Promise<void>;
  deleteUserAdmin: (uid: string) => Promise<void>;
  updateFeedbackAdmin: (id: string, patch: { status: FeedbackItem['status']; adminReply: string }) => Promise<void>;
  deleteFeedback: (id: string) => Promise<void>;
  saveSiteSettings: (settings: SiteSettings) => Promise<void>;

  // Toasts
  toasts: ToastMessage[];
  pushToast: (text: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: number) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function formatTimestamp(ts: unknown): string {
  if (!ts) return 'Just now';
  if (typeof ts === 'string') return ts;
  if (typeof ts === 'object' && ts !== null && 'toDate' in ts && typeof (ts as { toDate: () => Date }).toDate === 'function') {
    const d = (ts as { toDate: () => Date }).toDate();
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  }
  return 'Recent';
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<PageRoute>('home');
  const [activeTool, setActiveTool] = useState<ToolKey | null>(null);
  const [activeStaticSlug, setActiveStaticSlug] = useState<string | null>(null);
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');

  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdminDoc, setIsAdminDoc] = useState(false);

  // Live Firestore states (null means not yet loaded / empty -> use seed fallback for public catalog)
  const [fsMaterials, setFsMaterials] = useState<StudyMaterial[]>([]);
  const [fsQuestions, setFsQuestions] = useState<QuestionItem[]>([]);
  const [fsProjects, setFsProjects] = useState<EngineeringProject[]>([]);
  const [fsAnnouncements, setFsAnnouncements] = useState<Announcement[]>([]);
  const [fsToolConfigs, setFsToolConfigs] = useState<ToolConfig[]>([]);
  const [fsSitePages, setFsSitePages] = useState<SitePage[]>([]);
  const [fsSettings, setFsSettings] = useState<SiteSettings | null>(null);
  const [fsStudyTasks, setFsStudyTasks] = useState<StudyPlanTask[] | null>(null);
  const [localStudyTasks, setLocalStudyTasks] = useState<StudyPlanTask[]>(DEFAULT_STUDY_TASKS);
  const [examPlan, setExamPlan] = useState<ExamPlan | null>(null);
  const [feedbackItems, setFeedbackItems] = useState<FeedbackItem[]>([]);
  const [allUsers, setAllUsers] = useState<UserProfile[]>([]);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [seeding, setSeeding] = useState(false);

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const pushToast = useCallback((text: string, type: ToastMessage['type'] = 'success') => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev.slice(-3), { id, text, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const navigate = useCallback(
    (nextRoute: PageRoute, opts?: { tool?: ToolKey | null; slug?: string | null; search?: string }) => {
      setRoute(nextRoute);
      if (opts && 'tool' in opts) {
        setActiveTool(opts.tool ?? null);
      } else if (nextRoute !== 'tools') {
        setActiveTool(null);
      }
      if (opts && 'slug' in opts) {
        setActiveStaticSlug(opts.slug ?? null);
      }
      if (opts && typeof opts.search === 'string') {
        setGlobalSearchQuery(opts.search);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [],
  );

  const isBootstrappedAdmin = Boolean(
    firebaseUser?.emailVerified &&
      firebaseUser.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase(),
  );

  const isAdmin = isBootstrappedAdmin || isAdminDoc || userProfile?.role === 'admin';

  const logActivity = useCallback(
    async (action: string, target: string, category: ActivityLog['category']) => {
      if (!auth.currentUser?.emailVerified) return;
      const logId = sanitizeDocId(`log_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`);
      try {
        await setDoc(doc(db, 'activity_logs', logId), {
          actorId: auth.currentUser.uid,
          actorName: clampStr(auth.currentUser.displayName || auth.currentUser.email || 'User', 100),
          action: clampStr(action, 180),
          target: clampStr(target, 180),
          category,
          createdAt: serverTimestamp(),
        });
      } catch {
        // Non-blocking audit log write
      }
    },
    [],
  );

  // Auth listener & profile hydration
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (!user) {
        setUserProfile(null);
        setIsAdminDoc(false);
        setFsStudyTasks(null);
        setExamPlan(null);
        setFeedbackItems([]);
        setAllUsers([]);
        setActivityLogs([]);
        setAuthReady(true);
        return;
      }

      try {
        // Check admin doc
        const adminSnap = await getDoc(doc(db, 'admins', user.uid));
        setIsAdminDoc(adminSnap.exists());

        // Check or create user profile
        const userRef = doc(db, 'users', user.uid);
        const profileSnap = await getDoc(userRef);
        const isBoot =
          user.emailVerified && user.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase();

        if (profileSnap.exists()) {
          const data = profileSnap.data() as Omit<UserProfile, 'id'>;
          setUserProfile({
            id: profileSnap.id,
            ...data,
            createdAtLabel: formatTimestamp(data.createdAt),
          });
        } else if (user.emailVerified) {
          const pendingOnboardingRaw = sessionStorage.getItem('studentsolve_onboarding');
          let branch = 'Computer Science (CSE)';
          let semester = 'Semester 3';
          let preferredName = user.displayName || user.email?.split('@')[0] || 'Student';
          if (pendingOnboardingRaw) {
            try {
              const parsed = JSON.parse(pendingOnboardingRaw) as {
                branch?: string;
                semester?: string;
                displayName?: string;
              };
              if (parsed.branch) branch = parsed.branch;
              if (parsed.semester) semester = parsed.semester;
              if (parsed.displayName) preferredName = parsed.displayName;
            } catch {
              // ignore
            }
            sessionStorage.removeItem('studentsolve_onboarding');
          }

          const newProfilePayload = {
            uid: user.uid,
            displayName: clampStr(preferredName, BLUEPRINT_LIMITS.displayName),
            email: clampStr(user.email || 'student@studentsolve.edu', BLUEPRINT_LIMITS.email),
            photoURL: clampStr(user.photoURL || '', 500),
            branch: clampStr(branch, BLUEPRINT_LIMITS.branch),
            semester: clampStr(semester, BLUEPRINT_LIMITS.semester),
            role: isBoot ? ('admin' as const) : ('student' as const),
            status: 'Active' as const,
            savedCgpa: 0,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          await setDoc(userRef, newProfilePayload);
          setUserProfile({
            id: user.uid,
            ...newProfilePayload,
            createdAtLabel: 'Just now',
          });
        }
      } catch (err) {
        console.error('Profile hydration error:', err);
      } finally {
        setAuthReady(true);
      }
    });

    return () => unsub();
  }, []);

  // Public & Catalog Firestore listeners (rules-compliant queries)
  useEffect(() => {
    if (!authReady) return;

    const matQ = isBootstrappedAdmin
      ? collection(db, 'study_materials')
      : query(collection(db, 'study_materials'), where('status', '==', 'Active'));
    const unsubMat = onSnapshot(
      matQ,
      (snap) => {
        setFsMaterials(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<StudyMaterial, 'id'>) })));
      },
      (err) => {
        console.warn('study_materials listener error:', err.message);
      },
    );

    const quesQ = isBootstrappedAdmin
      ? collection(db, 'questions')
      : query(collection(db, 'questions'), where('status', '==', 'Active'));
    const unsubQues = onSnapshot(
      quesQ,
      (snap) => {
        setFsQuestions(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<QuestionItem, 'id'>) })));
      },
      (err) => {
        console.warn('questions listener error:', err.message);
      },
    );

    const projQ = isBootstrappedAdmin
      ? collection(db, 'projects')
      : query(collection(db, 'projects'), where('status', '==', 'Active'));
    const unsubProj = onSnapshot(
      projQ,
      (snap) => {
        setFsProjects(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<EngineeringProject, 'id'>) })));
      },
      (err) => {
        console.warn('projects listener error:', err.message);
      },
    );

    const annQ = isBootstrappedAdmin
      ? collection(db, 'announcements')
      : query(collection(db, 'announcements'), where('status', '==', 'Published'));
    const unsubAnn = onSnapshot(
      annQ,
      (snap) => {
        setFsAnnouncements(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Announcement, 'id'>) })));
      },
      (err) => {
        console.warn('announcements listener error:', err.message);
      },
    );

    const toolQ = isBootstrappedAdmin
      ? collection(db, 'tool_configs')
      : query(collection(db, 'tool_configs'), where('status', '==', 'Active'));
    const unsubTools = onSnapshot(
      toolQ,
      (snap) => {
        setFsToolConfigs(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ToolConfig, 'id'>) })));
      },
      (err) => {
        console.warn('tool_configs listener error:', err.message);
      },
    );

    const pageQ = isBootstrappedAdmin
      ? collection(db, 'site_pages')
      : query(collection(db, 'site_pages'), where('status', '==', 'Published'));
    const unsubPages = onSnapshot(
      pageQ,
      (snap) => {
        setFsSitePages(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SitePage, 'id'>) })));
      },
      (err) => {
        console.warn('site_pages listener error:', err.message);
      },
    );

    const unsubSettings = onSnapshot(
      doc(db, 'site_settings', 'general'),
      (snap) => {
        if (snap.exists()) {
          setFsSettings(snap.data() as SiteSettings);
        }
      },
      (err) => {
        console.warn('site_settings listener error:', err.message);
      },
    );

    return () => {
      unsubMat();
      unsubQues();
      unsubProj();
      unsubAnn();
      unsubTools();
      unsubPages();
      unsubSettings();
    };
  }, [authReady, isBootstrappedAdmin]);

  // Authenticated user & Admin-only listeners
  useEffect(() => {
    if (!authReady || !firebaseUser) return;

    const unsubProfile = onSnapshot(
      doc(db, 'users', firebaseUser.uid),
      (snap) => {
        if (snap.exists()) {
          const d = snap.data() as Omit<UserProfile, 'id'>;
          setUserProfile({ id: snap.id, ...d, createdAtLabel: formatTimestamp(d.createdAt) });
        }
      },
      (err) => console.warn('own profile listener error:', err.message),
    );

    const unsubStudy = onSnapshot(
      query(collection(db, 'study_plans'), where('userId', '==', firebaseUser.uid)),
      (snap) => {
        setFsStudyTasks(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<StudyPlanTask, 'id'>) })));
      },
      (err) => console.warn('study_plans listener error:', err.message),
    );

    const unsubExam = onSnapshot(
      query(collection(db, 'exam_plans'), where('userId', '==', firebaseUser.uid)),
      (snap) => {
        if (!snap.empty) {
          const first = snap.docs[0];
          setExamPlan({ id: first.id, ...(first.data() as Omit<ExamPlan, 'id'>) });
        } else {
          setExamPlan(null);
        }
      },
      (err) => console.warn('exam_plans listener error:', err.message),
    );

    const fbQ = isBootstrappedAdmin
      ? collection(db, 'feedback')
      : query(collection(db, 'feedback'), where('userId', '==', firebaseUser.uid));
    const unsubFeedback = onSnapshot(
      fbQ,
      (snap) => {
        setFeedbackItems(
          snap.docs.map((d) => {
            const data = d.data() as Omit<FeedbackItem, 'id'>;
            return { id: d.id, ...data, dateLabel: formatTimestamp(data.createdAt) };
          }),
        );
      },
      (err) => console.warn('feedback listener error:', err.message),
    );

    let unsubUsers = () => {};
    let unsubLogs = () => {};

    if (isBootstrappedAdmin) {
      unsubUsers = onSnapshot(
        collection(db, 'users'),
        (snap) => {
          setAllUsers(
            snap.docs.map((d) => {
              const data = d.data() as Omit<UserProfile, 'id'>;
              return { id: d.id, ...data, createdAtLabel: formatTimestamp(data.createdAt) };
            }),
          );
        },
        (err) => console.warn('users list error:', err.message),
      );

      unsubLogs = onSnapshot(
        collection(db, 'activity_logs'),
        (snap) => {
          setActivityLogs(
            snap.docs.map((d) => {
              const data = d.data() as Omit<ActivityLog, 'id'>;
              return { id: d.id, ...data, timeLabel: formatTimestamp(data.createdAt) };
            }),
          );
        },
        (err) => console.warn('activity_logs list error:', err.message),
      );
    }

    return () => {
      unsubProfile();
      unsubStudy();
      unsubExam();
      unsubFeedback();
      unsubUsers();
      unsubLogs();
    };
  }, [authReady, firebaseUser, isBootstrappedAdmin]);

  // Seed Firestore Catalog (for Admin)
  const seedDatabaseCatalog = useCallback(async () => {
    if (!auth.currentUser || !isAdmin) {
      pushToast('Only administrators can seed the Firestore catalog.', 'error');
      return;
    }
    setSeeding(true);
    const uid = auth.currentUser.uid;
    try {
      const batch = writeBatch(db);

      for (const m of SEED_STUDY_MATERIALS) {
        batch.set(doc(db, 'study_materials', m.id), {
          title: m.title,
          subtitle: m.subtitle,
          branch: m.branch,
          semester: m.semester,
          subject: m.subject,
          materialType: m.materialType,
          fileSize: m.fileSize,
          content: m.content,
          views: m.views,
          downloads: m.downloads,
          status: m.status,
          createdBy: uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      for (const qItem of SEED_QUESTIONS) {
        batch.set(doc(db, 'questions', qItem.id), {
          title: qItem.title,
          type: qItem.type,
          branch: qItem.branch,
          semester: qItem.semester,
          subject: qItem.subject,
          chapter: qItem.chapter,
          difficulty: qItem.difficulty,
          options: qItem.options,
          correctOptionIndex: qItem.correctOptionIndex,
          solution: qItem.solution,
          marks: qItem.marks,
          year: qItem.year,
          uses: qItem.uses,
          status: qItem.status,
          createdBy: uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      for (const p of SEED_PROJECTS) {
        batch.set(doc(db, 'projects', p.id), {
          title: p.title,
          category: p.category,
          branch: p.branch,
          semester: p.semester,
          projectType: p.projectType,
          description: p.description,
          abstract: p.abstract,
          techStack: p.techStack,
          sourceCode: p.sourceCode,
          codeLanguage: p.codeLanguage,
          reportSummary: p.reportSummary,
          downloads: p.downloads,
          views: p.views,
          status: p.status,
          createdBy: uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      for (const a of SEED_ANNOUNCEMENTS) {
        batch.set(doc(db, 'announcements', a.id), {
          title: a.title,
          content: a.content,
          category: a.category,
          priority: a.priority,
          status: a.status,
          pinned: a.pinned,
          publishedDate: a.publishedDate,
          views: a.views,
          createdBy: uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      for (const t of SEED_TOOL_CONFIGS) {
        batch.set(doc(db, 'tool_configs', t.id), {
          toolKey: t.toolKey,
          name: t.name,
          category: t.category,
          description: t.description,
          status: t.status,
          totalUses: t.totalUses,
          updatedAt: serverTimestamp(),
        });
      }

      for (const sp of SEED_SITE_PAGES) {
        batch.set(doc(db, 'site_pages', sp.id), {
          title: sp.title,
          pageType: sp.pageType,
          slug: sp.slug,
          content: sp.content,
          status: sp.status,
          views: sp.views,
          createdBy: uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      batch.set(doc(db, 'site_settings', 'general'), {
        ...DEFAULT_SITE_SETTINGS,
        updatedAt: serverTimestamp(),
      });

      await batch.commit();
      await logActivity('Seeded initial StudentSolve catalog', 'Firestore Database', 'Settings');
      pushToast('Firestore catalog initialized with starter materials, questions, projects, and tools!', 'success');
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'batch_seed');
    } finally {
      setSeeding(false);
    }
  }, [isAdmin, logActivity, pushToast]);

  // Auto-seed once when bootstrapped admin signs in and Firestore has 0 study_materials
  useEffect(() => {
    if (!authReady || !isBootstrappedAdmin || seeding) return;
    const checkAndSeed = async () => {
      try {
        const snap = await getDocs(collection(db, 'study_materials'));
        if (snap.empty) {
          await seedDatabaseCatalog();
        }
      } catch {
        // ignore if already handled
      }
    };
    void checkAndSeed();
  }, [authReady, isBootstrappedAdmin, seeding, seedDatabaseCatalog]);

  const signInWithGoogle = useCallback(
    async (onboarding?: { branch?: string; semester?: string; displayName?: string }) => {
      try {
        if (onboarding) {
          sessionStorage.setItem('studentsolve_onboarding', JSON.stringify(onboarding));
        }
        const cred = await signInWithPopup(auth, googleProvider);
        pushToast(`Welcome, ${cred.user.displayName || 'Student'}!`, 'success');
        navigate('home');
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Google Sign-In failed.';
        if (!msg.includes('popup-closed-by-user')) {
          pushToast(msg, 'error');
        }
      }
    },
    [navigate, pushToast],
  );

  const logout = useCallback(async () => {
    await signOut(auth);
    pushToast('Signed out successfully.', 'info');
    navigate('home');
  }, [navigate, pushToast]);

  const updateOwnProfile = useCallback(
    async (patch: { displayName?: string; branch?: string; semester?: string; savedCgpa?: number }) => {
      if (!auth.currentUser) {
        pushToast('Please sign in to save your profile.', 'error');
        return;
      }
      const path = `users/${auth.currentUser.uid}`;
      try {
        const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
        if (typeof patch.displayName === 'string' && patch.displayName.trim()) {
          payload.displayName = clampStr(patch.displayName, BLUEPRINT_LIMITS.displayName);
        }
        if (typeof patch.branch === 'string' && patch.branch.trim()) {
          payload.branch = clampStr(patch.branch, BLUEPRINT_LIMITS.branch);
        }
        if (typeof patch.semester === 'string' && patch.semester.trim()) {
          payload.semester = clampStr(patch.semester, BLUEPRINT_LIMITS.semester);
        }
        if (typeof patch.savedCgpa === 'number' && !Number.isNaN(patch.savedCgpa)) {
          payload.savedCgpa = Math.max(0, Math.min(10, Number(patch.savedCgpa.toFixed(2))));
        }
        await updateDoc(doc(db, 'users', auth.currentUser.uid), payload);
        pushToast('Profile updated!', 'success');
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    },
    [pushToast],
  );

  const isFirestoreSeeded = fsMaterials.length > 0;
  const materials = isFirestoreSeeded ? fsMaterials : SEED_STUDY_MATERIALS;
  const questions = fsQuestions.length > 0 ? fsQuestions : SEED_QUESTIONS;
  const projects = fsProjects.length > 0 ? fsProjects : SEED_PROJECTS;
  const announcements = fsAnnouncements.length > 0 ? fsAnnouncements : SEED_ANNOUNCEMENTS;
  const toolConfigs = fsToolConfigs.length > 0 ? fsToolConfigs : SEED_TOOL_CONFIGS;
  const sitePages = fsSitePages.length > 0 ? fsSitePages : SEED_SITE_PAGES;
  const siteSettings = fsSettings || DEFAULT_SITE_SETTINGS;
  const studyTasks = firebaseUser && fsStudyTasks !== null ? fsStudyTasks : localStudyTasks;

  // Counter helpers (safe +1 increment in Firestore if seeded & verified user)
  const incrementMaterialCounter = useCallback(
    async (id: string, field: 'views' | 'downloads') => {
      if (!auth.currentUser?.emailVerified || !isFirestoreSeeded) return;
      const target = fsMaterials.find((m) => m.id === id);
      if (!target) return;
      try {
        await updateDoc(doc(db, 'study_materials', id), {
          [field]: (target[field] || 0) + 1,
          updatedAt: serverTimestamp(),
        });
      } catch {
        // non-blocking metric update
      }
    },
    [fsMaterials, isFirestoreSeeded],
  );

  const incrementProjectCounter = useCallback(
    async (id: string, field: 'views' | 'downloads') => {
      if (!auth.currentUser?.emailVerified || fsProjects.length === 0) return;
      const target = fsProjects.find((p) => p.id === id);
      if (!target) return;
      try {
        await updateDoc(doc(db, 'projects', id), {
          [field]: (target[field] || 0) + 1,
          updatedAt: serverTimestamp(),
        });
      } catch {
        // non-blocking
      }
    },
    [fsProjects],
  );

  const incrementQuestionUses = useCallback(
    async (id: string) => {
      if (!auth.currentUser?.emailVerified || fsQuestions.length === 0) return;
      const target = fsQuestions.find((q) => q.id === id);
      if (!target) return;
      try {
        await updateDoc(doc(db, 'questions', id), {
          uses: (target.uses || 0) + 1,
          updatedAt: serverTimestamp(),
        });
      } catch {
        // non-blocking
      }
    },
    [fsQuestions],
  );

  const incrementToolUses = useCallback(
    async (toolKey: ToolKey) => {
      if (!auth.currentUser?.emailVerified || fsToolConfigs.length === 0) return;
      const target = fsToolConfigs.find((t) => t.toolKey === toolKey);
      if (!target) return;
      try {
        await updateDoc(doc(db, 'tool_configs', target.id), {
          totalUses: (target.totalUses || 0) + 1,
          updatedAt: serverTimestamp(),
        });
      } catch {
        // non-blocking
      }
    },
    [fsToolConfigs],
  );

  // Study Planner Tasks (persisted to Firestore if signed in, local state otherwise)
  const addStudyTask = useCallback(
    async (task: Omit<StudyPlanTask, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => {
      const id = sanitizeDocId(`task_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
      if (!auth.currentUser?.emailVerified) {
        setLocalStudyTasks((prev) => [{ ...task, id, userId: 'guest' }, ...prev]);
        pushToast('Task added to your session planner. Sign in to sync across devices.', 'info');
        return;
      }
      const path = `study_plans/${id}`;
      try {
        await setDoc(doc(db, 'study_plans', id), {
          userId: auth.currentUser.uid,
          subject: clampStr(task.subject, 80),
          taskTitle: clampStr(task.taskTitle, BLUEPRINT_LIMITS.taskTitle),
          durationHours: Math.max(0.5, Math.min(24, Number(task.durationHours) || 1)),
          semester: clampStr(task.semester, BLUEPRINT_LIMITS.semester),
          dueDate: clampStr(task.dueDate, 30),
          completed: Boolean(task.completed),
          goalTag: clampStr(task.goalTag || 'Complete Syllabus', 60),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        pushToast('Study task saved to your plan!', 'success');
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
      }
    },
    [pushToast],
  );

  const toggleStudyTask = useCallback(
    async (taskId: string) => {
      if (!auth.currentUser?.emailVerified) {
        setLocalStudyTasks((prev) =>
          prev.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t)),
        );
        return;
      }
      const existing = fsStudyTasks?.find((t) => t.id === taskId);
      if (!existing) return;
      const path = `study_plans/${taskId}`;
      try {
        await updateDoc(doc(db, 'study_plans', taskId), {
          completed: !existing.completed,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    },
    [fsStudyTasks],
  );

  const deleteStudyTask = useCallback(
    async (taskId: string) => {
      if (!auth.currentUser?.emailVerified) {
        setLocalStudyTasks((prev) => prev.filter((t) => t.id !== taskId));
        return;
      }
      const path = `study_plans/${taskId}`;
      try {
        await deleteDoc(doc(db, 'study_plans', taskId));
        pushToast('Task removed.', 'info');
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [pushToast],
  );

  // Exam Plan (persisted to Firestore for signed-in users)
  const saveExamPlan = useCallback(
    async (plan: Omit<ExamPlan, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => {
      if (!auth.currentUser?.emailVerified) {
        setExamPlan({ ...plan, id: 'local_exam_plan', userId: 'guest' });
        pushToast('Exam roadmap generated! Sign in to save permanently.', 'info');
        return;
      }
      const planId = sanitizeDocId(`exam_${auth.currentUser.uid}`);
      const path = `exam_plans/${planId}`;
      const existingSnap = await getDoc(doc(db, 'exam_plans', planId));
      const cleanSubjects = plan.subjects.slice(0, 10).map((s) => clampStr(s, 80));
      const cleanSteps = plan.completedSteps.slice(0, 4).map((s) => clampStr(s, 60));
      try {
        if (existingSnap.exists()) {
          await updateDoc(doc(db, 'exam_plans', planId), {
            examType: clampStr(plan.examType, 60),
            semester: clampStr(plan.semester, 30),
            subjects: cleanSubjects,
            examDate: clampStr(plan.examDate, 30),
            dailyHours: Math.max(1, Math.min(24, Number(plan.dailyHours) || 4)),
            durationDays: Math.max(1, Math.min(365, Number(plan.durationDays) || 30)),
            completedSteps: cleanSteps,
            practiceTestsDone: Math.max(0, Math.min(500, Number(plan.practiceTestsDone) || 0)),
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(doc(db, 'exam_plans', planId), {
            userId: auth.currentUser.uid,
            examType: clampStr(plan.examType, 60),
            semester: clampStr(plan.semester, 30),
            subjects: cleanSubjects,
            examDate: clampStr(plan.examDate, 30),
            dailyHours: Math.max(1, Math.min(24, Number(plan.dailyHours) || 4)),
            durationDays: Math.max(1, Math.min(365, Number(plan.durationDays) || 30)),
            completedSteps: cleanSteps,
            practiceTestsDone: Math.max(0, Math.min(500, Number(plan.practiceTestsDone) || 0)),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
        pushToast('Exam preparation roadmap saved!', 'success');
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    },
    [pushToast],
  );

  // Student Feedback submission
  const submitFeedback = useCallback(
    async (input: { category: FeedbackItem['category']; message: string; rating: number }) => {
      if (!auth.currentUser?.emailVerified) {
        pushToast('Please sign in with Google to submit feedback.', 'error');
        return;
      }
      const id = sanitizeDocId(`fb_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
      const path = `feedback/${id}`;
      try {
        await setDoc(doc(db, 'feedback', id), {
          userId: auth.currentUser.uid,
          userName: clampStr(
            userProfile?.displayName || auth.currentUser.displayName || 'Student',
            BLUEPRINT_LIMITS.displayName,
          ),
          category: input.category,
          message: clampStr(input.message, BLUEPRINT_LIMITS.feedbackMessage),
          rating: Math.max(1, Math.min(5, Math.round(input.rating))),
          status: 'Pending',
          adminReply: '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        pushToast('Thank you! Your feedback has been submitted.', 'success');
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
      }
    },
    [pushToast, userProfile?.displayName],
  );

  // Admin CRUD: Study Materials
  const saveMaterial = useCallback(
    async (item: Omit<StudyMaterial, 'id' | 'createdBy' | 'createdAt' | 'updatedAt'>, existingId?: string) => {
      if (!auth.currentUser || !isAdmin) return;
      const id = existingId || sanitizeDocId(`mat_${Date.now()}`);
      const path = `study_materials/${id}`;
      try {
        if (existingId && fsMaterials.some((m) => m.id === existingId)) {
          await updateDoc(doc(db, 'study_materials', id), {
            title: clampStr(item.title, BLUEPRINT_LIMITS.materialTitle),
            subtitle: clampStr(item.subtitle, BLUEPRINT_LIMITS.materialSubtitle),
            branch: clampStr(item.branch, BLUEPRINT_LIMITS.branch),
            semester: clampStr(item.semester, BLUEPRINT_LIMITS.semester),
            subject: clampStr(item.subject, BLUEPRINT_LIMITS.materialSubject),
            materialType: item.materialType,
            fileSize: clampStr(item.fileSize, 24),
            content: clampStr(item.content, BLUEPRINT_LIMITS.materialContent),
            views: Math.max(0, Number(item.views) || 0),
            downloads: Math.max(0, Number(item.downloads) || 0),
            status: item.status,
            updatedAt: serverTimestamp(),
          });
          await logActivity('Updated study material', item.title, 'Material');
          pushToast('Study material updated.', 'success');
        } else {
          await setDoc(doc(db, 'study_materials', id), {
            title: clampStr(item.title, BLUEPRINT_LIMITS.materialTitle),
            subtitle: clampStr(item.subtitle, BLUEPRINT_LIMITS.materialSubtitle),
            branch: clampStr(item.branch, BLUEPRINT_LIMITS.branch),
            semester: clampStr(item.semester, BLUEPRINT_LIMITS.semester),
            subject: clampStr(item.subject, BLUEPRINT_LIMITS.materialSubject),
            materialType: item.materialType,
            fileSize: clampStr(item.fileSize, 24),
            content: clampStr(item.content, BLUEPRINT_LIMITS.materialContent),
            views: Math.max(0, Number(item.views) || 0),
            downloads: Math.max(0, Number(item.downloads) || 0),
            status: item.status,
            createdBy: auth.currentUser.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          await logActivity('Uploaded new study material', item.title, 'Material');
          pushToast('Study material uploaded!', 'success');
        }
      } catch (error) {
        handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, path);
      }
    },
    [fsMaterials, isAdmin, logActivity, pushToast],
  );

  const deleteMaterial = useCallback(
    async (id: string) => {
      if (!isAdmin) return;
      const path = `study_materials/${id}`;
      try {
        await deleteDoc(doc(db, 'study_materials', id));
        await logActivity('Deleted study material', id, 'Material');
        pushToast('Study material deleted.', 'info');
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [isAdmin, logActivity, pushToast],
  );

  // Admin CRUD: Questions
  const saveQuestion = useCallback(
    async (item: Omit<QuestionItem, 'id' | 'createdBy' | 'createdAt' | 'updatedAt'>, existingId?: string) => {
      if (!auth.currentUser || !isAdmin) return;
      const id = existingId || sanitizeDocId(`q_${Date.now()}`);
      const path = `questions/${id}`;
      const cleanOptions = item.options.slice(0, 4).map((o) => clampStr(o, 200));
      try {
        if (existingId && fsQuestions.some((q) => q.id === existingId)) {
          await updateDoc(doc(db, 'questions', id), {
            title: clampStr(item.title, BLUEPRINT_LIMITS.questionTitle),
            type: item.type,
            branch: clampStr(item.branch, BLUEPRINT_LIMITS.branch),
            semester: clampStr(item.semester, BLUEPRINT_LIMITS.semester),
            subject: clampStr(item.subject, BLUEPRINT_LIMITS.materialSubject),
            chapter: clampStr(item.chapter, 100),
            difficulty: item.difficulty,
            options: cleanOptions,
            correctOptionIndex: Math.max(-1, Math.min(3, Number(item.correctOptionIndex))),
            solution: clampStr(item.solution, BLUEPRINT_LIMITS.questionSolution),
            marks: Math.max(0, Math.min(100, Number(item.marks) || 1)),
            year: clampStr(item.year || '2026', 20),
            uses: Math.max(0, Number(item.uses) || 0),
            status: item.status,
            updatedAt: serverTimestamp(),
          });
          await logActivity('Updated question', item.title.slice(0, 60), 'Question');
          pushToast('Question updated.', 'success');
        } else {
          await setDoc(doc(db, 'questions', id), {
            title: clampStr(item.title, BLUEPRINT_LIMITS.questionTitle),
            type: item.type,
            branch: clampStr(item.branch, BLUEPRINT_LIMITS.branch),
            semester: clampStr(item.semester, BLUEPRINT_LIMITS.semester),
            subject: clampStr(item.subject, BLUEPRINT_LIMITS.materialSubject),
            chapter: clampStr(item.chapter, 100),
            difficulty: item.difficulty,
            options: cleanOptions,
            correctOptionIndex: Math.max(-1, Math.min(3, Number(item.correctOptionIndex))),
            solution: clampStr(item.solution, BLUEPRINT_LIMITS.questionSolution),
            marks: Math.max(0, Math.min(100, Number(item.marks) || 1)),
            year: clampStr(item.year || '2026', 20),
            uses: Math.max(0, Number(item.uses) || 0),
            status: item.status,
            createdBy: auth.currentUser.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          await logActivity('Added question to Question Bank', item.title.slice(0, 60), 'Question');
          pushToast('Question added!', 'success');
        }
      } catch (error) {
        handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, path);
      }
    },
    [fsQuestions, isAdmin, logActivity, pushToast],
  );

  const deleteQuestion = useCallback(
    async (id: string) => {
      if (!isAdmin) return;
      const path = `questions/${id}`;
      try {
        await deleteDoc(doc(db, 'questions', id));
        await logActivity('Deleted question', id, 'Question');
        pushToast('Question deleted.', 'info');
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [isAdmin, logActivity, pushToast],
  );

  // Admin CRUD: Projects
  const saveProject = useCallback(
    async (item: Omit<EngineeringProject, 'id' | 'createdBy' | 'createdAt' | 'updatedAt'>, existingId?: string) => {
      if (!auth.currentUser || !isAdmin) return;
      const id = existingId || sanitizeDocId(`proj_${Date.now()}`);
      const path = `projects/${id}`;
      const cleanStack = item.techStack.slice(0, 10).map((t) => clampStr(t, 60)).filter(Boolean);
      try {
        if (existingId && fsProjects.some((p) => p.id === existingId)) {
          await updateDoc(doc(db, 'projects', id), {
            title: clampStr(item.title, BLUEPRINT_LIMITS.projectTitle),
            category: clampStr(item.category, 60),
            branch: clampStr(item.branch, BLUEPRINT_LIMITS.branch),
            semester: clampStr(item.semester, BLUEPRINT_LIMITS.semester),
            projectType: clampStr(item.projectType, 40),
            description: clampStr(item.description, BLUEPRINT_LIMITS.projectDescription),
            abstract: clampStr(item.abstract, BLUEPRINT_LIMITS.projectAbstract),
            techStack: cleanStack.length > 0 ? cleanStack : ['Engineering'],
            sourceCode: clampStr(item.sourceCode, BLUEPRINT_LIMITS.projectSourceCode),
            codeLanguage: clampStr(item.codeLanguage, 30),
            reportSummary: clampStr(item.reportSummary, BLUEPRINT_LIMITS.projectReportSummary),
            downloads: Math.max(0, Number(item.downloads) || 0),
            views: Math.max(0, Number(item.views) || 0),
            status: item.status,
            updatedAt: serverTimestamp(),
          });
          await logActivity('Updated project', item.title, 'Project');
          pushToast('Project updated.', 'success');
        } else {
          await setDoc(doc(db, 'projects', id), {
            title: clampStr(item.title, BLUEPRINT_LIMITS.projectTitle),
            category: clampStr(item.category, 60),
            branch: clampStr(item.branch, BLUEPRINT_LIMITS.branch),
            semester: clampStr(item.semester, BLUEPRINT_LIMITS.semester),
            projectType: clampStr(item.projectType, 40),
            description: clampStr(item.description, BLUEPRINT_LIMITS.projectDescription),
            abstract: clampStr(item.abstract, BLUEPRINT_LIMITS.projectAbstract),
            techStack: cleanStack.length > 0 ? cleanStack : ['Engineering'],
            sourceCode: clampStr(item.sourceCode, BLUEPRINT_LIMITS.projectSourceCode),
            codeLanguage: clampStr(item.codeLanguage, 30),
            reportSummary: clampStr(item.reportSummary, BLUEPRINT_LIMITS.projectReportSummary),
            downloads: Math.max(0, Number(item.downloads) || 0),
            views: Math.max(0, Number(item.views) || 0),
            status: item.status,
            createdBy: auth.currentUser.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          await logActivity('Added new project', item.title, 'Project');
          pushToast('Project published!', 'success');
        }
      } catch (error) {
        handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, path);
      }
    },
    [fsProjects, isAdmin, logActivity, pushToast],
  );

  const deleteProject = useCallback(
    async (id: string) => {
      if (!isAdmin) return;
      const path = `projects/${id}`;
      try {
        await deleteDoc(doc(db, 'projects', id));
        await logActivity('Deleted project', id, 'Project');
        pushToast('Project deleted.', 'info');
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [isAdmin, logActivity, pushToast],
  );

  // Admin CRUD: Announcements
  const saveAnnouncement = useCallback(
    async (item: Omit<Announcement, 'id' | 'createdBy' | 'createdAt' | 'updatedAt'>, existingId?: string) => {
      if (!auth.currentUser || !isAdmin) return;
      const id = existingId || sanitizeDocId(`ann_${Date.now()}`);
      const path = `announcements/${id}`;
      try {
        if (existingId && fsAnnouncements.some((a) => a.id === existingId)) {
          await updateDoc(doc(db, 'announcements', id), {
            title: clampStr(item.title, BLUEPRINT_LIMITS.announcementTitle),
            content: clampStr(item.content, BLUEPRINT_LIMITS.announcementContent),
            category: item.category,
            priority: item.priority,
            status: item.status,
            pinned: Boolean(item.pinned),
            publishedDate: clampStr(item.publishedDate, 30),
            views: Math.max(0, Number(item.views) || 0),
            updatedAt: serverTimestamp(),
          });
          await logActivity('Updated announcement', item.title, 'Announcement');
          pushToast('Announcement updated.', 'success');
        } else {
          await setDoc(doc(db, 'announcements', id), {
            title: clampStr(item.title, BLUEPRINT_LIMITS.announcementTitle),
            content: clampStr(item.content, BLUEPRINT_LIMITS.announcementContent),
            category: item.category,
            priority: item.priority,
            status: item.status,
            pinned: Boolean(item.pinned),
            publishedDate: clampStr(item.publishedDate, 30),
            views: Math.max(0, Number(item.views) || 0),
            createdBy: auth.currentUser.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          await logActivity('Published announcement', item.title, 'Announcement');
          pushToast('Announcement saved!', 'success');
        }
      } catch (error) {
        handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, path);
      }
    },
    [fsAnnouncements, isAdmin, logActivity, pushToast],
  );

  const deleteAnnouncement = useCallback(
    async (id: string) => {
      if (!isAdmin) return;
      const path = `announcements/${id}`;
      try {
        await deleteDoc(doc(db, 'announcements', id));
        await logActivity('Deleted announcement', id, 'Announcement');
        pushToast('Announcement deleted.', 'info');
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [isAdmin, logActivity, pushToast],
  );

  // Admin CRUD: Site Pages
  const saveSitePage = useCallback(
    async (item: Omit<SitePage, 'id' | 'createdBy' | 'createdAt' | 'updatedAt'>, existingId?: string) => {
      if (!auth.currentUser || !isAdmin) return;
      const id = existingId || sanitizeDocId(`page_${Date.now()}`);
      const path = `site_pages/${id}`;
      try {
        if (existingId && fsSitePages.some((p) => p.id === existingId)) {
          await updateDoc(doc(db, 'site_pages', id), {
            title: clampStr(item.title, BLUEPRINT_LIMITS.pageTitle),
            pageType: item.pageType,
            slug: clampStr(item.slug, 100),
            content: clampStr(item.content, BLUEPRINT_LIMITS.pageContent),
            status: item.status,
            views: Math.max(0, Number(item.views) || 0),
            updatedAt: serverTimestamp(),
          });
          await logActivity('Updated website page', item.title, 'Content');
          pushToast('Page updated.', 'success');
        } else {
          await setDoc(doc(db, 'site_pages', id), {
            title: clampStr(item.title, BLUEPRINT_LIMITS.pageTitle),
            pageType: item.pageType,
            slug: clampStr(item.slug, 100),
            content: clampStr(item.content, BLUEPRINT_LIMITS.pageContent),
            status: item.status,
            views: Math.max(0, Number(item.views) || 0),
            createdBy: auth.currentUser.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          await logActivity('Created website page', item.title, 'Content');
          pushToast('Page created!', 'success');
        }
      } catch (error) {
        handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, path);
      }
    },
    [fsSitePages, isAdmin, logActivity, pushToast],
  );

  const deleteSitePage = useCallback(
    async (id: string) => {
      if (!isAdmin) return;
      const path = `site_pages/${id}`;
      try {
        await deleteDoc(doc(db, 'site_pages', id));
        await logActivity('Deleted website page', id, 'Content');
        pushToast('Page deleted.', 'info');
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [isAdmin, logActivity, pushToast],
  );

  // Admin: Tool Configs
  const updateToolConfig = useCallback(
    async (id: string, patch: Partial<Pick<ToolConfig, 'status' | 'name' | 'description' | 'category'>>) => {
      if (!isAdmin) return;
      const path = `tool_configs/${id}`;
      try {
        const existing = fsToolConfigs.find((t) => t.id === id);
        if (!existing) {
          const seedItem = SEED_TOOL_CONFIGS.find((t) => t.id === id);
          if (!seedItem) return;
          await setDoc(doc(db, 'tool_configs', id), {
            ...seedItem,
            ...patch,
            updatedAt: serverTimestamp(),
          });
        } else {
          await updateDoc(doc(db, 'tool_configs', id), {
            ...patch,
            updatedAt: serverTimestamp(),
          });
        }
        await logActivity('Updated student tool configuration', id, 'Tool');
        pushToast('Tool status updated.', 'success');
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    },
    [fsToolConfigs, isAdmin, logActivity, pushToast],
  );

  // Admin: User Management
  const updateUserAdmin = useCallback(
    async (uid: string, patch: Partial<Pick<UserProfile, 'role' | 'status' | 'branch' | 'semester' | 'displayName'>>) => {
      if (!isAdmin) return;
      const path = `users/${uid}`;
      try {
        await updateDoc(doc(db, 'users', uid), {
          ...patch,
          updatedAt: serverTimestamp(),
        });
        // Sync /admins/{uid} when toggling role
        if (patch.role === 'admin') {
          const u = allUsers.find((usr) => usr.uid === uid);
          if (u) {
            await setDoc(doc(db, 'admins', uid), {
              uid,
              email: u.email,
              createdAt: serverTimestamp(),
            });
          }
        } else if (patch.role === 'student' && uid !== auth.currentUser?.uid) {
          await deleteDoc(doc(db, 'admins', uid)).catch(() => {});
        }
        await logActivity('Updated user account', uid, 'User');
        pushToast('User updated.', 'success');
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    },
    [allUsers, isAdmin, logActivity, pushToast],
  );

  const deleteUserAdmin = useCallback(
    async (uid: string) => {
      if (!isAdmin) return;
      const path = `users/${uid}`;
      try {
        await deleteDoc(doc(db, 'users', uid));
        await logActivity('Removed user record', uid, 'User');
        pushToast('User removed.', 'info');
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [isAdmin, logActivity, pushToast],
  );

  // Admin: Feedback Management
  const updateFeedbackAdmin = useCallback(
    async (id: string, patch: { status: FeedbackItem['status']; adminReply: string }) => {
      if (!isAdmin) return;
      const path = `feedback/${id}`;
      try {
        await updateDoc(doc(db, 'feedback', id), {
          status: patch.status,
          adminReply: clampStr(patch.adminReply, BLUEPRINT_LIMITS.adminReply),
          updatedAt: serverTimestamp(),
        });
        pushToast('Feedback updated.', 'success');
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    },
    [isAdmin, pushToast],
  );

  const deleteFeedback = useCallback(
    async (id: string) => {
      const path = `feedback/${id}`;
      try {
        await deleteDoc(doc(db, 'feedback', id));
        pushToast('Feedback deleted.', 'info');
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [pushToast],
  );

  // Admin: Site Settings
  const saveSiteSettings = useCallback(
    async (settings: SiteSettings) => {
      if (!isAdmin) return;
      const path = 'site_settings/general';
      try {
        await setDoc(doc(db, 'site_settings', 'general'), {
          websiteName: clampStr(settings.websiteName, 80),
          tagline: clampStr(settings.tagline, 160),
          description: clampStr(settings.description, 500),
          allowRegistration: Boolean(settings.allowRegistration),
          emailNotifications: Boolean(settings.emailNotifications),
          commentApproval: Boolean(settings.commentApproval),
          maintenanceMode: Boolean(settings.maintenanceMode),
          primaryColor: clampStr(settings.primaryColor, 20),
          updatedAt: serverTimestamp(),
        });
        await logActivity('Saved website settings', settings.websiteName, 'Settings');
        pushToast('Website settings saved!', 'success');
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    },
    [isAdmin, logActivity, pushToast],
  );

  const value = useMemo<AppContextValue>(
    () => ({
      route,
      activeTool,
      activeStaticSlug,
      globalSearchQuery,
      navigate,
      setGlobalSearchQuery,
      firebaseUser,
      userProfile,
      authReady,
      isAdmin,
      isBootstrappedAdmin,
      signInWithGoogle,
      logout,
      updateOwnProfile,
      materials,
      questions,
      projects,
      announcements,
      toolConfigs,
      sitePages,
      siteSettings,
      studyTasks,
      examPlan,
      feedbackItems,
      allUsers,
      activityLogs: activityLogs.length > 0 ? activityLogs : SEED_ACTIVITY_LOGS,
      isFirestoreSeeded,
      seeding,
      incrementMaterialCounter,
      incrementProjectCounter,
      incrementQuestionUses,
      incrementToolUses,
      addStudyTask,
      toggleStudyTask,
      deleteStudyTask,
      saveExamPlan,
      submitFeedback,
      seedDatabaseCatalog,
      saveMaterial,
      deleteMaterial,
      saveQuestion,
      deleteQuestion,
      saveProject,
      deleteProject,
      saveAnnouncement,
      deleteAnnouncement,
      saveSitePage,
      deleteSitePage,
      updateToolConfig,
      updateUserAdmin,
      deleteUserAdmin,
      updateFeedbackAdmin,
      deleteFeedback,
      saveSiteSettings,
      toasts,
      pushToast,
      dismissToast,
    }),
    [
      route,
      activeTool,
      activeStaticSlug,
      globalSearchQuery,
      navigate,
      firebaseUser,
      userProfile,
      authReady,
      isAdmin,
      isBootstrappedAdmin,
      signInWithGoogle,
      logout,
      updateOwnProfile,
      materials,
      questions,
      projects,
      announcements,
      toolConfigs,
      sitePages,
      siteSettings,
      studyTasks,
      examPlan,
      feedbackItems,
      allUsers,
      activityLogs,
      isFirestoreSeeded,
      seeding,
      incrementMaterialCounter,
      incrementProjectCounter,
      incrementQuestionUses,
      incrementToolUses,
      addStudyTask,
      toggleStudyTask,
      deleteStudyTask,
      saveExamPlan,
      submitFeedback,
      seedDatabaseCatalog,
      saveMaterial,
      deleteMaterial,
      saveQuestion,
      deleteQuestion,
      saveProject,
      deleteProject,
      saveAnnouncement,
      deleteAnnouncement,
      saveSitePage,
      deleteSitePage,
      updateToolConfig,
      updateUserAdmin,
      deleteUserAdmin,
      updateFeedbackAdmin,
      deleteFeedback,
      saveSiteSettings,
      toasts,
      pushToast,
      dismissToast,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
