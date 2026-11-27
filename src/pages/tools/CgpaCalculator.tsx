import React, { useMemo, useState } from 'react';
import { Award, Calculator, Info, RotateCcw, Save, Star } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const DEFAULT_SGPAS = ['8.50', '8.20', '8.75', '9.00', '8.60', '8.80', '9.10', '8.90'];

const GRADING_REF = [
  { range: '9.00 – 10.00', grade: 'O (Outstanding)', tone: 'text-emerald-700 bg-emerald-50' },
  { range: '8.00 – 8.99', grade: 'A+ (Excellent)', tone: 'text-blue-700 bg-blue-50' },
  { range: '7.00 – 7.99', grade: 'A (Very Good)', tone: 'text-sky-700 bg-sky-50' },
  { range: '6.00 – 6.99', grade: 'B+ (Good)', tone: 'text-amber-700 bg-amber-50' },
  { range: '5.00 – 5.99', grade: 'B (Average)', tone: 'text-orange-700 bg-orange-50' },
  { range: '4.00 – 4.99', grade: 'C (Pass)', tone: 'text-rose-700 bg-rose-50' },
  { range: '< 4.00', grade: 'F (Fail)', tone: 'text-red-700 bg-red-50' },
];

export function CgpaCalculator() {
  const { firebaseUser, updateOwnProfile, incrementToolUses, pushToast } = useApp();
  const [numSemesters, setNumSemesters] = useState(8);
  const [sgpas, setSgpas] = useState<string[]>(DEFAULT_SGPAS);
  const [calculated, setCalculated] = useState<number>(8.73);
  const [error, setError] = useState('');

  const handleValueChange = (idx: number, val: string) => {
    setError('');
    setSgpas((prev) => {
      const next = [...prev];
      next[idx] = val;
      return next;
    });
  };

  const handleCalculate = () => {
    const active = sgpas.slice(0, numSemesters);
    const parsed: number[] = [];
    for (let i = 0; i < active.length; i++) {
      const n = parseFloat(active[i]);
      if (Number.isNaN(n) || n < 0 || n > 10) {
        setError(`Please enter a valid SGPA between 0.00 and 10.00 for Semester ${i + 1}.`);
        return;
      }
      parsed.push(n);
    }
    const avg = parsed.reduce((acc, v) => acc + v, 0) / parsed.length;
    setCalculated(Number(avg.toFixed(2)));
    setError('');
    void incrementToolUses('cgpa');
  };

  const handleReset = () => {
    setNumSemesters(8);
    setSgpas(Array(8).fill(''));
    setCalculated(0);
    setError('');
  };

  const performance = useMemo(() => {
    if (calculated >= 9.0) return { label: 'Outstanding', cls: 'bg-emerald-100 text-emerald-800' };
    if (calculated >= 8.0) return { label: 'Excellent', cls: 'bg-emerald-100 text-emerald-800' };
    if (calculated >= 7.0) return { label: 'Very Good', cls: 'bg-blue-100 text-blue-800' };
    if (calculated >= 6.0) return { label: 'Good', cls: 'bg-amber-100 text-amber-800' };
    if (calculated >= 5.0) return { label: 'Average', cls: 'bg-orange-100 text-orange-800' };
    if (calculated >= 4.0) return { label: 'Pass', cls: 'bg-rose-100 text-rose-800' };
    return { label: calculated > 0 ? 'Needs Improvement' : 'Enter SGPAs', cls: 'bg-slate-100 text-slate-600' };
  }, [calculated]);

  const handleSaveToProfile = async () => {
    if (!firebaseUser) {
      pushToast('Sign in to save your CGPA to your student profile.', 'info');
      return;
    }
    await updateOwnProfile({ savedCgpa: calculated });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Calculator Card */}
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
          <Calculator className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-bold text-slate-900">Calculate Your CGPA</h2>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <label htmlFor="cgpa-sem-count" className="text-sm font-semibold text-slate-700">
            Number of Semesters
          </label>
          <select
            id="cgpa-sem-count"
            value={numSemesters}
            onChange={(e) => setNumSemesters(Number(e.target.value))}
            className="sm:w-56 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-800 focus:border-blue-500 focus:outline-none"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? 'Semester' : 'Semesters'}
              </option>
            ))}
          </select>
        </div>

        <div className="border border-slate-200 rounded-xl overflow-hidden">
          <div className="grid grid-cols-2 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-600 border-b border-slate-200">
            <span>Semester</span>
            <span>SGPA (0.00 – 10.00)</span>
          </div>
          <div className="divide-y divide-slate-100">
            {Array.from({ length: numSemesters }).map((_, idx) => (
              <div key={idx} className="grid grid-cols-2 items-center px-4 py-2.5 gap-3">
                <label htmlFor={`sem-sgpa-${idx}`} className="text-sm font-semibold text-slate-800">
                  Semester {idx + 1}
                </label>
                <input
                  id={`sem-sgpa-${idx}`}
                  type="number"
                  step="0.01"
                  min="0"
                  max="10"
                  value={sgpas[idx] ?? ''}
                  onChange={(e) => handleValueChange(idx, e.target.value)}
                  placeholder={`e.g. ${DEFAULT_SGPAS[idx]}`}
                  className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-900 tabular-nums focus:border-blue-500 focus:outline-none"
                />
              </div>
            ))}
          </div>
        </div>

        {error && <p className="text-xs font-medium text-red-600">{error}</p>}

        <div className="grid grid-cols-2 gap-3 pt-1">
          <button
            type="button"
            onClick={handleCalculate}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
          >
            <Calculator className="w-4 h-4" />
            Calculate CGPA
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

      {/* Right Result + Reference Cards */}
      <div className="lg:col-span-6 space-y-5">
        <div className="bg-gradient-to-r from-[#EFF6FF] to-[#F4F9FF] border border-blue-100 rounded-2xl p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <div className="text-center sm:border-r sm:border-blue-200/70 sm:pr-4">
            <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700">
              <Award className="w-4 h-4 text-blue-600" />
              Your CGPA
            </div>
            <div className="text-4xl font-extrabold text-blue-600 mt-2 tabular-nums">
              {calculated.toFixed(2)}
            </div>
            <p className="text-xs text-slate-500 mt-1 tabular-nums">
              Approx. {(calculated * 9.5).toFixed(1)}% equivalent
            </p>
          </div>
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700">
              <Star className="w-4 h-4 text-blue-600" />
              Performance
            </div>
            <div>
              <span className={`inline-block px-5 py-2 rounded-xl text-base font-bold ${performance.cls}`}>
                {performance.label}
              </span>
            </div>
            {calculated > 0 && (
              <button
                type="button"
                onClick={() => void handleSaveToProfile()}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                Save to Student Profile
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Grading Reference */}
          <div className="md:col-span-7 bg-white border border-slate-200 rounded-2xl p-5">
            <h3 className="text-sm font-bold text-slate-900 mb-3">CGPA Grading Reference</h3>
            <div className="space-y-1.5">
              {GRADING_REF.map((row) => (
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

          {/* Info & Formula */}
          <div className="md:col-span-5 space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
              <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                <Info className="w-4 h-4 text-blue-600" />
                What is CGPA?
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                CGPA (Cumulative Grade Point Average) is the overall grade performance across all completed semesters in your B.Tech program.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
              <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                <Calculator className="w-4 h-4 text-blue-600" />
                Formula
              </div>
              <div className="rounded-xl bg-[#F0F6FF] border border-blue-100 p-3 text-center font-mono text-xs text-slate-800">
                CGPA = Σ SGPA ÷ Number of Semesters
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
