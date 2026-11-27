import React, { useMemo, useState } from 'react';
import { Award, Calculator, Info, RotateCcw, Star } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const GRADE_POINTS: Record<string, { gp: number; label: string; tone: string }> = {
  O: { gp: 10, label: 'Outstanding', tone: 'bg-emerald-50 text-emerald-700' },
  'A+': { gp: 9, label: 'Excellent', tone: 'bg-blue-50 text-blue-700' },
  A: { gp: 8, label: 'Very Good', tone: 'bg-sky-50 text-sky-700' },
  'B+': { gp: 7, label: 'Good', tone: 'bg-amber-50 text-amber-700' },
  B: { gp: 6, label: 'Above Average', tone: 'bg-orange-50 text-orange-700' },
  C: { gp: 5, label: 'Average', tone: 'bg-yellow-50 text-yellow-700' },
  D: { gp: 4, label: 'Pass', tone: 'bg-rose-50 text-rose-700' },
  F: { gp: 0, label: 'Fail', tone: 'bg-red-50 text-red-700' },
};

interface SubjectRow {
  credits: number;
  grade: string;
}

const DEFAULT_ROWS: SubjectRow[] = [
  { credits: 3, grade: 'O' },
  { credits: 4, grade: 'A+' },
  { credits: 3, grade: 'B+' },
  { credits: 3, grade: 'B' },
  { credits: 4, grade: 'O' },
  { credits: 3, grade: 'B+' },
  { credits: 3, grade: 'A' },
  { credits: 3, grade: 'A+' },
];

export function SgpaCalculator() {
  const { incrementToolUses } = useApp();
  const [numSubjects, setNumSubjects] = useState(6);
  const [rows, setRows] = useState<SubjectRow[]>(DEFAULT_ROWS);

  const activeRows = rows.slice(0, numSubjects);

  const { sgpa, totalCredits, totalPoints } = useMemo(() => {
    let cSum = 0;
    let pSum = 0;
    for (const r of activeRows) {
      const gp = GRADE_POINTS[r.grade]?.gp ?? 0;
      cSum += r.credits;
      pSum += r.credits * gp;
    }
    return {
      sgpa: cSum > 0 ? Number((pSum / cSum).toFixed(2)) : 0,
      totalCredits: cSum,
      totalPoints: pSum,
    };
  }, [activeRows]);

  const updateRow = (idx: number, patch: Partial<SubjectRow>) => {
    setRows((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], ...patch };
      return next;
    });
  };

  const handleCalculateClick = () => {
    void incrementToolUses('sgpa');
  };

  const handleReset = () => {
    setNumSubjects(6);
    setRows(DEFAULT_ROWS);
  };

  const perfLabel =
    sgpa >= 9 ? 'Outstanding' : sgpa >= 8 ? 'Very Good' : sgpa >= 7 ? 'Good' : sgpa >= 6 ? 'Above Average' : sgpa >= 4 ? 'Pass' : 'Needs Focus';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left SGPA Form */}
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
          <Calculator className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-bold text-slate-900">Calculate Your SGPA</h2>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <label htmlFor="sgpa-subj-count" className="text-sm font-semibold text-slate-700">
            Number of Subjects
          </label>
          <select
            id="sgpa-subj-count"
            value={numSubjects}
            onChange={(e) => setNumSubjects(Number(e.target.value))}
            className="sm:w-56 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-800 focus:border-blue-500 focus:outline-none"
          >
            {[3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n}>
                {n} Subjects
              </option>
            ))}
          </select>
        </div>

        <div className="border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                <th className="text-left font-bold px-3.5 py-2.5">Subject</th>
                <th className="text-left font-bold px-3 py-2.5">Credits (C)</th>
                <th className="text-left font-bold px-3 py-2.5">Grade</th>
                <th className="text-right font-bold px-3.5 py-2.5">Grade Point</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {activeRows.map((row, idx) => {
                const gp = GRADE_POINTS[row.grade]?.gp ?? 0;
                return (
                  <tr key={idx}>
                    <td className="px-3.5 py-2.5 font-semibold text-slate-800 whitespace-nowrap">
                      Subject {idx + 1}
                    </td>
                    <td className="px-3 py-2">
                      <select
                        value={row.credits}
                        onChange={(e) => updateRow(idx, { credits: Number(e.target.value) })}
                        className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm tabular-nums bg-white focus:border-blue-500 focus:outline-none"
                      >
                        {[1, 2, 3, 4, 5, 6].map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-3 py-2">
                      <select
                        value={row.grade}
                        onChange={(e) => updateRow(idx, { grade: e.target.value })}
                        className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm bg-white focus:border-blue-500 focus:outline-none"
                      >
                        {Object.keys(GRADE_POINTS).map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-3.5 py-2.5 text-right font-mono text-xs text-slate-700 tabular-nums whitespace-nowrap">
                      {gp} × {row.credits} = <span className="font-bold text-slate-900">{gp * row.credits}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <button
            type="button"
            onClick={handleCalculateClick}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
          >
            <Calculator className="w-4 h-4" />
            Calculate SGPA
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-blue-200 text-blue-600 text-sm font-semibold hover:bg-blue-50 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>
      </div>

      {/* Right Result & Grade Point Reference */}
      <div className="lg:col-span-6 space-y-5">
        <div className="bg-gradient-to-r from-[#EFF6FF] to-[#F4F9FF] border border-blue-100 rounded-2xl p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <div className="text-center sm:border-r sm:border-blue-200/70 sm:pr-4">
            <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700">
              <Award className="w-4 h-4 text-blue-600" />
              Your SGPA
            </div>
            <div className="text-4xl font-extrabold text-blue-600 mt-2 tabular-nums">
              {sgpa.toFixed(2)}
            </div>
            <p className="text-xs text-slate-500 mt-1 tabular-nums">
              {totalPoints} points ÷ {totalCredits} credits
            </p>
          </div>
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700">
              <Star className="w-4 h-4 text-blue-600" />
              Performance
            </div>
            <div>
              <span className="inline-block px-5 py-2 rounded-xl bg-emerald-100 text-emerald-800 text-base font-bold">
                {perfLabel}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="md:col-span-7 bg-white border border-slate-200 rounded-2xl p-5">
            <h3 className="text-sm font-bold text-slate-900 mb-3">Grade Point Reference</h3>
            <div className="space-y-1.5">
              {Object.entries(GRADE_POINTS).map(([grade, info]) => (
                <div
                  key={grade}
                  className="grid grid-cols-3 items-center text-xs py-1.5 border-b border-slate-100 last:border-0"
                >
                  <span className="font-bold text-slate-800">{grade}</span>
                  <span className="text-center font-mono text-slate-600 tabular-nums">{info.gp}</span>
                  <span className={`text-center px-2 py-0.5 rounded-md font-semibold ${info.tone}`}>
                    {info.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-5 space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
              <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                <Info className="w-4 h-4 text-blue-600" />
                What is SGPA?
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                SGPA (Semester Grade Point Average) is the credit-weighted average of grade points earned in a single semester.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
              <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                <Calculator className="w-4 h-4 text-blue-600" />
                Formula
              </div>
              <div className="rounded-xl bg-[#F0F6FF] border border-blue-100 p-3 text-center font-mono text-xs text-slate-800">
                SGPA = Σ (C × GP) ÷ Σ C
              </div>
              <p className="text-[11px] text-slate-500">Where C = Subject Credits, GP = Grade Point.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
