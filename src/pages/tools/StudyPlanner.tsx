import React, { useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Hourglass,
  ListTodo,
  Plus,
  Target,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SEMESTERS } from '../../types/models';

const SUBJECT_OPTIONS = [
  'Mathematics',
  'C Programming',
  'Data Structures',
  'Engineering Drawing',
  'DBMS',
  'Operating Systems',
  'Digital Electronics',
  'Computer Networks',
];

const GOAL_TAGS = ['Complete Syllabus', 'Prepare for Exams', 'Improve CGPA'];

export function StudyPlanner() {
  const { studyTasks, addStudyTask, toggleStudyTask, deleteStudyTask, incrementToolUses } = useApp();

  const [semester, setSemester] = useState<string>('Semester 1');
  const [subject, setSubject] = useState<string>('Mathematics');
  const [taskTitle, setTaskTitle] = useState('');
  const [durationHours, setDurationHours] = useState('1.5');
  const [goalTag, setGoalTag] = useState('Complete Syllabus');
  const [dueDate, setDueDate] = useState(() => new Date().toISOString().slice(0, 10));

  const [calendarMonth, setCalendarMonth] = useState(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  });

  const stats = useMemo(() => {
    const total = studyTasks.length;
    const completed = studyTasks.filter((t) => t.completed).length;
    const pending = total - completed;
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, pending, pct };
  }, [studyTasks]);

  const goalStats = useMemo(() => {
    return GOAL_TAGS.map((tag) => {
      const tagged = studyTasks.filter((t) => t.goalTag === tag);
      const done = tagged.filter((t) => t.completed).length;
      const pct = tagged.length > 0 ? Math.round((done / tagged.length) * 100) : 0;
      return { tag, pct, count: tagged.length };
    });
  }, [studyTasks]);

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (taskTitle.trim().length < 2) return;
    await addStudyTask({
      semester,
      subject,
      taskTitle: taskTitle.trim(),
      durationHours: parseFloat(durationHours) || 1,
      dueDate,
      completed: false,
      goalTag,
    });
    setTaskTitle('');
    void incrementToolUses('study-planner');
  };

  // Calendar grid generation
  const calendarDays = useMemo(() => {
    const first = new Date(calendarMonth.year, calendarMonth.month, 1);
    const startWeekday = first.getDay();
    const daysInMonth = new Date(calendarMonth.year, calendarMonth.month + 1, 0).getDate();
    const cells: { day: number | null; iso?: string }[] = [];
    for (let i = 0; i < startWeekday; i++) cells.push({ day: null });
    for (let d = 1; d <= daysInMonth; d++) {
      const m = String(calendarMonth.month + 1).padStart(2, '0');
      const dayStr = String(d).padStart(2, '0');
      cells.push({ day: d, iso: `${calendarMonth.year}-${m}-${dayStr}` });
    }
    return cells;
  }, [calendarMonth]);

  const monthTitle = new Date(calendarMonth.year, calendarMonth.month, 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const shiftMonth = (delta: number) => {
    setCalendarMonth((prev) => {
      const d = new Date(prev.year, prev.month + delta, 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });
  };

  // SVG Donut ring metrics
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (stats.pct / 100) * circumference;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Create Study Plan Task Form */}
        <form
          onSubmit={handleCreateTask}
          className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 space-y-4"
        >
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <Target className="w-5 h-5 text-blue-600" />
            <h2 className="text-base font-bold text-slate-900">Create Your Study Plan</h2>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Semester</label>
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
            <label className="block text-xs font-semibold text-slate-600 mb-1">Subject</label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
            >
              {SUBJECT_OPTIONS.map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Study Task / Topic</label>
            <input
              type="text"
              required
              minLength={2}
              maxLength={200}
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              placeholder="e.g. Complete Unit-1 Linked Lists"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Duration (Hours)</label>
              <select
                value={durationHours}
                onChange={(e) => setDurationHours(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
              >
                {['0.5', '1', '1.5', '2', '3', '4', '6'].map((h) => (
                  <option key={h} value={h}>
                    {h} {h === '1' ? 'Hour' : 'Hours'}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Target Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-2.5 py-2 text-xs text-slate-800 focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Goal Category</label>
            <select
              value={goalTag}
              onChange={(e) => setGoalTag(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
            >
              {GOAL_TAGS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add to Study Plan
          </button>
        </form>

        {/* Right: KPI Strip + Tasks List + Progress Ring & Calendar */}
        <div className="lg:col-span-8 space-y-5">
          {/* 4 KPI Summary Cards matching PDF Page 11 */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            <div className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <ListTodo className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Total Tasks</p>
                <p className="text-xl font-extrabold text-slate-900 tabular-nums">{stats.total}</p>
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Completed</p>
                <p className="text-xl font-extrabold text-emerald-700 tabular-nums">{stats.completed}</p>
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                <Hourglass className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Pending</p>
                <p className="text-xl font-extrabold text-amber-700 tabular-nums">{stats.pending}</p>
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Progress</p>
                <p className="text-xl font-extrabold text-blue-600 tabular-nums">{stats.pct}%</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
            {/* Today's Study Plan Checklist */}
            <div className="xl:col-span-7 bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <div className="px-5 py-3.5 border-b border-slate-100 bg-[#F8FBFF] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  <h3 className="text-sm font-bold text-slate-900">Today&apos;s Study Plan</h3>
                </div>
                <span className="text-xs font-medium text-blue-700">
                  {new Date().toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short' })}
                </span>
              </div>

              {studyTasks.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  No tasks scheduled yet. Add your first study goal using the form on the left.
                </div>
              ) : (
                <div className="divide-y divide-slate-100 max-h-[380px] overflow-y-auto">
                  {studyTasks.map((task) => (
                    <div
                      key={task.id}
                      className="px-4 py-3 flex items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
                    >
                      <label className="flex items-start gap-3 min-w-0 cursor-pointer flex-1">
                        <input
                          type="checkbox"
                          checked={task.completed}
                          onChange={() => void toggleStudyTask(task.id)}
                          className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                        />
                        <div className="min-w-0">
                          <p
                            className={`text-sm font-semibold truncate ${
                              task.completed ? 'line-through text-slate-400' : 'text-slate-900'
                            }`}
                          >
                            {task.taskTitle}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5">
                            <span className="font-semibold text-blue-700">{task.subject}</span>
                            {' · '}
                            {task.goalTag}
                          </p>
                        </div>
                      </label>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 tabular-nums">
                          <Clock className="w-3.5 h-3.5" />
                          {task.durationHours}h
                        </span>
                        <button
                          type="button"
                          onClick={() => void deleteStudyTask(task.id)}
                          aria-label="Delete task"
                          className="p-1 text-slate-400 hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Study Progress Donut + Mini Calendar */}
            <div className="xl:col-span-5 space-y-5">
              <div className="bg-white border border-slate-200 rounded-2xl p-5">
                <h3 className="text-sm font-bold text-slate-900 mb-3">Study Progress</h3>
                <div className="flex items-center justify-between gap-4">
                  <div className="relative w-28 h-28 shrink-0">
                    <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                      <circle cx="50" cy="50" r={radius} stroke="#E2E8F0" strokeWidth="10" fill="none" />
                      <circle
                        cx="50"
                        cy="50"
                        r={radius}
                        stroke="#2563EB"
                        strokeWidth="10"
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={dashOffset}
                        className="transition-all duration-300"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-lg font-extrabold text-blue-700 tabular-nums">{stats.pct}%</span>
                      <span className="text-[10px] text-slate-500">Done</span>
                    </div>
                  </div>
                  <div className="space-y-2 text-xs flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600">Completed</span>
                      <span className="font-bold text-emerald-700 tabular-nums">{stats.completed}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600">Pending</span>
                      <span className="font-bold text-amber-700 tabular-nums">{stats.pending}</span>
                    </div>
                    <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                      <span className="text-slate-600">Total Tasks</span>
                      <span className="font-bold text-slate-900 tabular-nums">{stats.total}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Monthly Calendar */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-slate-900">Study Calendar</h3>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => shiftMonth(-1)}
                      className="p-1 rounded hover:bg-slate-100 text-slate-600 cursor-pointer"
                      aria-label="Previous Month"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-semibold text-slate-700 min-w-[96px] text-center">
                      {monthTitle}
                    </span>
                    <button
                      type="button"
                      onClick={() => shiftMonth(1)}
                      className="p-1 rounded hover:bg-slate-100 text-slate-600 cursor-pointer"
                      aria-label="Next Month"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-slate-400 mb-1">
                  {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                    <div key={d}>{d}</div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-xs tabular-nums">
                  {calendarDays.map((cell, idx) => {
                    const isSelectedDate = cell.iso === dueDate;
                    const hasTask = cell.iso && studyTasks.some((t) => t.dueDate === cell.iso);
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={!cell.day}
                        onClick={() => cell.iso && setDueDate(cell.iso)}
                        className={`h-7 rounded-lg font-medium transition-colors ${
                          !cell.day
                            ? 'invisible'
                            : isSelectedDate
                              ? 'bg-blue-600 text-white font-bold cursor-pointer'
                              : hasTask
                                ? 'bg-blue-50 text-blue-700 font-semibold cursor-pointer'
                                : 'text-slate-700 hover:bg-slate-100 cursor-pointer'
                        }`}
                      >
                        {cell.day}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Your Goals Progress Bar Section (PDF Page 11) */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 grid grid-cols-1 md:grid-cols-4 gap-5 items-center">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Your Goals</h3>
          <p className="text-xs text-slate-500 mt-0.5">Track your semester and exam goals.</p>
        </div>
        {goalStats.map((g) => (
          <div key={g.tag} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-slate-800">{g.tag}</span>
              <span className="text-blue-700 tabular-nums">{g.pct}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-blue-600 transition-all duration-300"
                style={{ width: `${g.pct}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
