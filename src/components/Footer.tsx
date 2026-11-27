import React, { useState } from 'react';
import { MessageSquare, Send, Star, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { FeedbackItem } from '../types/models';
import { StudentSolveLogo } from './Illustrations';

export function Footer() {
  const { navigate, siteSettings, sitePages, firebaseUser, submitFeedback } = useApp();
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [category, setCategory] = useState<FeedbackItem['category']>('Suggestion');
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim().length < 5) return;
    setSubmitting(true);
    try {
      await submitFeedback({ category, message, rating });
      setMessage('');
      setFeedbackOpen(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-white border-t border-slate-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-3">
            <StudentSolveLogo subtitle={siteSettings.tagline} />
            <p className="text-sm text-slate-600 max-w-md leading-relaxed">
              {siteSettings.description}
            </p>
            <button
              type="button"
              onClick={() => setFeedbackOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-blue-200 bg-blue-50/70 text-blue-700 text-xs font-semibold hover:bg-blue-100 transition-colors cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              Share Feedback or Request Notes
            </button>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900 mb-3">Platform</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <button type="button" onClick={() => navigate('materials')} className="hover:text-blue-600 cursor-pointer">
                  Study Materials
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('questions')} className="hover:text-blue-600 cursor-pointer">
                  Question Bank
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('tools')} className="hover:text-blue-600 cursor-pointer">
                  Student Tools
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('projects')} className="hover:text-blue-600 cursor-pointer">
                  Engineering Projects
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900 mb-3">Information</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              {sitePages
                .filter((p) => p.status === 'Published')
                .slice(0, 5)
                .map((page) => (
                  <li key={page.id}>
                    <button
                      type="button"
                      onClick={() => navigate('static-page', { slug: page.slug })}
                      className="hover:text-blue-600 cursor-pointer text-left"
                    >
                      {page.title}
                    </button>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {siteSettings.websiteName}. All study resources for engineering students.</p>
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => navigate('tools', { tool: 'cgpa' })} className="hover:text-blue-600 cursor-pointer">
              CGPA Calculator
            </button>
            <span aria-hidden="true">·</span>
            <button type="button" onClick={() => navigate('tools', { tool: 'code-playground' })} className="hover:text-blue-600 cursor-pointer">
              Code Playground
            </button>
            <span aria-hidden="true">·</span>
            <button type="button" onClick={() => navigate('login')} className="hover:text-blue-600 cursor-pointer">
              Student Login
            </button>
          </div>
        </div>
      </div>

      {/* Feedback Modal */}
      {feedbackOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900">Send Feedback</h3>
              <button
                type="button"
                onClick={() => setFeedbackOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {!firebaseUser ? (
              <div className="space-y-4 py-2">
                <p className="text-sm text-slate-600">
                  Please sign in with your StudentSolve account to submit feedback, report an issue, or request notes.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFeedbackOpen(false);
                    navigate('login');
                  }}
                  className="w-full py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 cursor-pointer"
                >
                  Go to Sign In
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitFeedback} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as FeedbackItem['category'])}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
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
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Rating</label>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="p-1 cursor-pointer"
                        aria-label={`Rate ${star} stars`}
                      >
                        <Star
                          className={`w-5 h-5 ${
                            star <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Message</label>
                  <textarea
                    required
                    minLength={5}
                    maxLength={1500}
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what notes, tools, or improvements you need..."
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setFeedbackOpen(false)}
                    className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting || message.trim().length < 5}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    {submitting ? 'Sending...' : 'Submit'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
