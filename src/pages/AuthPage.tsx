import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BRANCHES, SEMESTERS } from '../types/models';
import { StudentSolveLogo } from '../components/Illustrations';

const FEATURES = [
  'Study Materials & Notes',
  'Engineering Tools & Calculators',
  'Question Bank & PYQs',
  'Projects & Assignments',
  'Latest Announcements',
];

export function AuthPage({ mode }: { mode: 'login' | 'signup' }) {
  const { signInWithGoogle, navigate, firebaseUser, siteSettings } = useApp();
  const [displayName, setDisplayName] = useState('');
  const [branch, setBranch] = useState<string>('Computer Science (CSE)');
  const [semester, setSemester] = useState<string>('Semester 3');
  const [loading, setLoading] = useState(false);

  const isSignUp = mode === 'signup';

  const handleGoogleAuth = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setLoading(true);
    try {
      await signInWithGoogle(
        isSignUp
          ? {
              displayName: displayName.trim() || undefined,
              branch,
              semester,
            }
          : undefined,
      );
    } finally {
      setLoading(false);
    }
  };

  if (firebaseUser) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 max-w-md w-full text-center space-y-4">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
          <h1 className="text-xl font-bold text-slate-900">You are already signed in</h1>
          <p className="text-sm text-slate-600">
            Signed in as <span className="font-semibold text-slate-900">{firebaseUser.email}</span>
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('profile')}
              className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 cursor-pointer"
            >
              View Profile
            </button>
            <button
              type="button"
              onClick={() => navigate('home')}
              className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
            >
              Go Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#EAF3FF] py-8 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-5xl w-full bg-white rounded-3xl shadow-xl border border-blue-100 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Dark Navy Study Panel matching PDF Page 1 */}
        <div className="lg:col-span-6 bg-gradient-to-br from-[#0A1638] via-[#102456] to-[#17367A] text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
          <div className="space-y-6 relative z-10">
            <StudentSolveLogo dark subtitle="All Study Resources for Engineering Students" />

            <div className="space-y-2.5 pt-2">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                {isSignUp ? 'Start Learning Smarter!' : 'Welcome Back!'}
              </h1>
              <p className="text-sm text-blue-100/90 leading-relaxed max-w-md">
                {isSignUp
                  ? 'Create your StudentSolve account to save study plans, track CGPA, practice PYQs, and access B.Tech projects.'
                  : 'Sign in to your StudentSolve account and access study materials, tools, question bank, projects and much more.'}
              </p>
            </div>

            <ul className="space-y-2.5 pt-1">
              {FEATURES.map((feat) => (
                <li key={feat} className="flex items-center gap-2.5 text-sm font-medium text-blue-50">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Clean Study Desk Vector Graphic matching PDF Page 1 */}
          <div className="mt-8 relative z-10">
            <svg viewBox="0 0 380 120" fill="none" className="w-full h-auto" aria-hidden="true">
              {/* Desk surface */}
              <rect x="0" y="102" width="380" height="18" rx="4" fill="#071029" />
              {/* Stacked Books */}
              <rect x="16" y="42" width="118" height="14" rx="3" fill="#2563EB" />
              <text x="32" y="52" fill="#EFF6FF" fontSize="8" fontWeight="700" fontFamily="sans-serif">
                B.Tech Notes
              </text>
              <rect x="12" y="57" width="124" height="14" rx="3" fill="#1D4ED8" />
              <text x="28" y="67" fill="#DBEAFE" fontSize="8" fontWeight="700" fontFamily="sans-serif">
                Solved Questions
              </text>
              <rect x="18" y="72" width="116" height="14" rx="3" fill="#7C3AED" />
              <text x="36" y="82" fill="#EDE9FE" fontSize="8" fontWeight="700" fontFamily="sans-serif">
                Projects
              </text>
              <rect x="10" y="87" width="128" height="15" rx="3" fill="#0284C7" />
              <text x="26" y="98" fill="#E0F2FE" fontSize="8" fontWeight="700" fontFamily="sans-serif">
                PDFs &amp; Assignments
              </text>

              {/* Glowing Laptop */}
              <rect x="164" y="24" width="126" height="72" rx="8" fill="#0F172A" stroke="#3B82F6" strokeWidth="2" />
              <rect x="171" y="31" width="112" height="58" rx="4" fill="#1E3A8A" />
              <path d="M227 46L205 56L227 66L249 56L227 46Z" fill="#93C5FD" />
              <path d="M214 60V69C214 72 220 75 227 75C234 75 240 72 240 69V60L227 66L214 60Z" fill="#60A5FA" />
              <path d="M150 96H304L296 102H158L150 96Z" fill="#64748B" />

              {/* Desk lamp glow */}
              <path d="M326 102V46L304 28" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
              <path d="M294 24L316 34L306 44L286 34L294 24Z" fill="#F59E0B" />
              <circle cx="300" cy="40" r="14" fill="#FDE68A" fillOpacity="0.22" />
            </svg>
          </div>
        </div>

        {/* Right Crisp White Auth Card matching PDF Page 1 */}
        <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center bg-white">
          {/* Mode Switcher */}
          <div className="grid grid-cols-2 gap-1.5 bg-slate-100 p-1 rounded-xl mb-7">
            <button
              type="button"
              onClick={() => navigate('login')}
              className={`py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                !isSignUp ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => navigate('signup')}
              className={`py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                isSignUp ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sign Up
            </button>
          </div>

          <div className="text-center mb-6">
            <h2 className="text-2xl font-extrabold text-slate-900">
              {isSignUp ? 'Create ' : 'Sign In to '}
              <span className="text-blue-600">{siteSettings.websiteName}</span>
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {isSignUp
                ? 'Choose your branch & semester, then continue with Google.'
                : 'Access your student profile, study plans, and saved progress.'}
            </p>
          </div>

          <form onSubmit={handleGoogleAuth} className="space-y-4">
            {isSignUp && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Full Name (Optional)
                  </label>
                  <input
                    type="text"
                    maxLength={100}
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Branch</label>
                    <select
                      value={branch}
                      onChange={(e) => setBranch(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-blue-500 focus:outline-none"
                    >
                      {BRANCHES.filter((b) => b !== 'All Branches').map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Semester</label>
                    <select
                      value={semester}
                      onChange={(e) => setSemester(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-blue-500 focus:outline-none"
                    >
                      {SEMESTERS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </>
            )}

            <button
              type="submit"
              disabled={loading || (isSignUp && !siteSettings.allowRegistration)}
              className="w-full py-3 px-4 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2.5 shadow-sm disabled:opacity-50 cursor-pointer"
            >
              <svg className="w-4 h-4 bg-white rounded-full p-0.5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#EA4335"
                  d="M12 5.04c1.9 0 3.6.65 4.95 1.94l3.7-3.7C18.4 1.18 15.48 0 12 0 7.31 0 3.25 2.69 1.28 6.6l4.3 3.34C6.6 6.89 9.08 5.04 12 5.04z"
                />
                <path
                  fill="#4285F4"
                  d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.71 2.88c2.17-2 3.71-4.94 3.71-8.7z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.58 14.06A7.18 7.18 0 0 1 5.2 12c0-.72.13-1.42.38-2.06L1.28 6.6A11.98 11.98 0 0 0 0 12c0 1.93.46 3.76 1.28 5.4l4.3-3.34z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.71-2.88c-1.08.72-2.45 1.16-4.22 1.16-2.92 0-5.4-1.85-6.42-4.53l-4.3 3.34C3.25 21.31 7.31 24 12 24z"
                />
              </svg>
              <span>
                {loading
                  ? 'Connecting to Google...'
                  : isSignUp
                    ? 'Sign Up with Google'
                    : 'Continue with Google'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {isSignUp && !siteSettings.allowRegistration && (
              <p className="text-xs text-red-600 text-center">
                New student registrations are currently paused by the administrator.
              </p>
            )}
          </form>

          <div className="mt-6 rounded-xl bg-blue-50/70 border border-blue-100 p-4 flex items-start gap-2.5">
            <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <p className="text-xs text-slate-600 leading-relaxed">
              Secured with Firebase Authentication &amp; role-based Firestore security rules. Verified accounts sync Study Plans, Exam Roadmaps, and CGPA history automatically.
            </p>
          </div>

          <p className="text-center text-xs text-slate-500 mt-6">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              type="button"
              onClick={() => navigate(isSignUp ? 'login' : 'signup')}
              className="font-bold text-blue-600 hover:underline cursor-pointer"
            >
              {isSignUp ? 'Sign In' : 'Sign Up Now'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
