import React, { useMemo, useState } from 'react';
import { Award, Calculator, Info, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

type CalcMode = 'single' | 'multiple' | 'cgpa';

const GRADE_TABLE = [
  { range: '≥ 90%', grade: 'O (Outstanding)', tone: 'bg-emerald-50 text-emerald-700' },
  { range: '80% – 89.99%', grade: 'A+ (Excellent)', tone: 'bg-blue-50 text-blue-700' },
  { range: '70% – 79.99%', grade: 'A (Very Good)', tone: 'bg-sky-50 text-sky-700' },
  { range: '60% – 69.99%', grade: 'B+ (Good)', tone: 'bg-amber-50 text-amber-700' },
  { range: '50% – 59.99%', grade: 'B (Average)', tone: 'bg-orange-50 text-orange-700' },
  { range: '40% – 49.99%', grade: 'C (Pass)', tone: 'bg-rose-50 text-rose-700' },
  { range: '< 40%', grade: 'F (Fail)', tone: 'bg-red-50 text-red-700' },
];

export function PercentageCalculator() {
  const { incrementToolUses } = useApp();
  const [mode, setMode] = useState<CalcMode>('single');

  // Single subject
  const [obtained, setObtained] = useState('85');
  const [total, setTotal] = useState('100');

  // Multiple subjects
  const [subjects, setSubjects] = useState([
    { name: 'Mathematics', obtained: '88', total: '100' },
    { name: 'Data Structures', obtained: '91', total: '100' },
    { name: 'Operating Systems', obtained: '82', total: '100' },
    { name: 'DBMS', obtained: '79', total: '100' },
  ]);

  // CGPA to percentage
  const [cgpaInput, setCgpaInput] = useState('8.95');
  const [multiplier, setMultiplier] = useState<'9.5' | '10'>('9.5');

  const percentage = useMemo(() => {
    if (mode === 'single') {
      const o = parseFloat(obtained);
      const t = parseFloat(total);
      if (Number.isNaN(o) || Number.isNaN(t) || t <= 0) return 0;
      return Math.max(0, Math.min(100, (o / t) * 100));
    }
    if (mode === 'multiple') {
      let oSum = 0;
      let tSum = 0;
      for (const s of subjects) {
        const o = parseFloat(s.obtained);
        const t = parseFloat(s.total);
        if (!Number.isNaN(o) && !Number.isNaN(t) && t > 0) {
          oSum += o;
          tSum += t;
        }
      }
      return tSum > 0 ? Math.max(0, Math.min(100, (oSum / tSum) * 100)) : 0;
    }
    const c = parseFloat(cgpaInput);
    if (Number.isNaN(c) || c < 0 || c > 10) return 0;
    return Math.min(100, c * parseFloat(multiplier));
  }, [cgpaInput, mode, multiplier, obtained, subjects, total]);

  const gradeInfo = useMemo(() => {
    if (percentage >= 90) return { label: 'O (Outstanding)', cls: 'bg-emerald-100 text-emerald-800' };
    if (percentage >= 80) return { label: 'A+ (Excellent)', cls: 'bg-emerald-100 text-emerald-800' };
    if (percentage >= 70) return { label: 'A (Very Good)', cls: 'bg-blue-100 text-blue-800' };
    if (percentage >= 60) return { label: 'B+ (Good)', cls: 'bg-amber-100 text-amber-800' };
    if (percentage >= 50) return { label: 'B (Average)', cls: 'bg-orange-100 text-orange-800' };
    if (percentage >= 40) return { label: 'C (Pass)', cls: 'bg-rose-100 text-rose-800' };
    return { label: 'F (Fail)', cls: 'bg-red-100 text-red-800' };
  }, [percentage]);

  const handleReset = () => {
    setObtained('85');
    setTotal('100');
    setCgpaInput('8.95');
    setSubjects([
      { name: 'Mathematics', obtained: '88', total: '100' },
      { name: 'Data Structures', obtained: '91', total: '100' },
      { name: 'Operating Systems', obtained: '82', total: '100' },
      { name: 'DBMS', obtained: '79', total: '100' },
    ]);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
          <Calculator className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-bold text-slate-900">Calculate Percentage</h2>
        </div>

        {/* Mode Tabs matching PDF Page 9 */}
        <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-xl">
          {(
            [
              ['single', 'Single Subject'],
              ['multiple', 'Multiple Subjects'],
              ['cgpa', 'CGPA to %'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setMode(key)}
              className={`py-2 px-2 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                mode === key ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {mode === 'single' && (
          <div className="grid grid-cols-2 gap-4 items-end">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Marks Obtained</label>
              <input
                type="number"
                min="0"
                value={obtained}
                onChange={(e) => setObtained(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold tabular-nums focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Total Marks</label>
              <input
                type="number"
                min="1"
                value={total}
                onChange={(e) => setTotal(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold tabular-nums focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>
        )}

        {mode === 'multiple' && (
          <div className="space-y-3">
            {subjects.map((sub, idx) => (
              <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                <input
                  type="text"
                  value={sub.name}
                  onChange={(e) =>
                    setSubjects((prev) =>
                      prev.map((item, i) => (i === idx ? { ...item, name: e.target.value } : item)),
                    )
                  }
                  placeholder="Subject"
                  className="col-span-5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium"
                />
                <input
                  type="number"
                  min="0"
                  value={sub.obtained}
                  onChange={(e) =>
                    setSubjects((prev) =>
                      prev.map((item, i) => (i === idx ? { ...item, obtained: e.target.value } : item)),
                    )
                  }
                  placeholder="Obtained"
                  className="col-span-3 rounded-lg border border-slate-200 px-2.5 py-2 text-xs tabular-nums"
                />
                <input
                  type="number"
                  min="1"
                  value={sub.total}
                  onChange={(e) =>
                    setSubjects((prev) =>
                      prev.map((item, i) => (i === idx ? { ...item, total: e.target.value } : item)),
                    )
                  }
                  placeholder="Total"
                  className="col-span-3 rounded-lg border border-slate-200 px-2.5 py-2 text-xs tabular-nums"
                />
                <button
                  type="button"
                  onClick={() => setSubjects((prev) => prev.filter((_, i) => i !== idx))}
                  disabled={subjects.length <= 1}
                  className="col-span-1 p-1.5 text-slate-400 hover:text-red-600 disabled:opacity-30 cursor-pointer"
                  aria-label="Remove subject"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                setSubjects((prev) => [
                  ...prev,
                  { name: `Subject ${prev.length + 1}`, obtained: '80', total: '100' },
                ])
              }
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Subject
            </button>
          </div>
        )}

        {mode === 'cgpa' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Enter CGPA (0–10)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="10"
                value={cgpaInput}
                onChange={(e) => setCgpaInput(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold tabular-nums focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">University Formula</label>
              <select
                value={multiplier}
                onChange={(e) => setMultiplier(e.target.value as '9.5' | '10')}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white focus:border-blue-500 focus:outline-none"
              >
                <option value="9.5">CGPA × 9.5 (AICTE / Standard)</option>
                <option value="10">CGPA × 10 (Direct Scale)</option>
              </select>
            </div>
          </div>
        )}

        <div className="space-y-2.5 pt-2">
          <button
            type="button"
            onClick={() => void incrementToolUses('percentage')}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
          >
            <Calculator className="w-4 h-4" />
            Calculate Percentage
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-blue-200 text-blue-600 text-sm font-semibold hover:bg-blue-50 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>
      </div>

      {/* Right Result & Formula */}
      <div className="lg:col-span-6 space-y-5">
        <div className="bg-gradient-to-r from-[#EFF6FF] to-[#F4F9FF] border border-blue-100 rounded-2xl p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <div className="text-center sm:border-r sm:border-blue-200/70 sm:pr-4">
            <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700">
              <Award className="w-4 h-4 text-blue-600" />
              Your Percentage
            </div>
            <div className="text-4xl font-extrabold text-blue-600 mt-2 tabular-nums">
              {percentage.toFixed(2)}%
            </div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-sm font-semibold text-slate-700">Grade</div>
            <span className={`inline-block px-4 py-2 rounded-xl text-sm font-bold ${gradeInfo.cls}`}>
              {gradeInfo.label}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="md:col-span-7 bg-white border border-slate-200 rounded-2xl p-5">
            <h3 className="text-sm font-bold text-slate-900 mb-3">Grade Reference (Percentage)</h3>
            <div className="space-y-1.5">
              {GRADE_TABLE.map((row) => (
                <div
                  key={row.range}
                  className="flex items-center justify-between text-xs py-1.5 border-b border-slate-100 last:border-0"
                >
                  <span className="font-medium text-slate-700 tabular-nums">{row.range}</span>
                  <span className={`px-2.5 py-0.5 rounded-md font-semibold ${row.tone}`}>{row.grade}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-5 space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
              <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                <Info className="w-4 h-4 text-blue-600" />
                Formula
              </div>
              <div className="rounded-xl bg-[#F0F6FF] border border-blue-100 p-3 text-center font-mono text-xs text-slate-800">
                {mode === 'cgpa' ? `Percentage = CGPA × ${multiplier}` : 'Percentage = (Obtained ÷ Total) × 100'}
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
              <h4 className="text-sm font-bold text-slate-900">About</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Convert individual subject marks, aggregate semester totals, or university CGPA into accurate percentage equivalents.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
