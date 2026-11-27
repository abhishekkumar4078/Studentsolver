import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Download,
  Eye,
  FileText,
  Layers,
  Printer,
  Search,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BRANCHES, SEMESTERS, type StudyMaterial } from '../types/models';
import { BannerIllustration } from '../components/Illustrations';

export function StudyMaterialsPage() {
  const { materials, globalSearchQuery, setGlobalSearchQuery, incrementMaterialCounter, pushToast } = useApp();

  const [selectedSemester, setSelectedSemester] = useState<string>('All');
  const [selectedBranch, setSelectedBranch] = useState<string>('All Branches');
  const [selectedSubject, setSelectedSubject] = useState<string>('All Subjects');
  const [searchInput, setSearchInput] = useState(globalSearchQuery);
  const [viewingMaterial, setViewingMaterial] = useState<StudyMaterial | null>(null);

  useEffect(() => {
    if (globalSearchQuery) {
      setSearchInput(globalSearchQuery);
    }
  }, [globalSearchQuery]);

  const activeMaterials = useMemo(
    () => materials.filter((m) => m.status === 'Active'),
    [materials],
  );

  const availableSubjects = useMemo(() => {
    const set = new Set<string>();
    activeMaterials.forEach((m) => {
      if (selectedBranch === 'All Branches' || m.branch === selectedBranch) {
        if (selectedSemester === 'All' || m.semester === selectedSemester) {
          set.add(m.subject);
        }
      }
    });
    return ['All Subjects', ...Array.from(set).sort()];
  }, [activeMaterials, selectedBranch, selectedSemester]);

  const filteredMaterials = useMemo(() => {
    const q = searchInput.trim().toLowerCase();
    return activeMaterials.filter((m) => {
      if (selectedSemester !== 'All' && m.semester !== selectedSemester) return false;
      if (selectedBranch !== 'All Branches' && m.branch !== selectedBranch) return false;
      if (selectedSubject !== 'All Subjects' && m.subject !== selectedSubject) return false;
      if (
        q &&
        !m.title.toLowerCase().includes(q) &&
        !m.subject.toLowerCase().includes(q) &&
        !m.subtitle.toLowerCase().includes(q) &&
        !m.branch.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [activeMaterials, searchInput, selectedBranch, selectedSemester, selectedSubject]);

  const handleView = (mat: StudyMaterial) => {
    setViewingMaterial(mat);
    void incrementMaterialCounter(mat.id, 'views');
  };

  const handleDownload = (mat: StudyMaterial) => {
    void incrementMaterialCounter(mat.id, 'downloads');
    const htmlContent = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${mat.title} - StudentSolve</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; max-width: 820px; margin: 40px auto; padding: 0 24px; color: #0f172a; line-height: 1.7; }
  header { border-bottom: 2px solid #2563eb; padding-bottom: 16px; margin-bottom: 28px; }
  .brand { color: #2563eb; font-weight: 800; font-size: 14px; letter-spacing: 0.04em; text-transform: uppercase; }
  h1 { margin: 6px 0; font-size: 26px; }
  .meta { color: #475569; font-size: 13px; }
  pre { white-space: pre-wrap; font-family: inherit; font-size: 15px; }
</style>
</head>
<body>
  <header>
    <div class="brand">StudentSolve — B.Tech Learning Platform</div>
    <h1>${mat.title}</h1>
    <div class="meta">${mat.subject} · ${mat.branch} · ${mat.semester} · ${mat.materialType} (${mat.fileSize})</div>
  </header>
  <pre>${mat.content.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>
</body>
</html>`;
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${mat.title.replace(/[^a-zA-Z0-9]+/g, '_')}_StudentSolve.html`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    pushToast(`Downloaded "${mat.title}"`, 'success');
  };

  const handlePrintPdf = (mat: StudyMaterial) => {
    const printArea = document.getElementById('studentsolve-material-reader-body');
    if (!printArea) return;
    const originalTitle = document.title;
    document.title = `${mat.title} — StudentSolve`;
    window.print();
    document.title = originalTitle;
  };

  const headingSummary =
    selectedSubject !== 'All Subjects'
      ? `${selectedSubject}${selectedSemester !== 'All' ? ` – ${selectedSemester}` : ''}`
      : selectedSemester !== 'All'
        ? selectedSemester
        : 'All B.Tech Resources';

  return (
    <div className="min-h-screen pb-16">
      {/* Page Header Banner matching PDF Page 3 */}
      <section className="page-header-bg border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white border border-blue-100 text-blue-600 flex items-center justify-center shadow-xs shrink-0">
              <BookOpen className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Study Materials</h1>
              <p className="text-sm text-slate-600 mt-0.5">
                Notes, PDFs and unit-wise study resources for all B.Tech branches.
              </p>
            </div>
          </div>
          <BannerIllustration variant="materials" />
        </div>
      </section>

      {/* Main Layout: Sidebar + Filters + Materials List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Semester Sidebar */}
        <aside className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-3 space-y-1">
          <button
            type="button"
            onClick={() => {
              setSelectedSemester('All');
              setSelectedSubject('All Subjects');
            }}
            className={`w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              selectedSemester === 'All'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-700 hover:bg-blue-50 hover:text-blue-700'
            }`}
          >
            <Layers className="w-4 h-4 shrink-0" />
            All Materials
          </button>

          {SEMESTERS.map((sem) => (
            <button
              key={sem}
              type="button"
              onClick={() => {
                setSelectedSemester(sem);
                setSelectedSubject('All Subjects');
              }}
              className={`w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                selectedSemester === sem
                  ? 'bg-blue-600 text-white font-semibold shadow-xs'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Layers className="w-4 h-4 shrink-0 opacity-75" />
              {sem}
            </button>
          ))}
        </aside>

        {/* Right Filter Bar + Materials Container */}
        <div className="lg:col-span-9 space-y-5">
          {/* Filter Bar */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">Branch</label>
              <select
                value={selectedBranch}
                onChange={(e) => {
                  setSelectedBranch(e.target.value);
                  setSelectedSubject('All Subjects');
                }}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 text-sm font-medium text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
              >
                <option value="All Branches">All Branches</option>
                {BRANCHES.filter((b) => b !== 'All Branches').map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">Semester</label>
              <select
                value={selectedSemester}
                onChange={(e) => {
                  setSelectedSemester(e.target.value);
                  setSelectedSubject('All Subjects');
                }}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 text-sm font-medium text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
              >
                <option value="All">All Semesters</option>
                {SEMESTERS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">Subject</label>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 text-sm font-medium text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
              >
                {availableSubjects.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">Search Notes</label>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => {
                    setSearchInput(e.target.value);
                    setGlobalSearchQuery(e.target.value);
                  }}
                  placeholder="Filter materials..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-9 pr-3 py-2.5 text-sm text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Materials List Card */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 bg-[#F8FBFF] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-5 h-5 text-blue-600" />
                <h2 className="text-base font-bold text-slate-900">
                  Study Materials ({headingSummary})
                </h2>
              </div>
              <span className="text-xs font-semibold text-blue-700 tabular-nums">
                {filteredMaterials.length} {filteredMaterials.length === 1 ? 'Material' : 'Materials'}
              </span>
            </div>

            {filteredMaterials.length === 0 ? (
              <div className="p-12 text-center space-y-3">
                <p className="text-base font-semibold text-slate-800">No study materials match these filters</p>
                <p className="text-sm text-slate-500">
                  Try clearing your search or selecting another semester or branch.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedBranch('All Branches');
                    setSelectedSemester('All');
                    setSelectedSubject('All Subjects');
                    setSearchInput('');
                    setGlobalSearchQuery('');
                  }}
                  className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {filteredMaterials.map((mat) => {
                  const isSummary = mat.materialType === 'Summary' || mat.materialType === 'Syllabus';
                  return (
                    <div
                      key={mat.id}
                      className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-blue-50/30 transition-colors"
                    >
                      <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                        <div
                          className={`w-11 h-12 rounded-xl flex flex-col items-center justify-center shrink-0 font-bold text-[10px] ${
                            isSummary
                              ? 'bg-indigo-100 text-indigo-700'
                              : 'bg-red-500 text-white'
                          }`}
                        >
                          <FileText className="w-4 h-4 mb-0.5" />
                          <span>{mat.materialType === 'Summary' ? 'DOC' : 'PDF'}</span>
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                            {mat.title}
                          </h3>
                          <p className="text-xs text-slate-500 mt-1">
                            {mat.subtitle} · {mat.subject} ·{' '}
                            <span className="tabular-nums">{mat.downloads.toLocaleString()} downloads</span>
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 sm:shrink-0">
                        <span className="text-xs font-semibold text-slate-500 mr-1 tabular-nums">
                          {mat.fileSize}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleView(mat)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-blue-200 bg-white text-blue-600 text-xs font-semibold hover:bg-blue-50 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          View
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDownload(mat)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Download className="w-3.5 h-3.5" />
                          Download
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Interactive Study Material / PDF Reader Modal */}
      {viewingMaterial && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-4xl w-full max-h-[88vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 bg-[#F8FBFF] flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h3 className="text-lg font-bold text-slate-900 truncate">{viewingMaterial.title}</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {viewingMaterial.subject} · {viewingMaterial.branch} · {viewingMaterial.semester} · {viewingMaterial.fileSize}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handlePrintPdf(viewingMaterial)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-100 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={() => handleDownload(viewingMaterial)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download
                </button>
                <button
                  type="button"
                  onClick={() => setViewingMaterial(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                  aria-label="Close reader"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div
              id="studentsolve-material-reader-body"
              className="p-6 sm:p-8 overflow-y-auto space-y-4 text-slate-800 leading-relaxed"
            >
              {viewingMaterial.content.split('\n').map((line, idx) => {
                if (line.startsWith('# ')) {
                  return (
                    <h2 key={idx} className="text-2xl font-extrabold text-slate-900 pb-2 border-b border-slate-200">
                      {line.slice(2)}
                    </h2>
                  );
                }
                if (line.startsWith('## ')) {
                  return (
                    <h3 key={idx} className="text-lg font-bold text-blue-700 pt-3">
                      {line.slice(3)}
                    </h3>
                  );
                }
                if (line.startsWith('- ')) {
                  return (
                    <p key={idx} className="text-sm sm:text-base text-slate-700 pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-blue-600 before:font-bold">
                      {line.slice(2)}
                    </p>
                  );
                }
                if (!line.trim()) {
                  return <div key={idx} className="h-1" />;
                }
                return (
                  <p key={idx} className="text-sm sm:text-base text-slate-700">
                    {line}
                  </p>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
