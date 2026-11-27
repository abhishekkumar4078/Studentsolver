import React, { useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  Database,
  Download,
  Edit3,
  ExternalLink,
  FileText,
  FolderGit2,
  HelpCircle,
  LayoutDashboard,
  Lock,
  Megaphone,
  Menu,
  MessageSquare,
  Plus,
  Save,
  Search,
  Settings,
  Trash2,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../context/AppContext';
import type {
  AdminSection,
  Announcement,
  EngineeringProject,
  QuestionItem,
  SitePage,
  SiteSettings,
  StudyMaterial,
} from '../types/models';
import { StudentSolveLogo } from '../components/Illustrations';
import {
  AnnouncementFormModal,
  MaterialFormModal,
  ProjectFormModal,
  QuestionFormModal,
  SitePageFormModal,
} from './admin/AdminModals';

const SIDEBAR_LINKS: { id: AdminSection; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'users', label: 'Users Management', icon: Users },
  { id: 'tools', label: 'Tools Management', icon: Wrench },
  { id: 'materials', label: 'Study Materials', icon: BookOpen },
  { id: 'questions', label: 'Question Bank', icon: HelpCircle },
  { id: 'projects', label: 'Projects & Assignments', icon: FolderGit2 },
  { id: 'content', label: 'Content / Pages', icon: FileText },
  { id: 'announcements', label: 'Announcements', icon: Megaphone },
  { id: 'feedback', label: 'Comments & Feedback', icon: MessageSquare },
  { id: 'analytics', label: 'Reports & Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const PIE_COLORS = ['#2563EB', '#0EA5E9', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899', '#14B8A6', '#6366F1'];

const TRAFFIC_SERIES = [
  { day: '27 Oct', visits: 3200, views: 5400 },
  { day: '31 Oct', visits: 4100, views: 6800 },
  { day: '4 Nov', visits: 4950, views: 7900 },
  { day: '8 Nov', visits: 5800, views: 8900 },
  { day: '12 Nov', visits: 5300, views: 8400 },
  { day: '16 Nov', visits: 6900, views: 10800 },
  { day: '20 Nov', visits: 7450, views: 11900 },
  { day: '24 Nov', visits: 8200, views: 13200 },
  { day: '27 Nov', visits: 9400, views: 14900 },
];

export function AdminPanelPage() {
  const {
    firebaseUser,
    userProfile,
    isAdmin,
    navigate,
    materials,
    questions,
    projects,
    announcements,
    toolConfigs,
    sitePages,
    siteSettings,
    feedbackItems,
    allUsers,
    activityLogs,
    isFirestoreSeeded,
    seeding,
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
    pushToast,
  } = useApp();

  const [section, setSection] = useState<AdminSection>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState('');

  // Modal states
  const [editingMaterial, setEditingMaterial] = useState<StudyMaterial | null | undefined>(undefined);
  const [editingQuestion, setEditingQuestion] = useState<QuestionItem | null | undefined>(undefined);
  const [editingProject, setEditingProject] = useState<EngineeringProject | null | undefined>(undefined);
  const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null | undefined>(undefined);
  const [editingPage, setEditingPage] = useState<SitePage | null | undefined>(undefined);

  // Feedback reply draft
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  // Settings local draft
  const [settingsDraft, setSettingsDraft] = useState<SiteSettings>(siteSettings);

  useEffect(() => {
    setSettingsDraft(siteSettings);
  }, [siteSettings]);

  const totalDownloads = useMemo(
    () =>
      materials.reduce((s, m) => s + (m.downloads || 0), 0) +
      projects.reduce((s, p) => s + (p.downloads || 0), 0),
    [materials, projects],
  );

  const totalToolUses = useMemo(
    () => toolConfigs.reduce((s, t) => s + (t.totalUses || 0), 0),
    [toolConfigs],
  );

  const totalMaterialViews = useMemo(
    () => materials.reduce((s, m) => s + (m.views || 0), 0),
    [materials],
  );

  const pendingFeedbackCount = feedbackItems.filter((f) => f.status === 'Pending').length;

  // Strict RBAC guard
  if (!firebaseUser || !isAdmin) {
    return (
      <div className="min-h-screen bg-[#F1F5F9] flex items-center justify-center p-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 max-w-md w-full text-center space-y-4 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold text-slate-900">Administrator Access Required</h1>
          <p className="text-sm text-slate-600">
            The StudentSolve Admin Panel is protected by role-based access control. Please sign in with an authorized administrator account.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('login')}
              className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 cursor-pointer"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => navigate('home')}
              className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
            >
              Back to Website
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleExportCsv = (filename: string, headers: string[], rows: (string | number)[][]) => {
    const csv = [
      headers.join(','),
      ...rows.map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')),
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    pushToast(`Exported ${filename}`, 'success');
  };

  const q = search.trim().toLowerCase();

  const filteredUsers = allUsers.filter(
    (u) =>
      !q ||
      u.displayName.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.branch.toLowerCase().includes(q),
  );
  const filteredMaterials = materials.filter(
    (m) =>
      !q ||
      m.title.toLowerCase().includes(q) ||
      m.subject.toLowerCase().includes(q) ||
      m.branch.toLowerCase().includes(q),
  );
  const filteredQuestions = questions.filter(
    (item) =>
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.subject.toLowerCase().includes(q) ||
      item.type.toLowerCase().includes(q),
  );
  const filteredProjects = projects.filter(
    (p) =>
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.branch.toLowerCase().includes(q),
  );
  const filteredAnnouncements = announcements.filter(
    (a) => !q || a.title.toLowerCase().includes(q) || a.category.toLowerCase().includes(q),
  );
  const filteredPages = sitePages.filter(
    (p) => !q || p.title.toLowerCase().includes(q) || p.slug.toLowerCase().includes(q),
  );
  const filteredFeedback = feedbackItems.filter(
    (f) => !q || f.message.toLowerCase().includes(q) || f.userName.toLowerCase().includes(q),
  );

  return (
    <div className="min-h-screen bg-[#F1F5F9] flex">
      {/* Dark Navy Sidebar matching PDF Pages 14–26 */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-gradient-to-b from-[#0E1E46] to-[#08122C] text-white flex flex-col justify-between transition-transform lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col min-h-0 flex-1">
          <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between">
            <StudentSolveLogo dark compact subtitle="Admin Panel" />
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 text-slate-300 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="p-3 space-y-1 overflow-y-auto flex-1">
            {SIDEBAR_LINKS.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSection(item.id);
                    setSearch('');
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-blue-600 text-white font-semibold shadow-sm'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.id === 'feedback' && pendingFeedbackCount > 0 && (
                    <span className="text-[11px] font-bold bg-red-500 text-white px-2 py-0.5 rounded-md tabular-nums">
                      {pendingFeedbackCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10 space-y-2">
          {!isFirestoreSeeded && (
            <button
              type="button"
              disabled={seeding}
              onClick={() => void seedDatabaseCatalog()}
              className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors cursor-pointer disabled:opacity-60"
            >
              <Database className="w-3.5 h-3.5" />
              {seeding ? 'Seeding Firestore...' : 'Initialize Firestore Data'}
            </button>
          )}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border border-white/20 text-white text-xs font-semibold hover:bg-white/10 transition-colors cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Visit Website
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Admin Top Header */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
              aria-label="Open admin menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={`Search in ${SIDEBAR_LINKS.find((l) => l.id === section)?.label || 'Admin'}...`}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-slate-900">
                {userProfile?.displayName || firebaseUser.displayName || 'Admin'}
              </p>
              <p className="text-[11px] text-slate-500">Super Admin</p>
            </div>
            <div className="w-9 h-9 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
              {(userProfile?.displayName || 'A').charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {/* Active Admin Section Viewport */}
        <main className="p-5 sm:p-7 space-y-6 flex-1">
          {/* 1. DASHBOARD OVERVIEW (PDF Page 14) */}
          {section === 'dashboard' && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="text-2xl font-extrabold text-slate-900">Dashboard</h1>
                  <p className="text-sm text-slate-500">
                    Welcome back! Live overview of your StudentSolve platform.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void seedDatabaseCatalog()}
                  disabled={seeding}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-blue-200 bg-white text-blue-700 text-xs font-semibold hover:bg-blue-50 cursor-pointer disabled:opacity-50"
                >
                  <Database className="w-3.5 h-3.5" />
                  {seeding ? 'Syncing...' : isFirestoreSeeded ? 'Re-sync Starter Catalog' : 'Seed Firestore Catalog'}
                </button>
              </div>

              {/* 6 KPI Stat Cards matching PDF Page 14 */}
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
                {[
                  { label: 'Total Users', value: Math.max(allUsers.length, 1).toLocaleString(), tone: 'text-blue-600 bg-blue-50' },
                  { label: 'Material Views', value: totalMaterialViews.toLocaleString(), tone: 'text-emerald-600 bg-emerald-50' },
                  { label: 'Tools Usage', value: totalToolUses.toLocaleString(), tone: 'text-violet-600 bg-violet-50' },
                  { label: 'Study Materials', value: materials.length.toLocaleString(), tone: 'text-amber-600 bg-amber-50' },
                  { label: 'Questions', value: questions.length.toLocaleString(), tone: 'text-rose-600 bg-rose-50' },
                  { label: 'Downloads', value: totalDownloads.toLocaleString(), tone: 'text-sky-600 bg-sky-50' },
                ].map((kpi) => (
                  <div key={kpi.label} className="bg-white border border-slate-200 rounded-2xl p-4 space-y-1">
                    <p className="text-xs font-medium text-slate-500">{kpi.label}</p>
                    <p className="text-2xl font-extrabold text-slate-900 tabular-nums">{kpi.value}</p>
                  </div>
                ))}
              </div>

              {/* Charts Row: Website Traffic AreaChart + Tools Usage Donut */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
                <div className="xl:col-span-7 bg-white border border-slate-200 rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-base font-bold text-slate-900">Website Traffic Overview</h2>
                    <span className="text-xs text-slate-500">Last 30 Days</span>
                  </div>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={TRAFFIC_SERIES}>
                        <defs>
                          <linearGradient id="trafficFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#2563EB" stopOpacity={0.28} />
                            <stop offset="95%" stopColor="#2563EB" stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                        <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#64748B' }} />
                        <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
                        <Tooltip />
                        <Area
                          type="monotone"
                          dataKey="visits"
                          stroke="#2563EB"
                          strokeWidth={2.5}
                          fill="url(#trafficFill)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="xl:col-span-5 bg-white border border-slate-200 rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-base font-bold text-slate-900">Tools Usage Breakdown</h2>
                    <span className="text-xs font-semibold text-blue-600 tabular-nums">
                      {totalToolUses.toLocaleString()} uses
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                    <div className="h-52">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={toolConfigs}
                            dataKey="totalUses"
                            nameKey="name"
                            innerRadius={45}
                            outerRadius={75}
                            paddingAngle={2}
                          >
                            {toolConfigs.map((entry, idx) => (
                              <Cell key={entry.id} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="space-y-1.5 text-xs">
                      {toolConfigs.slice(0, 7).map((t, idx) => (
                        <div key={t.id} className="flex items-center justify-between gap-2">
                          <span className="flex items-center gap-1.5 truncate text-slate-700">
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }}
                            />
                            <span className="truncate">{t.name}</span>
                          </span>
                          <span className="font-bold text-slate-900 tabular-nums shrink-0">
                            {t.totalUses.toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom 3 Columns: Recent Users, Top Content, Recent Activities */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-900">Registered Users</h3>
                    <button
                      type="button"
                      onClick={() => setSection('users')}
                      className="text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
                    >
                      View All
                    </button>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {(allUsers.length > 0 ? allUsers : userProfile ? [userProfile] : []).slice(0, 5).map((u) => (
                      <div key={u.uid} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-900 truncate">{u.displayName}</p>
                          <p className="text-slate-500 truncate">{u.email}</p>
                        </div>
                        <span className="font-semibold text-emerald-700 shrink-0">{u.status}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-900">Top Content (Most Viewed)</h3>
                    <button
                      type="button"
                      onClick={() => setSection('materials')}
                      className="text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
                    >
                      View All
                    </button>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {[...materials]
                      .sort((a, b) => b.views - a.views)
                      .slice(0, 5)
                      .map((m, idx) => (
                        <div key={m.id} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                          <span className="truncate font-medium text-slate-800">
                            {idx + 1}. {m.title}
                          </span>
                          <span className="font-semibold text-slate-600 tabular-nums shrink-0">
                            {m.views.toLocaleString()} views
                          </span>
                        </div>
                      ))}
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                  <h3 className="text-sm font-bold text-slate-900">Recent Activities</h3>
                  <div className="divide-y divide-slate-100">
                    {activityLogs.slice(0, 5).map((log) => (
                      <div key={log.id} className="py-2.5 flex items-start justify-between gap-2 text-xs">
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-900 truncate">{log.action}</p>
                          <p className="text-slate-500 truncate">
                            {log.target} · {log.timeLabel || 'Recent'}
                          </p>
                        </div>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* 2. USERS MANAGEMENT (PDF Page 15) */}
          {section === 'users' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="text-2xl font-extrabold text-slate-900">User Management</h1>
                  <p className="text-sm text-slate-500">Manage registered students, roles, and account status.</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleExportCsv(
                      'studentsolve_users.csv',
                      ['Name', 'Email', 'Branch', 'Semester', 'Role', 'Status'],
                      filteredUsers.map((u) => [u.displayName, u.email, u.branch, u.semester, u.role, u.status]),
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Export CSV
                </button>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                      <th className="text-left font-bold px-4 py-3">User</th>
                      <th className="text-left font-bold px-4 py-3">Email</th>
                      <th className="text-left font-bold px-4 py-3">Branch / Semester</th>
                      <th className="text-left font-bold px-4 py-3">Role</th>
                      <th className="text-left font-bold px-4 py-3">Status</th>
                      <th className="text-right font-bold px-4 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredUsers.map((u) => (
                      <tr key={u.uid} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3 font-semibold text-slate-900">{u.displayName}</td>
                        <td className="px-4 py-3 text-slate-600">{u.email}</td>
                        <td className="px-4 py-3 text-slate-600 text-xs">
                          {u.branch} · {u.semester}
                        </td>
                        <td className="px-4 py-3">
                          <select
                            value={u.role}
                            disabled={u.uid === firebaseUser.uid}
                            onChange={(e) =>
                              void updateUserAdmin(u.uid, { role: e.target.value as 'student' | 'admin' })
                            }
                            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold"
                          >
                            <option value="student">Student</option>
                            <option value="admin">Admin</option>
                          </select>
                        </td>
                        <td className="px-4 py-3">
                          <select
                            value={u.status}
                            disabled={u.uid === firebaseUser.uid}
                            onChange={(e) =>
                              void updateUserAdmin(u.uid, {
                                status: e.target.value as 'Active' | 'Inactive' | 'Blocked',
                              })
                            }
                            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold"
                          >
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                            <option value="Blocked">Blocked</option>
                          </select>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            disabled={u.uid === firebaseUser.uid}
                            onClick={() => void deleteUserAdmin(u.uid)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-30 cursor-pointer"
                            aria-label="Delete user"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 3. TOOLS MANAGEMENT (PDF Page 16) */}
          {section === 'tools' && (
            <div className="space-y-5">
              <div>
                <h1 className="text-2xl font-extrabold text-slate-900">Tools Management</h1>
                <p className="text-sm text-slate-500">Enable, disable, and monitor all B.Tech student tools and calculators.</p>
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                      <th className="text-left font-bold px-4 py-3">Tool Name</th>
                      <th className="text-left font-bold px-4 py-3">Category</th>
                      <th className="text-right font-bold px-4 py-3">Total Uses</th>
                      <th className="text-left font-bold px-4 py-3">Status</th>
                      <th className="text-right font-bold px-4 py-3">Toggle Visibility</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {toolConfigs.map((t) => (
                      <tr key={t.id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3 font-semibold text-slate-900">{t.name}</td>
                        <td className="px-4 py-3 text-slate-600 text-xs">{t.category}</td>
                        <td className="px-4 py-3 text-right font-mono text-xs font-bold tabular-nums">
                          {t.totalUses.toLocaleString()}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`text-xs font-bold ${
                              t.status === 'Active' ? 'text-emerald-700' : 'text-slate-400'
                            }`}
                          >
                            {t.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              void updateToolConfig(t.id, {
                                status: t.status === 'Active' ? 'Inactive' : 'Active',
                              })
                            }
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                              t.status === 'Active'
                                ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                : 'bg-blue-600 text-white hover:bg-blue-700'
                            }`}
                          >
                            {t.status === 'Active' ? 'Disable' : 'Enable'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 4. STUDY MATERIALS MANAGEMENT (PDF Page 17) */}
          {section === 'materials' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="text-2xl font-extrabold text-slate-900">Study Materials</h1>
                  <p className="text-sm text-slate-500">Upload, edit, and organize notes, PDFs, and PYQs.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingMaterial(null)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Upload Material
                </button>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                      <th className="text-left font-bold px-4 py-3">Title</th>
                      <th className="text-left font-bold px-4 py-3">Branch</th>
                      <th className="text-left font-bold px-4 py-3">Semester</th>
                      <th className="text-left font-bold px-4 py-3">Type</th>
                      <th className="text-right font-bold px-4 py-3">Downloads</th>
                      <th className="text-left font-bold px-4 py-3">Status</th>
                      <th className="text-right font-bold px-4 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredMaterials.map((m) => (
                      <tr key={m.id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3 font-semibold text-slate-900">{m.title}</td>
                        <td className="px-4 py-3 text-xs text-slate-600">{m.branch}</td>
                        <td className="px-4 py-3 text-xs text-slate-600">{m.semester}</td>
                        <td className="px-4 py-3 text-xs font-semibold text-blue-700">{m.materialType}</td>
                        <td className="px-4 py-3 text-right font-mono text-xs tabular-nums">
                          {m.downloads.toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-xs font-bold text-emerald-700">{m.status}</td>
                        <td className="px-4 py-3 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => setEditingMaterial(m)}
                            className="p-1.5 text-slate-500 hover:text-blue-600 cursor-pointer"
                            aria-label="Edit material"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void deleteMaterial(m.id)}
                            className="p-1.5 text-slate-500 hover:text-red-600 cursor-pointer"
                            aria-label="Delete material"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 5. QUESTION BANK MANAGEMENT (PDF Page 18) */}
          {section === 'questions' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="text-2xl font-extrabold text-slate-900">Question Bank</h1>
                  <p className="text-sm text-slate-500">Create and manage MCQs, Important Questions, and PYQs.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingQuestion(null)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add Question
                </button>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                      <th className="text-left font-bold px-4 py-3">Question</th>
                      <th className="text-left font-bold px-4 py-3">Subject</th>
                      <th className="text-left font-bold px-4 py-3">Type</th>
                      <th className="text-left font-bold px-4 py-3">Difficulty</th>
                      <th className="text-right font-bold px-4 py-3">Uses</th>
                      <th className="text-right font-bold px-4 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredQuestions.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3 font-semibold text-slate-900 max-w-md truncate">{item.title}</td>
                        <td className="px-4 py-3 text-xs text-slate-600">{item.subject}</td>
                        <td className="px-4 py-3 text-xs font-semibold text-blue-700">{item.type}</td>
                        <td className="px-4 py-3 text-xs text-slate-600">{item.difficulty}</td>
                        <td className="px-4 py-3 text-right font-mono text-xs tabular-nums">
                          {item.uses.toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => setEditingQuestion(item)}
                            className="p-1.5 text-slate-500 hover:text-blue-600 cursor-pointer"
                            aria-label="Edit question"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void deleteQuestion(item.id)}
                            className="p-1.5 text-slate-500 hover:text-red-600 cursor-pointer"
                            aria-label="Delete question"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 6. PROJECTS & ASSIGNMENTS (PDF Page 19) */}
          {section === 'projects' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="text-2xl font-extrabold text-slate-900">Projects &amp; Assignments</h1>
                  <p className="text-sm text-slate-500">Manage B.Tech projects, source code, and project reports.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add Project
                </button>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                      <th className="text-left font-bold px-4 py-3">Title</th>
                      <th className="text-left font-bold px-4 py-3">Category</th>
                      <th className="text-left font-bold px-4 py-3">Branch</th>
                      <th className="text-left font-bold px-4 py-3">Semester</th>
                      <th className="text-right font-bold px-4 py-3">Downloads</th>
                      <th className="text-right font-bold px-4 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredProjects.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3 font-semibold text-slate-900">{p.title}</td>
                        <td className="px-4 py-3 text-xs text-blue-700 font-semibold">{p.category}</td>
                        <td className="px-4 py-3 text-xs text-slate-600">{p.branch}</td>
                        <td className="px-4 py-3 text-xs text-slate-600">{p.semester}</td>
                        <td className="px-4 py-3 text-right font-mono text-xs tabular-nums">
                          {p.downloads.toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => setEditingProject(p)}
                            className="p-1.5 text-slate-500 hover:text-blue-600 cursor-pointer"
                            aria-label="Edit project"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void deleteProject(p.id)}
                            className="p-1.5 text-slate-500 hover:text-red-600 cursor-pointer"
                            aria-label="Delete project"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 7. CONTENT / PAGES MANAGEMENT (PDF Page 20) */}
          {section === 'content' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="text-2xl font-extrabold text-slate-900">Content / Pages Management</h1>
                  <p className="text-sm text-slate-500">Create and edit informational and legal website pages.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingPage(null)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add New Page
                </button>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                      <th className="text-left font-bold px-4 py-3">Page Title</th>
                      <th className="text-left font-bold px-4 py-3">Type</th>
                      <th className="text-left font-bold px-4 py-3">Slug / URL</th>
                      <th className="text-left font-bold px-4 py-3">Status</th>
                      <th className="text-right font-bold px-4 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredPages.map((pg) => (
                      <tr key={pg.id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3 font-semibold text-slate-900">{pg.title}</td>
                        <td className="px-4 py-3 text-xs text-blue-700 font-semibold">{pg.pageType}</td>
                        <td className="px-4 py-3 text-xs font-mono text-slate-600">{pg.slug}</td>
                        <td className="px-4 py-3 text-xs font-bold text-emerald-700">{pg.status}</td>
                        <td className="px-4 py-3 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => setEditingPage(pg)}
                            className="p-1.5 text-slate-500 hover:text-blue-600 cursor-pointer"
                            aria-label="Edit page"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void deleteSitePage(pg.id)}
                            className="p-1.5 text-slate-500 hover:text-red-600 cursor-pointer"
                            aria-label="Delete page"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 8. ANNOUNCEMENTS MANAGEMENT (PDF Page 21) */}
          {section === 'announcements' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="text-2xl font-extrabold text-slate-900">Announcements Management</h1>
                  <p className="text-sm text-slate-500">Create, schedule, and pin important updates for students.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingAnnouncement(null)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add Announcement
                </button>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                      <th className="text-left font-bold px-4 py-3">Title</th>
                      <th className="text-left font-bold px-4 py-3">Category</th>
                      <th className="text-left font-bold px-4 py-3">Priority</th>
                      <th className="text-left font-bold px-4 py-3">Status</th>
                      <th className="text-left font-bold px-4 py-3">Date</th>
                      <th className="text-right font-bold px-4 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredAnnouncements.map((a) => (
                      <tr key={a.id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3 font-semibold text-slate-900">
                          {a.title} {a.pinned && <span className="text-xs text-blue-600">(Pinned)</span>}
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-600">{a.category}</td>
                        <td className="px-4 py-3 text-xs font-semibold text-amber-700">{a.priority}</td>
                        <td className="px-4 py-3 text-xs font-bold text-emerald-700">{a.status}</td>
                        <td className="px-4 py-3 text-xs text-slate-500">{a.publishedDate}</td>
                        <td className="px-4 py-3 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => setEditingAnnouncement(a)}
                            className="p-1.5 text-slate-500 hover:text-blue-600 cursor-pointer"
                            aria-label="Edit announcement"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void deleteAnnouncement(a.id)}
                            className="p-1.5 text-slate-500 hover:text-red-600 cursor-pointer"
                            aria-label="Delete announcement"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 9. COMMENTS & FEEDBACK MANAGEMENT (PDF Page 23) */}
          {section === 'feedback' && (
            <div className="space-y-5">
              <div>
                <h1 className="text-2xl font-extrabold text-slate-900">Comments &amp; Feedback</h1>
                <p className="text-sm text-slate-500">Review student feedback, issue reports, and send official replies.</p>
              </div>

              {filteredFeedback.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-sm text-slate-500">
                  No feedback submissions yet. Students can submit feedback from the Footer or Profile page.
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredFeedback.map((fb) => (
                    <div key={fb.id} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-xs text-slate-500">
                          <span className="font-bold text-slate-900 text-sm">{fb.userName}</span>
                          {' · '}
                          <span className="font-semibold text-blue-700">{fb.category}</span>
                          {' · '}
                          <span>{fb.rating}/5 Stars</span>
                          {' · '}
                          <span>{fb.dateLabel}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-xs font-bold ${
                              fb.status === 'Resolved' ? 'text-emerald-700' : 'text-amber-700'
                            }`}
                          >
                            {fb.status}
                          </span>
                          <button
                            type="button"
                            onClick={() => void deleteFeedback(fb.id)}
                            className="p-1 text-slate-400 hover:text-red-600 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <p className="text-sm text-slate-700">{fb.message}</p>
                      <div className="flex flex-col sm:flex-row gap-2 pt-2">
                        <input
                          type="text"
                          value={replyDrafts[fb.id] ?? fb.adminReply}
                          onChange={(e) =>
                            setReplyDrafts((prev) => ({ ...prev, [fb.id]: e.target.value }))
                          }
                          placeholder="Write an official admin reply..."
                          className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            void updateFeedbackAdmin(fb.id, {
                              status: 'Resolved',
                              adminReply: replyDrafts[fb.id] ?? fb.adminReply,
                            })
                          }
                          className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 cursor-pointer whitespace-nowrap"
                        >
                          Save Reply &amp; Resolve
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 10. REPORTS & ANALYTICS (PDF Page 24) */}
          {section === 'analytics' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="text-2xl font-extrabold text-slate-900">Reports &amp; Analytics</h1>
                  <p className="text-sm text-slate-500">Resource performance across study materials, question bank, projects, and tools.</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleExportCsv(
                      'studentsolve_analytics_report.csv',
                      ['Section', 'Items Count', 'Total Views/Uses'],
                      [
                        ['Study Materials', materials.length, totalMaterialViews],
                        ['Question Bank', questions.length, questions.reduce((s, qI) => s + qI.uses, 0)],
                        ['Engineering Projects', projects.length, projects.reduce((s, p) => s + p.views, 0)],
                        ['Student Tools', toolConfigs.length, totalToolUses],
                      ],
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Export Analytics CSV
                </button>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6">
                <h2 className="text-base font-bold text-slate-900 mb-4">Top Performing Student Tools</h2>
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={toolConfigs}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748B' }} />
                      <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
                      <Tooltip />
                      <Bar dataKey="totalUses" fill="#2563EB" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* 11. SETTINGS (PDF Page 26) */}
          {section === 'settings' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void saveSiteSettings(settingsDraft);
              }}
              className="space-y-6 max-w-4xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="text-2xl font-extrabold text-slate-900">Website Settings</h1>
                  <p className="text-sm text-slate-500">Configure platform branding, registration, and maintenance controls.</p>
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  Save Changes
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                  <h2 className="text-base font-bold text-slate-900">Site Information</h2>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Website Name</label>
                    <input
                      required
                      value={settingsDraft.websiteName}
                      onChange={(e) => setSettingsDraft({ ...settingsDraft, websiteName: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Tagline</label>
                    <input
                      required
                      value={settingsDraft.tagline}
                      onChange={(e) => setSettingsDraft({ ...settingsDraft, tagline: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Description</label>
                    <textarea
                      required
                      rows={3}
                      value={settingsDraft.description}
                      onChange={(e) => setSettingsDraft({ ...settingsDraft, description: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                  <h2 className="text-base font-bold text-slate-900">Quick Controls</h2>
                  {(
                    [
                      ['allowRegistration', 'User Registration', 'Allow new students to sign up'],
                      ['emailNotifications', 'Email Notifications', 'Send important updates via email'],
                      ['commentApproval', 'Comment Moderation', 'Review student feedback before publishing'],
                      ['maintenanceMode', 'Maintenance Mode', 'Temporarily pause public student portal'],
                    ] as const
                  ).map(([key, title, desc]) => (
                    <label key={key} className="flex items-center justify-between gap-4 py-2 border-b border-slate-100 last:border-0 cursor-pointer">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{title}</p>
                        <p className="text-xs text-slate-500">{desc}</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={settingsDraft[key]}
                        onChange={(e) => setSettingsDraft({ ...settingsDraft, [key]: e.target.checked })}
                        className="h-5 w-5 rounded border-slate-300 text-blue-600 cursor-pointer"
                      />
                    </label>
                  ))}
                </div>
              </div>
            </form>
          )}
        </main>
      </div>

      {/* CRUD Modals */}
      {editingMaterial !== undefined && (
        <MaterialFormModal
          initial={editingMaterial}
          onClose={() => setEditingMaterial(undefined)}
          onSave={saveMaterial}
        />
      )}
      {editingQuestion !== undefined && (
        <QuestionFormModal
          initial={editingQuestion}
          onClose={() => setEditingQuestion(undefined)}
          onSave={saveQuestion}
        />
      )}
      {editingProject !== undefined && (
        <ProjectFormModal
          initial={editingProject}
          onClose={() => setEditingProject(undefined)}
          onSave={saveProject}
        />
      )}
      {editingAnnouncement !== undefined && (
        <AnnouncementFormModal
          initial={editingAnnouncement}
          onClose={() => setEditingAnnouncement(undefined)}
          onSave={saveAnnouncement}
        />
      )}
      {editingPage !== undefined && (
        <SitePageFormModal
          initial={editingPage}
          onClose={() => setEditingPage(undefined)}
          onSave={saveSitePage}
        />
      )}
    </div>
  );
}
