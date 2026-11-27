import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Code2,
  FileText,
  ListChecks,
  Megaphone,
  Search,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HeroIllustration, ProjectCardThumbnail } from '../components/Illustrations';

export function HomePage() {
  const {
    navigate,
    materials,
    questions,
    projects,
    announcements,
    toolConfigs,
    globalSearchQuery,
    setGlobalSearchQuery,
  } = useApp();

  const [queryText, setQueryText] = useState(globalSearchQuery);

  const searchResults = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    if (q.length < 2) return null;
    const matchedMaterials = materials
      .filter(
        (m) =>
          m.status === 'Active' &&
          (m.title.toLowerCase().includes(q) ||
            m.subject.toLowerCase().includes(q) ||
            m.branch.toLowerCase().includes(q) ||
            m.semester.toLowerCase().includes(q)),
      )
      .slice(0, 4);
    const matchedQuestions = questions
      .filter(
        (item) =>
          item.status === 'Active' &&
          (item.title.toLowerCase().includes(q) ||
            item.subject.toLowerCase().includes(q) ||
            item.chapter.toLowerCase().includes(q)),
      )
      .slice(0, 4);
    const matchedProjects = projects
      .filter(
        (p) =>
          p.status === 'Active' &&
          (p.title.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)),
      )
      .slice(0, 3);
    const matchedTools = toolConfigs
      .filter(
        (t) =>
          t.status === 'Active' &&
          (t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)),
      )
      .slice(0, 3);

    return {
      materials: matchedMaterials,
      questions: matchedQuestions,
      projects: matchedProjects,
      tools: matchedTools,
      total:
        matchedMaterials.length +
        matchedQuestions.length +
        matchedProjects.length +
        matchedTools.length,
    };
  }, [materials, projects, queryText, questions, toolConfigs]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = queryText.trim();
    setGlobalSearchQuery(trimmed);
    if (!trimmed) {
      navigate('materials');
      return;
    }
    if (searchResults && searchResults.materials.length > 0) {
      navigate('materials', { search: trimmed });
    } else if (searchResults && searchResults.questions.length > 0) {
      navigate('questions', { search: trimmed });
    } else if (searchResults && searchResults.projects.length > 0) {
      navigate('projects', { search: trimmed });
    } else if (searchResults && searchResults.tools.length > 0) {
      navigate('tools', { tool: searchResults.tools[0].toolKey });
    } else {
      navigate('materials', { search: trimmed });
    }
  };

  const publishedAnnouncements = announcements
    .filter((a) => a.status === 'Published')
    .sort((a, b) => Number(b.pinned) - Number(a.pinned))
    .slice(0, 3);

  const activeMaterials = materials.filter((m) => m.status === 'Active').slice(0, 4);
  const activeProjects = projects.filter((p) => p.status === 'Active').slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Section matching PDF Page 2 */}
      <section className="hero-wave-bg border-b border-blue-100/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-16 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
                <span className="text-blue-600">B.Tech</span> Study Made Simple
              </h1>
              <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
                Notes, Questions and Useful Tools for All B.Tech Branches.
              </p>

              {/* Global Search Bar */}
              <div className="relative max-w-xl pt-1">
                <form
                  onSubmit={handleSearchSubmit}
                  className="flex items-center bg-white border border-slate-200 rounded-2xl p-1.5 shadow-sm focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 transition-all"
                >
                  <Search className="w-5 h-5 text-slate-400 ml-3 shrink-0" />
                  <input
                    type="text"
                    value={queryText}
                    onChange={(e) => setQueryText(e.target.value)}
                    placeholder="Search subject, notes, questions..."
                    aria-label="Search subject, notes, questions"
                    className="w-full px-3 py-2.5 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
                  />
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors shrink-0 cursor-pointer"
                  >
                    Search
                  </button>
                </form>

                {/* Instant Search Dropdown */}
                {searchResults && (
                  <div className="absolute left-0 right-0 mt-2 bg-white border border-slate-200 rounded-2xl shadow-lg p-4 z-30 space-y-3 max-h-96 overflow-y-auto">
                    {searchResults.total === 0 ? (
                      <p className="text-sm text-slate-500 py-2 text-center">
                        No exact matches for &ldquo;{queryText}&rdquo;. Press Search to browse all materials.
                      </p>
                    ) : (
                      <>
                        {searchResults.materials.length > 0 && (
                          <div>
                            <p className="text-xs font-semibold text-slate-400 mb-1.5">Study Materials</p>
                            <div className="space-y-1">
                              {searchResults.materials.map((m) => (
                                <button
                                  key={m.id}
                                  type="button"
                                  onClick={() => navigate('materials', { search: m.title })}
                                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-blue-50 flex items-center justify-between gap-2 cursor-pointer"
                                >
                                  <span className="text-sm font-medium text-slate-800 truncate">{m.title}</span>
                                  <span className="text-xs text-slate-500 shrink-0">{m.semester}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                        {searchResults.questions.length > 0 && (
                          <div>
                            <p className="text-xs font-semibold text-slate-400 mb-1.5">Question Bank</p>
                            <div className="space-y-1">
                              {searchResults.questions.map((q) => (
                                <button
                                  key={q.id}
                                  type="button"
                                  onClick={() => navigate('questions', { search: q.subject })}
                                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-violet-50 flex items-center justify-between gap-2 cursor-pointer"
                                >
                                  <span className="text-sm font-medium text-slate-800 truncate">{q.title}</span>
                                  <span className="text-xs text-slate-500 shrink-0">{q.type}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                        {searchResults.tools.length > 0 && (
                          <div>
                            <p className="text-xs font-semibold text-slate-400 mb-1.5">Student Tools</p>
                            <div className="space-y-1">
                              {searchResults.tools.map((t) => (
                                <button
                                  key={t.id}
                                  type="button"
                                  onClick={() => navigate('tools', { tool: t.toolKey })}
                                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-emerald-50 flex items-center justify-between gap-2 cursor-pointer"
                                >
                                  <span className="text-sm font-medium text-slate-800">{t.name}</span>
                                  <span className="text-xs text-emerald-700">Open Tool</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                        {searchResults.projects.length > 0 && (
                          <div>
                            <p className="text-xs font-semibold text-slate-400 mb-1.5">Projects</p>
                            <div className="space-y-1">
                              {searchResults.projects.map((p) => (
                                <button
                                  key={p.id}
                                  type="button"
                                  onClick={() => navigate('projects', { search: p.title })}
                                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-amber-50 flex items-center justify-between gap-2 cursor-pointer"
                                >
                                  <span className="text-sm font-medium text-slate-800 truncate">{p.title}</span>
                                  <span className="text-xs text-slate-500 shrink-0">{p.category}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <HeroIllustration />
            </div>
          </div>

          {/* 4 Main Section Feature Cards matching PDF Page 2 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
            <button
              type="button"
              onClick={() => navigate('materials')}
              className="group text-left rounded-2xl bg-[#EEF5FF] hover:bg-[#E2EEFF] border border-blue-100 p-6 transition-all cursor-pointer flex flex-col justify-between min-h-[154px]"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-white text-blue-600 flex items-center justify-center shadow-xs mb-4">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h2 className="text-lg font-bold text-slate-900">Study Materials</h2>
                <p className="text-sm text-slate-600 mt-0.5">Notes & PDFs</p>
              </div>
              <div className="flex items-center justify-between mt-4">
                <span className="text-xs font-medium text-blue-700 tabular-nums">
                  {materials.filter((m) => m.status === 'Active').length} Resources
                </span>
                <span className="w-8 h-8 rounded-full bg-white text-blue-600 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('questions')}
              className="group text-left rounded-2xl bg-[#F3EFFF] hover:bg-[#EAE3FF] border border-violet-100 p-6 transition-all cursor-pointer flex flex-col justify-between min-h-[154px]"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-white text-violet-600 flex items-center justify-center shadow-xs mb-4">
                  <ListChecks className="w-6 h-6" />
                </div>
                <h2 className="text-lg font-bold text-slate-900">Question Bank</h2>
                <p className="text-sm text-slate-600 mt-0.5">MCQs & PYQs</p>
              </div>
              <div className="flex items-center justify-between mt-4">
                <span className="text-xs font-medium text-violet-700 tabular-nums">
                  {questions.filter((q) => q.status === 'Active').length} Solved Questions
                </span>
                <span className="w-8 h-8 rounded-full bg-white text-violet-600 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('tools')}
              className="group text-left rounded-2xl bg-[#ECFDF3] hover:bg-[#DFF9EA] border border-emerald-100 p-6 transition-all cursor-pointer flex flex-col justify-between min-h-[154px]"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-white text-emerald-600 flex items-center justify-center shadow-xs mb-4">
                  <Calculator className="w-6 h-6" />
                </div>
                <h2 className="text-lg font-bold text-slate-900">Student Tools</h2>
                <p className="text-sm text-slate-600 mt-0.5">CGPA, Attendance & More</p>
              </div>
              <div className="flex items-center justify-between mt-4">
                <span className="text-xs font-medium text-emerald-700 tabular-nums">
                  {toolConfigs.filter((t) => t.status === 'Active').length} Interactive Tools
                </span>
                <span className="w-8 h-8 rounded-full bg-white text-emerald-600 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('projects')}
              className="group text-left rounded-2xl bg-[#FFF6ED] hover:bg-[#FFEDD8] border border-amber-100 p-6 transition-all cursor-pointer flex flex-col justify-between min-h-[154px]"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-white text-orange-600 flex items-center justify-center shadow-xs mb-4">
                  <Code2 className="w-6 h-6" />
                </div>
                <h2 className="text-lg font-bold text-slate-900">Projects</h2>
                <p className="text-sm text-slate-600 mt-0.5">Project Ideas & Reports</p>
              </div>
              <div className="flex items-center justify-between mt-4">
                <span className="text-xs font-medium text-orange-700 tabular-nums">
                  {projects.filter((p) => p.status === 'Active').length} B.Tech Projects
                </span>
                <span className="w-8 h-8 rounded-full bg-white text-orange-600 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Latest Announcements Section */}
      {publishedAnnouncements.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <Megaphone className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-bold text-slate-900">Latest Announcements</h2>
            </div>
            <span className="text-xs text-slate-500">Academic updates & schedules</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {publishedAnnouncements.map((ann) => (
              <div
                key={ann.id}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                    <span className="font-semibold text-blue-700">{ann.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ann.publishedDate}</span>
                    {ann.priority === 'High' && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-red-600">Important</span>
                      </>
                    )}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 leading-snug">{ann.title}</h3>
                  <p className="text-sm text-slate-600 mt-2 line-clamp-3">{ann.content}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Popular Study Materials Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Popular Study Materials</h2>
            <p className="text-sm text-slate-500 mt-0.5">Semester-wise notes and solved university papers</p>
          </div>
          <button
            type="button"
            onClick={() => navigate('materials')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeMaterials.map((mat) => (
            <div
              key={mat.id}
              className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex items-center justify-between gap-4 hover:border-blue-200 transition-colors"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 truncate">{mat.title}</h3>
                  <p className="text-xs text-slate-500 mt-0.5 truncate">
                    {mat.subject} · {mat.semester} · {mat.fileSize}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate('materials', { search: mat.title })}
                className="px-3.5 py-2 rounded-lg bg-blue-50 text-blue-700 text-xs font-semibold hover:bg-blue-600 hover:text-white transition-colors shrink-0 cursor-pointer"
              >
                Open
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Tools Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
        <div className="bg-[#EFF6FF] border border-blue-100 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Essential Engineering Calculators & Tools</h2>
            <p className="text-sm text-slate-600 mt-1">
              Jump directly into CGPA, SGPA, 75% Attendance tracker, Study Planner, or Code Playground.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {(
              [
                ['CGPA Calculator', 'cgpa'],
                ['SGPA Calculator', 'sgpa'],
                ['Attendance', 'attendance'],
                ['Study Planner', 'study-planner'],
                ['Code Playground', 'code-playground'],
              ] as const
            ).map(([label, key]) => (
              <button
                key={key}
                type="button"
                onClick={() => navigate('tools', { tool: key })}
                className="px-4 py-2 rounded-lg bg-white border border-blue-200 text-sm font-semibold text-blue-700 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-colors cursor-pointer"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Engineering Projects */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Featured Engineering Projects</h2>
            <p className="text-sm text-slate-500 mt-0.5">Ready-to-explore abstracts, source code, and project reports</p>
          </div>
          <button
            type="button"
            onClick={() => navigate('projects')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
          >
            Explore All
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {activeProjects.map((proj) => (
            <div
              key={proj.id}
              className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between hover:border-blue-200 transition-colors"
            >
              <div>
                <ProjectCardThumbnail category={proj.category} />
                <p className="text-xs font-medium text-blue-600 mt-3">
                  {proj.projectType} · {proj.semester}
                </p>
                <h3 className="text-base font-bold text-slate-900 mt-1">{proj.title}</h3>
                <p className="text-xs text-slate-600 mt-1.5 line-clamp-2">{proj.description}</p>
              </div>
              <button
                type="button"
                onClick={() => navigate('projects', { search: proj.title })}
                className="mt-4 w-full py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
              >
                View Project & Code
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
