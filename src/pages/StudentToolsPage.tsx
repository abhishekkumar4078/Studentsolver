import React from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  Calculator,
  CalendarCheck,
  CalendarDays,
  ChevronRight,
  Code2,
  GraduationCap,
  Grid2X2,
  Percent,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { ToolKey } from '../types/models';
import { BannerIllustration } from '../components/Illustrations';
import { CgpaCalculator } from './tools/CgpaCalculator';
import { SgpaCalculator } from './tools/SgpaCalculator';
import { PercentageCalculator } from './tools/PercentageCalculator';
import { AttendanceCalculator } from './tools/AttendanceCalculator';
import { StudyPlanner } from './tools/StudyPlanner';
import { ExamPreparation } from './tools/ExamPreparation';
import { CodePlayground } from './tools/CodePlayground';
import { UnitConverter } from './tools/UnitConverter';

interface ToolCardMeta {
  key: ToolKey;
  title: string;
  accentWord?: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  iconText: string;
  bannerVariant: 'calculator' | 'planner' | 'code' | 'tools';
}

const TOOLS_META: ToolCardMeta[] = [
  {
    key: 'cgpa',
    title: 'CGPA Calculator',
    subtitle: 'Calculate your Cumulative Grade Point Average (CGPA) easily for all semesters.',
    icon: GraduationCap,
    iconBg: 'bg-blue-50',
    iconText: 'text-blue-600',
    bannerVariant: 'calculator',
  },
  {
    key: 'sgpa',
    title: 'SGPA Calculator',
    subtitle: 'Calculate your Semester Grade Point Average (SGPA) easily.',
    icon: Calculator,
    iconBg: 'bg-violet-50',
    iconText: 'text-violet-600',
    bannerVariant: 'calculator',
  },
  {
    key: 'percentage',
    title: 'Percentage Calculator',
    accentWord: 'Calculator',
    subtitle: 'Convert marks or CGPA to percentage easily and accurately.',
    icon: Percent,
    iconBg: 'bg-emerald-50',
    iconText: 'text-emerald-600',
    bannerVariant: 'calculator',
  },
  {
    key: 'attendance',
    title: 'Attendance Calculator',
    accentWord: 'Calculator',
    subtitle: 'Track, calculate and plan your class attendance easily.',
    icon: CalendarCheck,
    iconBg: 'bg-amber-50',
    iconText: 'text-amber-600',
    bannerVariant: 'planner',
  },
  {
    key: 'study-planner',
    title: 'Study Planner',
    accentWord: 'Planner',
    subtitle: 'Plan your study, track your progress and achieve your B.Tech goals.',
    icon: CalendarDays,
    iconBg: 'bg-sky-50',
    iconText: 'text-sky-600',
    bannerVariant: 'planner',
  },
  {
    key: 'exam-prep',
    title: 'Exam Preparation',
    accentWord: 'Preparation',
    subtitle: 'Plan, practice and prepare for your semester and competitive exams.',
    icon: BookOpen,
    iconBg: 'bg-indigo-50',
    iconText: 'text-indigo-600',
    bannerVariant: 'planner',
  },
  {
    key: 'code-playground',
    title: 'Code Playground',
    accentWord: 'Playground',
    subtitle: 'Write, run and test your code online in multiple programming languages.',
    icon: Code2,
    iconBg: 'bg-blue-50',
    iconText: 'text-blue-600',
    bannerVariant: 'code',
  },
  {
    key: 'unit-converter',
    title: 'Unit Converter',
    accentWord: 'Converter',
    subtitle: 'Convert engineering units (length, weight, time, temperature, data).',
    icon: ArrowLeftRight,
    iconBg: 'bg-rose-50',
    iconText: 'text-rose-600',
    bannerVariant: 'tools',
  },
];

export function StudentToolsPage() {
  const { activeTool, navigate, toolConfigs } = useApp();

  const enabledKeys = new Set(
    toolConfigs.filter((t) => t.status === 'Active').map((t) => t.toolKey),
  );
  const visibleTools = TOOLS_META.filter((t) => enabledKeys.size === 0 || enabledKeys.has(t.key));
  const currentMeta = activeTool ? TOOLS_META.find((t) => t.key === activeTool) : null;

  if (activeTool && currentMeta) {
    const Icon = currentMeta.icon;
    return (
      <div className="min-h-screen pb-16">
        {/* Breadcrumb + Tool Banner matching PDF Pages 7–13 */}
        <section className="page-header-bg border-b border-blue-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-6 space-y-4">
            <nav className="flex items-center gap-2 text-xs font-medium text-slate-500" aria-label="Breadcrumb">
              <button
                type="button"
                onClick={() => navigate('home')}
                className="hover:text-blue-600 cursor-pointer"
              >
                Home
              </button>
              <ChevronRight className="w-3.5 h-3.5" />
              <button
                type="button"
                onClick={() => navigate('tools', { tool: null })}
                className="hover:text-blue-600 cursor-pointer"
              >
                Tools
              </button>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-slate-900 font-semibold">{currentMeta.title}</span>
            </nav>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-2xl bg-white border border-blue-100 flex items-center justify-center shadow-xs shrink-0 ${currentMeta.iconText}`}>
                  <Icon className="w-7 h-7" />
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    {currentMeta.title}
                  </h1>
                  <p className="text-sm text-slate-600 mt-0.5">{currentMeta.subtitle}</p>
                </div>
              </div>
              <BannerIllustration variant={currentMeta.bannerVariant} />
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-7 space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate('tools', { tool: null })}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              All Student Tools
            </button>

            <div className="flex flex-wrap gap-1.5">
              {visibleTools.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => navigate('tools', { tool: t.key })}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    t.key === activeTool
                      ? 'bg-blue-600 text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {t.title.replace(' Calculator', '')}
                </button>
              ))}
            </div>
          </div>

          {activeTool === 'cgpa' && <CgpaCalculator />}
          {activeTool === 'sgpa' && <SgpaCalculator />}
          {activeTool === 'percentage' && <PercentageCalculator />}
          {activeTool === 'attendance' && <AttendanceCalculator />}
          {activeTool === 'study-planner' && <StudyPlanner />}
          {activeTool === 'exam-prep' && <ExamPreparation />}
          {activeTool === 'code-playground' && <CodePlayground />}
          {activeTool === 'unit-converter' && <UnitConverter />}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-16">
      {/* Tools Hub Header Banner matching PDF Page 5 */}
      <section className="page-header-bg border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white border border-blue-100 text-blue-600 flex items-center justify-center shadow-xs shrink-0">
              <Grid2X2 className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Student <span className="text-blue-600">Tools</span>
              </h1>
              <p className="text-sm text-slate-600 mt-0.5">
                Useful calculators and academic tools for B.Tech students.
              </p>
            </div>
          </div>
          <BannerIllustration variant="tools" />
        </div>
      </section>

      {/* 4x2 Tools Grid matching PDF Page 5 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-9">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleTools.map((tool) => {
            const Icon = tool.icon;
            const cfg = toolConfigs.find((c) => c.toolKey === tool.key);
            return (
              <button
                key={tool.key}
                type="button"
                onClick={() => navigate('tools', { tool: tool.key })}
                className="group text-left bg-white border border-slate-200 hover:border-blue-300 rounded-2xl p-6 flex flex-col justify-between min-h-[176px] transition-all cursor-pointer shadow-2xs hover:shadow-md"
              >
                <div>
                  <div
                    className={`w-12 h-12 rounded-xl ${tool.iconBg} ${tool.iconText} flex items-center justify-center mb-4`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h2 className="text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                    {tool.title}
                  </h2>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed line-clamp-2">
                    {tool.subtitle}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
                  <span className="text-[11px] font-medium text-slate-400 tabular-nums">
                    {cfg ? `${cfg.totalUses.toLocaleString()} uses` : 'Open Tool'}
                  </span>
                  <span className="w-7 h-7 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
