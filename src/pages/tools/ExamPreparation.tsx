import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Lightbulb,
  ListChecks,
  Lock,
  Target,
  TrendingUp,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SEMESTERS } from '../../types/models';

const ROADMAP_STEPS = [
  {
    id: 'step_1',
    num: 1,
    title: 'Plan & Setup',
    desc: 'Set exam goals, collect syllabus, and organize your daily study schedule.',
  },
  {
    id: 'step_2',
    num: 2,
    title: 'Learn & Revise',
    desc: 'Study core unit concepts and prepare concise formula & theorem sheets.',
  },
  {
    id: 'step_3',
    num: 3,
    title: 'Practice & Test',
    desc: 'Solve MCQs, previous year university papers, and timed mock tests.',
  },
  {
    id: 'step_4',
    num: 4,
    title: 'Analyze & Improve',
    desc: 'Review mock test accuracy and reinforce weak chapters before exam day.',
  },
];

const SUBJECT_POOL = [
  'Data Structures',
  'Mathematics',
  'C Programming',
  'DBMS',
  'Operating Systems',
  'Digital Electronics',
];

export function ExamPreparation() {
  const { examPlan, saveExamPlan, questions, navigate, incrementToolUses, pushToast } = useApp();

  const [examType, setExamType] = useState('Semester Exam');
  const [semester, setSemester] = useState<string>('Semester 3');
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([
    'Data Structures',
    'Mathematics',
    'DBMS',
    'Operating Systems',
  ]);
  const [examDate, setExamDate] = useState('2026-12-15');
  const [dailyHours, setDailyHours] = useState(6);
  const [durationDays, setDurationDays] = useState(30);
  const [completedSteps, setCompletedSteps] = useState<string[]>(['step_1']);
  const [practiceTestsDone, setPracticeTestsDone] = useState(2);

  // Quick Mock Test Modal
  const [mockOpen, setMockOpen] = useState(false);
  const [mockAnswers, setMockAnswers] = useState<Record<string, number>>({});
  const [mockSubmitted, setMockSubmitted] = useState(false);

  useEffect(() => {
    if (examPlan) {
      setExamType(examPlan.examType);
      setSemester(examPlan.semester);
      setSelectedSubjects(examPlan.subjects.length > 0 ? examPlan.subjects : ['Data Structures']);
      setExamDate(examPlan.examDate);
      setDailyHours(examPlan.dailyHours);
      setDurationDays(examPlan.durationDays);
      setCompletedSteps(examPlan.completedSteps);
      setPracticeTestsDone(examPlan.practiceTestsDone);
    }
  }, [examPlan]);

  const mcqPool = useMemo(
    () => questions.filter((q) => q.type === 'MCQ' && q.options.length >= 2).slice(0, 5),
    [questions],
  );

  const progressPct = Math.round((completedSteps.length / ROADMAP_STEPS.length) * 100);

  const toggleSubject = (sub: string) => {
    setSelectedSubjects((prev) =>
      prev.includes(sub)
        ? prev.length > 1
          ? prev.filter((s) => s !== sub)
          : prev
        : [...prev, sub],
    );
  };

  const handleGeneratePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveExamPlan({
      examType,
      semester,
      subjects: selectedSubjects,
      examDate,
      dailyHours,
      durationDays,
      completedSteps,
      practiceTestsDone,
    });
    void incrementToolUses('exam-prep');
  };

  const handleToggleStep = async (stepId: string) => {
    const next = completedSteps.includes(stepId)
      ? completedSteps.filter((s) => s !== stepId)
      : [...completedSteps, stepId];
    setCompletedSteps(next);
    await saveExamPlan({
      examType,
      semester,
      subjects: selectedSubjects,
      examDate,
      dailyHours,
      durationDays,
      completedSteps: next,
      practiceTestsDone,
    });
  };

  const handleFinishMockTest = async () => {
    setMockSubmitted(true);
    const nextCount = practiceTestsDone + 1;
    setPracticeTestsDone(nextCount);
    const nextSteps = completedSteps.includes('step_3')
      ? completedSteps
      : [...completedSteps, 'step_3'];
    setCompletedSteps(nextSteps);
    await saveExamPlan({
      examType,
      semester,
      subjects: selectedSubjects,
      examDate,
      dailyHours,
      durationDays,
      completedSteps: nextSteps,
      practiceTestsDone: nextCount,
    });
    pushToast('Mock test completed and recorded in your roadmap!', 'success');
  };

  const mockScore = useMemo(() => {
    return mcqPool.reduce(
      (acc, q) => acc + (mockAnswers[q.id] === q.correctOptionIndex ? 1 : 0),
      0,
    );
  }, [mcqPool, mockAnswers]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Create Exam Plan Form matching PDF Page 12 */}
      <form
        onSubmit={handleGeneratePlan}
        className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 space-y-4"
      >
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <Target className="w-5 h-5 text-blue-600" />
          <h2 className="text-base font-bold text-slate-900">Create Your Exam Plan</h2>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Select Exam Type</label>
          <select
            value={examType}
            onChange={(e) => setExamType(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
          >
            <option value="Semester Exam">Semester Exam</option>
            <option value="Mid-Semester Exam">Mid-Semester Exam</option>
            <option value="GATE Preparation">GATE Preparation</option>
            <option value="Placement Technical Test">Placement Technical Test</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Select Semester</label>
          <select
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
          >
            {SEMESTERS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">
            Select Subjects ({selectedSubjects.length} selected)
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            {SUBJECT_POOL.map((sub) => {
              const active = selectedSubjects.includes(sub);
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() => toggleSubject(sub)}
                  className={`px-2.5 py-1.5 rounded-lg border text-xs font-medium text-left truncate transition-colors cursor-pointer ${
                    active
                      ? 'border-blue-600 bg-blue-50 text-blue-700 font-semibold'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {sub}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Exam Date</label>
            <input
              type="date"
              value={examDate}
              onChange={(e) => setExamDate(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-2.5 py-2 text-xs text-slate-800 focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Daily Study Time</label>
            <select
              value={dailyHours}
              onChange={(e) => setDailyHours(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm text-slate-800"
            >
              {[2, 4, 6, 8, 10].map((h) => (
                <option key={h} value={h}>
                  {h} Hours
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Preparation Duration</label>
          <select
            value={durationDays}
            onChange={(e) => setDurationDays(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm text-slate-800"
          >
            {[7, 15, 30, 45, 60, 90].map((d) => (
              <option key={d} value={d}>
                {d} Days
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
        >
          <Calendar className="w-4 h-4" />
          Generate Study Plan
        </button>
      </form>

      {/* Right: KPI Strip + Preparation Roadmap + Quick Access & Tips */}
      <div className="lg:col-span-8 space-y-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Study Plan</p>
              <p className="text-lg font-extrabold text-blue-700 tabular-nums">{durationDays} Days</p>
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Total Subjects</p>
              <p className="text-lg font-extrabold text-emerald-700 tabular-nums">
                {selectedSubjects.length}
              </p>
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center shrink-0">
              <ListChecks className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Practice Tests</p>
              <p className="text-lg font-extrabold text-violet-700 tabular-nums">{practiceTestsDone}</p>
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Target Progress</p>
              <p className="text-lg font-extrabold text-amber-700 tabular-nums">{progressPct}%</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          {/* Interactive 4-Step Preparation Roadmap */}
          <div className="xl:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Your Preparation Roadmap</h3>
              <span className="text-xs text-slate-500">Click any stage to mark done</span>
            </div>

            <div className="space-y-3">
              {ROADMAP_STEPS.map((step) => {
                const done = completedSteps.includes(step.id);
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => void handleToggleStep(step.id)}
                    className={`w-full text-left p-4 rounded-xl border flex items-center justify-between gap-3 transition-all cursor-pointer ${
                      done
                        ? 'bg-[#EFF6FF] border-blue-200'
                        : 'bg-slate-50/70 border-slate-200 hover:border-blue-200'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
                          done ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {step.num}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{step.title}</p>
                        <p className="text-xs text-slate-600 mt-0.5">{step.desc}</p>
                      </div>
                    </div>
                    {done ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    ) : (
                      <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Access & Tips */}
          <div className="xl:col-span-5 space-y-5">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-900">Quick Access</h3>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => navigate('materials', { search: 'Syllabus' })}
                  className="p-4 rounded-xl bg-[#F3EFFF] hover:bg-[#EAE3FF] text-center space-y-1.5 transition-colors cursor-pointer"
                >
                  <FileText className="w-5 h-5 text-violet-600 mx-auto" />
                  <p className="text-xs font-bold text-slate-800">Syllabus</p>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('materials')}
                  className="p-4 rounded-xl bg-[#EEF5FF] hover:bg-[#E0EEFF] text-center space-y-1.5 transition-colors cursor-pointer"
                >
                  <BookOpen className="w-5 h-5 text-blue-600 mx-auto" />
                  <p className="text-xs font-bold text-slate-800">Notes</p>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('questions')}
                  className="p-4 rounded-xl bg-[#FFF1F2] hover:bg-[#FFE4E6] text-center space-y-1.5 transition-colors cursor-pointer"
                >
                  <ListChecks className="w-5 h-5 text-rose-600 mx-auto" />
                  <p className="text-xs font-bold text-slate-800">PYQ Practice</p>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMockAnswers({});
                    setMockSubmitted(false);
                    setMockOpen(true);
                  }}
                  className="p-4 rounded-xl bg-[#ECFDF5] hover:bg-[#D1FAE5] text-center space-y-1.5 transition-colors cursor-pointer"
                >
                  <ClipboardCheck className="w-5 h-5 text-emerald-600 mx-auto" />
                  <p className="text-xs font-bold text-slate-800">Mock Tests</p>
                </button>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2.5">
              <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                <Lightbulb className="w-4 h-4 text-blue-600" />
                Preparation Tips
              </div>
              <ul className="space-y-2 text-xs text-slate-600">
                {[
                  'Follow a consistent daily study timetable.',
                  'Revise high-weightage units every 3 days.',
                  'Practice at least 5 years of previous university papers.',
                  'Take timed mock tests to identify weak topics early.',
                ].map((tip) => (
                  <li key={tip} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Mock Test Modal */}
      {mockOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 bg-[#F8FBFF] flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Quick B.Tech Mock Test</h3>
                <p className="text-xs text-slate-500">{mcqPool.length} multiple choice questions from Question Bank</p>
              </div>
              <button
                type="button"
                onClick={() => setMockOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              {mcqPool.map((q, idx) => (
                <div key={q.id} className="space-y-2 pb-4 border-b border-slate-100 last:border-0">
                  <p className="text-sm font-bold text-slate-900">
                    Q{idx + 1}. {q.title}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, optIdx) => {
                      const chosen = mockAnswers[q.id] === optIdx;
                      const isCorrect = optIdx === q.correctOptionIndex;
                      let cls = 'border-slate-200 text-slate-700 hover:bg-slate-50';
                      if (mockSubmitted) {
                        if (isCorrect) cls = 'border-emerald-500 bg-emerald-50 text-emerald-800 font-semibold';
                        else if (chosen) cls = 'border-red-400 bg-red-50 text-red-700';
                      } else if (chosen) {
                        cls = 'border-blue-600 bg-blue-50 text-blue-700 font-semibold';
                      }
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={mockSubmitted}
                          onClick={() => setMockAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                          className={`px-3 py-2 rounded-lg border text-left text-xs transition-colors cursor-pointer ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
              {mockSubmitted ? (
                <p className="text-sm font-bold text-emerald-700 tabular-nums">
                  Your Score: {mockScore} / {mcqPool.length} ({Math.round((mockScore / Math.max(1, mcqPool.length)) * 100)}%)
                </p>
              ) : (
                <p className="text-xs text-slate-500 tabular-nums">
                  Answered {Object.keys(mockAnswers).length} of {mcqPool.length}
                </p>
              )}
              {mockSubmitted ? (
                <button
                  type="button"
                  onClick={() => setMockOpen(false)}
                  className="px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 cursor-pointer"
                >
                  Done
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void handleFinishMockTest()}
                  className="px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 cursor-pointer"
                >
                  Submit Mock Test
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
