import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpenCheck,
  CheckCircle2,
  ChevronRight,
  FileQuestion,
  Layers,
  Lightbulb,
  Search,
  Star,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BRANCHES, SEMESTERS, type QuestionItem } from '../types/models';
import { BannerIllustration } from '../components/Illustrations';

type QuestionCategoryFilter = 'All' | 'MCQ' | 'Important' | 'PYQ' | 'Theory';

export function QuestionBankPage() {
  const { questions, globalSearchQuery, setGlobalSearchQuery, incrementQuestionUses } = useApp();

  const [categoryFilter, setCategoryFilter] = useState<QuestionCategoryFilter>('All');
  const [branchFilter, setBranchFilter] = useState<string>('All Branches');
  const [semesterFilter, setSemesterFilter] = useState<string>('All');
  const [subjectFilter, setSubjectFilter] = useState<string>('All Subjects');
  const [chapterFilter, setChapterFilter] = useState<string>('All Chapters');
  const [searchText, setSearchText] = useState(globalSearchQuery);

  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(null);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (globalSearchQuery) {
      setSearchText(globalSearchQuery);
    }
  }, [globalSearchQuery]);

  const activeQuestions = useMemo(
    () => questions.filter((q) => q.status === 'Active'),
    [questions],
  );

  const subjects = useMemo(() => {
    const s = new Set<string>();
    activeQuestions.forEach((q) => {
      if (branchFilter === 'All Branches' || q.branch === branchFilter) {
        if (semesterFilter === 'All' || q.semester === semesterFilter) {
          s.add(q.subject);
        }
      }
    });
    return ['All Subjects', ...Array.from(s).sort()];
  }, [activeQuestions, branchFilter, semesterFilter]);

  const chapters = useMemo(() => {
    const c = new Set<string>();
    activeQuestions.forEach((q) => {
      if (subjectFilter === 'All Subjects' || q.subject === subjectFilter) {
        c.add(q.chapter);
      }
    });
    return ['All Chapters', ...Array.from(c).sort()];
  }, [activeQuestions, subjectFilter]);

  const filteredQuestions = useMemo(() => {
    const qLower = searchText.trim().toLowerCase();
    return activeQuestions.filter((item) => {
      if (categoryFilter !== 'All' && item.type !== categoryFilter) return false;
      if (branchFilter !== 'All Branches' && item.branch !== branchFilter) return false;
      if (semesterFilter !== 'All' && item.semester !== semesterFilter) return false;
      if (subjectFilter !== 'All Subjects' && item.subject !== subjectFilter) return false;
      if (chapterFilter !== 'All Chapters' && item.chapter !== chapterFilter) return false;
      if (
        qLower &&
        !item.title.toLowerCase().includes(qLower) &&
        !item.subject.toLowerCase().includes(qLower) &&
        !item.chapter.toLowerCase().includes(qLower)
      ) {
        return false;
      }
      return true;
    });
  }, [activeQuestions, branchFilter, categoryFilter, chapterFilter, searchText, semesterFilter, subjectFilter]);

  const selectedQuestion: QuestionItem | null = useMemo(() => {
    if (filteredQuestions.length === 0) return null;
    const found = filteredQuestions.find((q) => q.id === selectedQuestionId);
    return found || filteredQuestions[0];
  }, [filteredQuestions, selectedQuestionId]);

  const handleSelectMcqOption = (question: QuestionItem, optionIdx: number) => {
    setSelectedOptions((prev) => ({ ...prev, [question.id]: optionIdx }));
    setRevealedSolutions((prev) => ({ ...prev, [question.id]: true }));
    void incrementQuestionUses(question.id);
  };

  const toggleSolution = (question: QuestionItem) => {
    const next = !revealedSolutions[question.id];
    setRevealedSolutions((prev) => ({ ...prev, [question.id]: next }));
    if (next) void incrementQuestionUses(question.id);
  };

  const sidebarItems: { label: string; value: QuestionCategoryFilter; icon: React.ReactNode }[] = [
    { label: 'All Questions', value: 'All', icon: <Layers className="w-4 h-4" /> },
    { label: 'MCQs', value: 'MCQ', icon: <BookOpenCheck className="w-4 h-4" /> },
    { label: 'Important Questions', value: 'Important', icon: <Star className="w-4 h-4" /> },
    { label: 'Previous Year Papers', value: 'PYQ', icon: <FileQuestion className="w-4 h-4" /> },
    { label: 'Unit-wise Theory', value: 'Theory', icon: <Layers className="w-4 h-4" /> },
  ];

  const typeTextColor = (type: QuestionItem['type']) => {
    if (type === 'MCQ') return 'text-blue-600';
    if (type === 'Important') return 'text-violet-600';
    if (type === 'PYQ') return 'text-amber-700';
    return 'text-emerald-700';
  };

  return (
    <div className="min-h-screen pb-16">
      {/* Header Banner matching PDF Page 4 */}
      <section className="page-header-bg border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white border border-blue-100 text-blue-600 flex items-center justify-center shadow-xs shrink-0">
              <Layers className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Question Bank</h1>
              <p className="text-sm text-slate-600 mt-0.5">
                Practice MCQs, Important Questions and Previous Year Questions with verified solutions.
              </p>
            </div>
          </div>
          <BannerIllustration variant="questions" />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Category Sidebar */}
        <aside className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-3 space-y-1">
          {sidebarItems.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setCategoryFilter(item.value)}
              className={`w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                categoryFilter === item.value
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </aside>

        {/* Right Filter + Split Question Workspace */}
        <div className="lg:col-span-9 space-y-5">
          {/* Top Filters */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Branch</label>
              <select
                value={branchFilter}
                onChange={(e) => {
                  setBranchFilter(e.target.value);
                  setSubjectFilter('All Subjects');
                }}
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
                onChange={(e) => {
                  setSemesterFilter(e.target.value);
                  setSubjectFilter('All Subjects');
                }}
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
              <label className="block text-xs font-semibold text-slate-500 mb-1">Subject</label>
              <select
                value={subjectFilter}
                onChange={(e) => {
                  setSubjectFilter(e.target.value);
                  setChapterFilter('All Chapters');
                }}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
              >
                {subjects.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Chapter</label>
              <select
                value={chapterFilter}
                onChange={(e) => setChapterFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
              >
                {chapters.map((c) => (
                  <option key={c} value={c}>
                    {c}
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
                  placeholder="Keyword..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-9 pr-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Two-Pane Questions List + Interactive Solution Viewer (PDF Page 4) */}
          {filteredQuestions.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-3">
              <p className="text-base font-semibold text-slate-800">No questions found for the current filters</p>
              <button
                type="button"
                onClick={() => {
                  setCategoryFilter('All');
                  setBranchFilter('All Branches');
                  setSemesterFilter('All');
                  setSubjectFilter('All Subjects');
                  setChapterFilter('All Chapters');
                  setSearchText('');
                  setGlobalSearchQuery('');
                }}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
              {/* Left Question List */}
              <div className="xl:col-span-6 bg-white border border-slate-200 rounded-2xl overflow-hidden">
                <div className="px-5 py-3.5 border-b border-slate-100 bg-[#F8FBFF] flex items-center justify-between">
                  <h2 className="text-sm font-bold text-slate-900 tabular-nums">
                    Questions ({filteredQuestions.length})
                  </h2>
                  <span className="text-xs text-slate-500">Select a question to practice</span>
                </div>
                <div className="divide-y divide-slate-100 max-h-[540px] overflow-y-auto">
                  {filteredQuestions.map((q, index) => {
                    const isSelected = selectedQuestion?.id === q.id;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setSelectedQuestionId(q.id)}
                        className={`w-full text-left px-4 py-3.5 flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                          isSelected ? 'bg-[#EFF6FF]' : 'hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <span
                            className={`text-xs font-bold mt-0.5 tabular-nums shrink-0 ${
                              isSelected ? 'text-blue-700' : 'text-slate-500'
                            }`}
                          >
                            Q{index + 1}
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-slate-900 leading-snug line-clamp-2">
                              {q.title}
                            </p>
                            <p className="text-xs text-slate-500 mt-1">
                              <span className={`font-semibold ${typeTextColor(q.type)}`}>{q.type}</span>
                              {' · '}
                              {q.subject}
                              {' · '}
                              {q.difficulty}
                            </p>
                          </div>
                        </div>
                        <ChevronRight
                          className={`w-4 h-4 shrink-0 mt-1 ${
                            isSelected ? 'text-blue-600' : 'text-slate-400'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Selected Question + Interactive MCQ & Solution Pane */}
              {selectedQuestion && (
                <div className="xl:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <div className="text-xs text-slate-500 font-medium">
                      <span className={`font-bold ${typeTextColor(selectedQuestion.type)}`}>
                        {selectedQuestion.type}
                      </span>
                      {' · '}
                      {selectedQuestion.subject}
                      {' · '}
                      {selectedQuestion.chapter}
                      {selectedQuestion.year ? ` · ${selectedQuestion.year}` : ''}
                    </div>
                    <span className="text-xs font-semibold text-slate-600 tabular-nums">
                      {selectedQuestion.marks} {selectedQuestion.marks === 1 ? 'Mark' : 'Marks'}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 leading-snug">
                    {selectedQuestion.title}
                  </h3>

                  {/* Interactive MCQ Options */}
                  {selectedQuestion.type === 'MCQ' && selectedQuestion.options.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedQuestion.options.map((opt, idx) => {
                        const letter = ['A', 'B', 'C', 'D'][idx] || String(idx + 1);
                        const chosen = selectedOptions[selectedQuestion.id];
                        const isChosen = chosen === idx;
                        const isCorrect = idx === selectedQuestion.correctOptionIndex;
                        const hasAnswered = chosen !== undefined;

                        let btnClasses =
                          'border-slate-200 bg-white text-slate-800 hover:border-blue-400 hover:bg-blue-50/40';
                        if (hasAnswered) {
                          if (isCorrect) {
                            btnClasses = 'border-blue-600 bg-blue-600 text-white shadow-xs';
                          } else if (isChosen && !isCorrect) {
                            btnClasses = 'border-red-500 bg-red-50 text-red-700';
                          } else {
                            btnClasses = 'border-slate-200 bg-slate-50 text-slate-500';
                          }
                        }

                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleSelectMcqOption(selectedQuestion, idx)}
                            className={`flex items-center justify-between gap-2 px-4 py-3 rounded-xl border text-left text-sm font-semibold transition-all cursor-pointer ${btnClasses}`}
                          >
                            <span className="flex items-center gap-2.5 min-w-0">
                              <span
                                className={`w-6 h-6 rounded-md text-xs font-bold flex items-center justify-center shrink-0 ${
                                  hasAnswered && isCorrect
                                    ? 'bg-white/20 text-white'
                                    : 'bg-slate-100 text-slate-700'
                                }`}
                              >
                                {letter}
                              </span>
                              <span className="break-words">{opt}</span>
                            </span>
                            {hasAnswered && isCorrect && <CheckCircle2 className="w-4 h-4 shrink-0 text-white" />}
                            {hasAnswered && isChosen && !isCorrect && (
                              <XCircle className="w-4 h-4 shrink-0 text-red-600" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div>
                      <button
                        type="button"
                        onClick={() => toggleSolution(selectedQuestion)}
                        className="px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
                      >
                        {revealedSolutions[selectedQuestion.id] ? 'Hide Solution' : 'View Solution & Explanation'}
                      </button>
                    </div>
                  )}

                  {/* Solution & Explanation Card matching PDF Page 4 */}
                  {(selectedQuestion.type !== 'MCQ' ||
                    selectedOptions[selectedQuestion.id] !== undefined ||
                    revealedSolutions[selectedQuestion.id]) &&
                    (revealedSolutions[selectedQuestion.id] ||
                      selectedOptions[selectedQuestion.id] !== undefined) && (
                      <div className="rounded-xl bg-[#ECFDF5] border border-emerald-200 p-4 space-y-2">
                        <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                          <Lightbulb className="w-4 h-4 text-emerald-600" />
                          Solution & Explanation
                        </div>
                        <pre className="whitespace-pre-wrap font-sans text-sm text-slate-700 leading-relaxed">
                          {selectedQuestion.solution}
                        </pre>
                      </div>
                    )}

                  {selectedQuestion.type === 'MCQ' &&
                    selectedOptions[selectedQuestion.id] === undefined && (
                      <div className="flex items-center justify-between pt-2">
                        <p className="text-xs text-slate-500">
                          Click an option above to check your answer and reveal the explanation.
                        </p>
                        <button
                          type="button"
                          onClick={() => toggleSolution(selectedQuestion)}
                          className="text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
                        >
                          Show Hint
                        </button>
                      </div>
                    )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
