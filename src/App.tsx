import React from 'react';
import { CheckCircle2, Info, Wrench, X, XCircle } from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { StudyMaterialsPage } from './pages/StudyMaterialsPage';
import { QuestionBankPage } from './pages/QuestionBankPage';
import { StudentToolsPage } from './pages/StudentToolsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { AuthPage } from './pages/AuthPage';
import { ProfilePage } from './pages/ProfilePage';
import { AdminPanelPage } from './pages/AdminPanelPage';
import { StaticPage } from './pages/StaticPage';

function ToastStack() {
  const { toasts, dismissToast } = useApp();
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 space-y-2 max-w-sm w-full px-4 sm:px-0 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="pointer-events-auto bg-white border border-slate-200 rounded-xl shadow-lg px-4 py-3 flex items-center justify-between gap-3 text-sm"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            {t.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
            {t.type === 'error' && <XCircle className="w-4 h-4 text-red-600 shrink-0" />}
            {t.type === 'info' && <Info className="w-4 h-4 text-blue-600 shrink-0" />}
            <span className="text-slate-800 font-medium truncate">{t.text}</span>
          </div>
          <button
            type="button"
            onClick={() => dismissToast(t.id)}
            className="text-slate-400 hover:text-slate-700 cursor-pointer"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}

function AppShell() {
  const { route, siteSettings, isAdmin, navigate } = useApp();

  // Separate full-screen Admin Panel layout
  if (route === 'admin') {
    return (
      <>
        <AdminPanelPage />
        <ToastStack />
      </>
    );
  }

  // Maintenance mode gate for non-admin visitors
  if (siteSettings.maintenanceMode && !isAdmin && route !== 'login') {
    return (
      <div className="min-h-screen bg-[#EFF6FF] flex items-center justify-center p-6">
        <div className="bg-white border border-blue-100 rounded-2xl p-8 max-w-md w-full text-center space-y-4 shadow-md">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
            <Wrench className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">{siteSettings.websiteName} Maintenance</h1>
          <p className="text-sm text-slate-600">
            We are updating study resources and calculators right now. Please check back shortly.
          </p>
          <button
            type="button"
            onClick={() => navigate('login')}
            className="px-4 py-2 rounded-xl border border-blue-200 text-blue-600 text-xs font-semibold hover:bg-blue-50 cursor-pointer"
          >
            Administrator Login
          </button>
        </div>
        <ToastStack />
      </div>
    );
  }

  const hideFooter = route === 'login' || route === 'signup';

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />
      <main className="flex-1">
        {route === 'home' && <HomePage />}
        {route === 'materials' && <StudyMaterialsPage />}
        {route === 'questions' && <QuestionBankPage />}
        {route === 'tools' && <StudentToolsPage />}
        {route === 'projects' && <ProjectsPage />}
        {route === 'login' && <AuthPage mode="login" />}
        {route === 'signup' && <AuthPage mode="signup" />}
        {route === 'profile' && <ProfilePage />}
        {route === 'static-page' && <StaticPage />}
      </main>
      {!hideFooter && <Footer />}
      <ToastStack />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </ErrorBoundary>
  );
}
