import React from 'react';
import { ArrowLeft, FileText } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function StaticPage() {
  const { activeStaticSlug, sitePages, navigate } = useApp();
  const page =
    sitePages.find((p) => p.slug === activeStaticSlug && p.status === 'Published') ||
    sitePages.find((p) => p.status === 'Published');

  if (!page) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-900">Page not found</h1>
        <button
          type="button"
          onClick={() => navigate('home')}
          className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold cursor-pointer"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <button
        type="button"
        onClick={() => navigate('home')}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:underline cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </button>

      <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-5">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-blue-600">{page.pageType}</p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{page.title}</h1>
          </div>
        </div>

        <div className="space-y-3 text-slate-700 leading-relaxed whitespace-pre-wrap text-sm sm:text-base">
          {page.content}
        </div>
      </article>
    </div>
  );
}
