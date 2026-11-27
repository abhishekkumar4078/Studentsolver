import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Cpu,
  Database,
  Download,
  ExternalLink,
  FolderGit2,
  Globe,
  Layers,
  Search,
  Smartphone,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BRANCHES, SEMESTERS, type EngineeringProject } from '../types/models';
import { BannerIllustration, ProjectCardThumbnail } from '../components/Illustrations';

const PROJECT_CATEGORIES = [
  { label: 'All Projects', value: 'All', icon: Layers },
  { label: 'Web Development', value: 'Web Development', icon: Globe },
  { label: 'AI / Machine Learning', value: 'AI / Machine Learning', icon: Sparkles },
  { label: 'Mobile App', value: 'Mobile App', icon: Smartphone },
  { label: 'Data Science', value: 'Data Science', icon: Database },
  { label: 'IoT & Embedded', value: 'IoT & Embedded', icon: Cpu },
  { label: 'Engineering Projects', value: 'Engineering Projects', icon: Wrench },
  { label: 'Mini Projects', value: 'Mini Projects', icon: FolderGit2 },
];

export function ProjectsPage() {
  const { projects, globalSearchQuery, setGlobalSearchQuery, incrementProjectCounter, pushToast } = useApp();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [branchFilter, setBranchFilter] = useState('All Branches');
  const [semesterFilter, setSemesterFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All Types');
  const [searchText, setSearchText] = useState(globalSearchQuery);

  const [detailProject, setDetailProject] = useState<EngineeringProject | null>(null);
  const [codeProject, setCodeProject] = useState<EngineeringProject | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (globalSearchQuery) setSearchText(globalSearchQuery);
  }, [globalSearchQuery]);

  const activeProjects = useMemo(
    () => projects.filter((p) => p.status === 'Active'),
    [projects],
  );

  const projectTypes = useMemo(() => {
    const s = new Set<string>();
    activeProjects.forEach((p) => s.add(p.projectType));
    return ['All Types', ...Array.from(s).sort()];
  }, [activeProjects]);

  const filteredProjects = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return activeProjects.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (branchFilter !== 'All Branches' && p.branch !== branchFilter) return false;
      if (semesterFilter !== 'All' && p.semester !== semesterFilter) return false;
      if (typeFilter !== 'All Types' && p.projectType !== typeFilter) return false;
      if (
        q &&
        !p.title.toLowerCase().includes(q) &&
        !p.description.toLowerCase().includes(q) &&
        !p.category.toLowerCase().includes(q) &&
        !p.techStack.join(' ').toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [activeProjects, branchFilter, searchText, selectedCategory, semesterFilter, typeFilter]);

  const handleOpenCode = (p: EngineeringProject) => {
    setCodeProject(p);
    void incrementProjectCounter(p.id, 'views');
  };

  const handleOpenDetail = (p: EngineeringProject) => {
    setDetailProject(p);
    void incrementProjectCounter(p.id, 'views');
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      pushToast('Source code copied to clipboard!', 'success');
      window.setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      pushToast('Could not copy automatically; please select and copy.', 'info');
    }
  };

  const handleDownloadSource = (p: EngineeringProject) => {
    void incrementProjectCounter(p.id, 'downloads');
    const ext =
      p.codeLanguage === 'python'
        ? 'py'
        : p.codeLanguage === 'cpp'
          ? 'cpp'
          : p.codeLanguage === 'c'
            ? 'c'
            : 'js';
    const blob = new Blob([p.sourceCode], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${p.title.replace(/[^a-zA-Z0-9]+/g, '_')}.${ext}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    pushToast(`Downloaded source file for "${p.title}"`, 'success');
  };

  const handleDownloadReport = (p: EngineeringProject) => {
    void incrementProjectCounter(p.id, 'downloads');
    const docText = `STUDENTSOLVE — B.TECH ENGINEERING PROJECT REPORT\n==================================================\nProject Title: ${p.title}\nCategory: ${p.category} (${p.projectType})\nBranch: ${p.branch} | ${p.semester}\nTech Stack: ${p.techStack.join(', ')}\n\n1. ABSTRACT\n${p.abstract}\n\n2. REPORT & EVALUATION SUMMARY\n${p.reportSummary}\n\n3. CORE SOURCE CODE (${p.codeLanguage.toUpperCase()})\n${p.sourceCode}\n`;
    const blob = new Blob([docText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${p.title.replace(/[^a-zA-Z0-9]+/g, '_')}_Project_Report.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    pushToast(`Downloaded report for "${p.title}"`, 'success');
  };

  return (
    <div className="min-h-screen pb-16">
      {/* Header Banner matching PDF Page 6 */}
      <section className="page-header-bg border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white border border-blue-100 text-blue-600 flex items-center justify-center shadow-xs shrink-0">
              <Code2 className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Projects</h1>
              <p className="text-sm text-slate-600 mt-0.5">
                Project ideas, source code, reports and presentations for all B.Tech branches.
              </p>
            </div>
          </div>
          <BannerIllustration variant="projects" />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Category Sidebar */}
        <aside className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-3 space-y-1">
          {PROJECT_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => setSelectedCategory(cat.value)}
                className={`w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  selectedCategory === cat.value
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {cat.label}
              </button>
            );
          })}
        </aside>

        {/* Right Filter Bar + Project Cards Grid */}
        <div className="lg:col-span-9 space-y-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Branch</label>
              <select
                value={branchFilter}
                onChange={(e) => setBranchFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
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
              <label className="block text-xs font-semibold text-slate-500 mb-1">Semester</label>
              <select
                value={semesterFilter}
                onChange={(e) => setSemesterFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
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
              <label className="block text-xs font-semibold text-slate-500 mb-1">Project Type</label>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
              >
                {projectTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Search</label>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => {
                    setSearchText(e.target.value);
                    setGlobalSearchQuery(e.target.value);
                  }}
                  placeholder="Search projects..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-9 pr-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-3">
              <p className="text-base font-semibold text-slate-800">No projects match your current filters</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setBranchFilter('All Branches');
                  setSemesterFilter('All');
                  setTypeFilter('All Types');
                  setSearchText('');
                  setGlobalSearchQuery('');
                }}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between hover:border-blue-200 transition-colors"
                >
                  <div>
                    <ProjectCardThumbnail category={project.category} />
                    <div className="flex items-center justify-between gap-2 mt-3 text-xs text-slate-500">
                      <span className="font-semibold text-blue-600">{project.projectType}</span>
                      <span>{project.semester}</span>
                    </div>
                    <h2 className="text-base font-bold text-slate-900 mt-1">{project.title}</h2>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-2 truncate">
                      {project.techStack.join(' · ')}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => handleOpenCode(project)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-blue-200 text-blue-600 text-xs font-semibold hover:bg-blue-50 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      Source Code
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenDetail(project)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      View Project
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Project Details & Report Modal */}
      {detailProject && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-3xl w-full max-h-[88vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 bg-[#F8FBFF] flex items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">{detailProject.title}</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {detailProject.category} · {detailProject.branch} · {detailProject.semester}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDetailProject(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              <div>
                <h4 className="text-sm font-bold text-slate-900 mb-1.5">Project Abstract</h4>
                <p className="text-sm text-slate-700 leading-relaxed">{detailProject.abstract}</p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-slate-900 mb-1.5">Technology Stack</h4>
                <p className="text-sm text-blue-700 font-medium">{detailProject.techStack.join(' · ')}</p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-slate-900 mb-1.5">Report & Documentation Outline</h4>
                <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-4">
                  {detailProject.reportSummary}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                <span className="text-xs text-slate-500 tabular-nums">
                  {detailProject.views.toLocaleString()} views · {detailProject.downloads.toLocaleString()} downloads
                </span>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      const p = detailProject;
                      setDetailProject(null);
                      setCodeProject(p);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-blue-200 text-blue-600 text-xs font-semibold hover:bg-blue-50 cursor-pointer"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    Inspect Source Code
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadReport(detailProject)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Report
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Source Code Modal */}
      {codeProject && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-3xl w-full max-h-[88vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 bg-[#F8FBFF] flex items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">{codeProject.title} — Source Code</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Language: {codeProject.codeLanguage.toUpperCase()} · {codeProject.branch}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleCopyCode(codeProject.sourceCode)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-100 cursor-pointer"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedCode ? 'Copied' : 'Copy Code'}
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadSource(codeProject)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download
                </button>
                <button
                  type="button"
                  onClick={() => setCodeProject(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-5 bg-[#0F172A] overflow-auto flex-1">
              <pre className="font-mono text-xs sm:text-sm text-slate-100 leading-relaxed whitespace-pre">
                {codeProject.sourceCode}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
