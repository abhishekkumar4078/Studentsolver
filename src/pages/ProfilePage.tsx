import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Save,
  Send,
  Star,
  User as UserIcon,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BRANCHES, SEMESTERS, type FeedbackItem } from '../types/models';

export function ProfilePage() {
  const {
    firebaseUser,
    userProfile,
    isAdmin,
    navigate,
    logout,
    updateOwnProfile,
    studyTasks,
    feedbackItems,
    submitFeedback,
  } = useApp();

  const [displayName, setDisplayName] = useState('');
  const [branch, setBranch] = useState<string>('Computer Science (CSE)');
  const [semester, setSemester] = useState<string>('Semester 3');
  const [saving, setSaving] = useState(false);

  const [fbCategory, setFbCategory] = useState<FeedbackItem['category']>('Suggestion');
  const [fbRating, setFbRating] = useState(5);
  const [fbMessage, setFbMessage] = useState('');
  const [fbSending, setFbSending] = useState(false);

  useEffect(() => {
    if (userProfile) {
      setDisplayName(userProfile.displayName);
      setBranch(userProfile.branch);
      setSemester(userProfile.semester);
    }
  }, [userProfile]);

  if (!firebaseUser) {
    return (
      <div className="min-h-[65vh] flex items-center justify-center p-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 max-w-md w-full text-center space-y-4">
          <UserIcon className="w-10 h-10 text-blue-600 mx-auto" />
          <h1 className="text-xl font-bold text-slate-900">Sign in to view your Profile</h1>
          <p className="text-sm text-slate-600">
            Save your B.Tech branch, semester, CGPA records, study plans, and feedback history.
          </p>
          <button
            type="button"
            onClick={() => navigate('login')}
            className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 cursor-pointer"
          >
            Go to Sign In
          </button>
        </div>
      </div>
    );
  }

  const completedTasks = studyTasks.filter((t) => t.completed).length;
  const ownFeedback = feedbackItems.filter((f) => f.userId === firebaseUser.uid);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateOwnProfile({ displayName, branch, semester });
    } finally {
      setSaving(false);
    }
  };

  const handleSendFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (fbMessage.trim().length < 5) return;
    setFbSending(true);
    try {
      await submitFeedback({ category: fbCategory, message: fbMessage, rating: fbRating });
      setFbMessage('');
    } finally {
      setFbSending(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Summary Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          {firebaseUser.photoURL ? (
            <img
              src={firebaseUser.photoURL}
              alt={displayName || 'Student'}
              referrerPolicy="no-referrer"
              className="w-16 h-16 rounded-2xl object-cover border border-slate-200"
            />
          ) : (
            <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white text-2xl font-bold flex items-center justify-center">
              {(displayName || 'S').charAt(0).toUpperCase()}
            </div>
          )}
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">
              {userProfile?.displayName || firebaseUser.displayName || 'Student'}
            </h1>
            <p className="text-sm text-slate-500">
              {firebaseUser.email} · {userProfile?.role === 'admin' || isAdmin ? 'Administrator' : 'B.Tech Student'}
            </p>
            <p className="text-xs text-blue-700 font-semibold mt-1">
              {userProfile?.branch || branch} · {userProfile?.semester || semester}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {isAdmin && (
            <button
              type="button"
              onClick={() => navigate('admin')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 cursor-pointer"
            >
              <LayoutDashboard className="w-4 h-4" />
              Open Admin Panel
            </button>
          )}
          <button
            type="button"
            onClick={() => void logout()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Quick Academic Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Saved CGPA</p>
            <p className="text-2xl font-extrabold text-slate-900 tabular-nums">
              {userProfile?.savedCgpa ? userProfile.savedCgpa.toFixed(2) : '—'}
            </p>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Study Tasks Completed</p>
            <p className="text-2xl font-extrabold text-slate-900 tabular-nums">
              {completedTasks} / {studyTasks.length}
            </p>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Submitted Feedback</p>
            <p className="text-2xl font-extrabold text-slate-900 tabular-nums">{ownFeedback.length}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Edit Profile Form */}
        <form
          onSubmit={handleSaveProfile}
          className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-4"
        >
          <h2 className="text-base font-bold text-slate-900 pb-2 border-b border-slate-100">
            Academic Profile Settings
          </h2>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">Full Name</label>
            <input
              type="text"
              required
              minLength={1}
              maxLength={100}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">B.Tech Branch</label>
            <select
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
            >
              {BRANCHES.filter((b) => b !== 'All Branches').map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">Current Semester</label>
            <select
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
            >
              {SEMESTERS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </form>

        {/* Submit & Track Feedback */}
        <div className="lg:col-span-6 space-y-5">
          <form
            onSubmit={handleSendFeedback}
            className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4"
          >
            <h2 className="text-base font-bold text-slate-900 pb-2 border-b border-slate-100">
              Submit Feedback or Note Request
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Category</label>
                <select
                  value={fbCategory}
                  onChange={(e) => setFbCategory(e.target.value as FeedbackItem['category'])}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  <option value="Suggestion">Suggestion</option>
                  <option value="Feature Request">Feature Request</option>
                  <option value="Report Issue">Report Issue</option>
                  <option value="Query / Help">Query / Help</option>
                  <option value="Appreciation">Appreciation</option>
                  <option value="General">General</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Rating</label>
                <div className="flex items-center gap-1 pt-1.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button key={s} type="button" onClick={() => setFbRating(s)} className="cursor-pointer">
                      <Star
                        className={`w-5 h-5 ${
                          s <= fbRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <textarea
              required
              minLength={5}
              maxLength={1500}
              rows={3}
              value={fbMessage}
              onChange={(e) => setFbMessage(e.target.value)}
              placeholder="Request specific subject notes, PYQs, or report an issue..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={fbSending || fbMessage.trim().length < 5}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              {fbSending ? 'Submitting...' : 'Send Feedback'}
            </button>
          </form>

          {ownFeedback.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
              <h3 className="text-sm font-bold text-slate-900">Your Feedback History</h3>
              <div className="space-y-3">
                {ownFeedback.map((fb) => (
                  <div key={fb.id} className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-blue-700">{fb.category}</span>
                      <span
                        className={`font-semibold ${
                          fb.status === 'Resolved' ? 'text-emerald-700' : 'text-amber-700'
                        }`}
                      >
                        {fb.status}
                      </span>
                    </div>
                    <p className="text-sm text-slate-700">{fb.message}</p>
                    {fb.adminReply && (
                      <p className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-100 rounded-lg p-2">
                        Admin Reply: {fb.adminReply}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
