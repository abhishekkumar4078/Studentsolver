import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  Calculator,
  CalendarDays,
  CheckCircle2,
  Info,
  RotateCcw,
  Target,
  XCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function AttendanceCalculator() {
  const { incrementToolUses } = useApp();
  const [conducted, setConducted] = useState('60');
  const [attended, setAttended] = useState('48');
  const [minRequired, setMinRequired] = useState(75);

  const stats = useMemo(() => {
    const total = Math.max(0, parseInt(conducted, 10) || 0);
    const att = Math.max(0, Math.min(total, parseInt(attended, 10) || 0));
    const missed = Math.max(0, total - att);
    const pct = total > 0 ? (att / total) * 100 : 0;
    const eligible = total > 0 && pct >= minRequired;
    const reqRatio = minRequired / 100;

    let canMiss = 0;
    let needToAttend = 0;

    if (total > 0) {
      if (eligible) {
        // att / (total + x) >= reqRatio => x <= (att / reqRatio) - total
        canMiss = Math.max(0, Math.floor(att / reqRatio - total));
      } else {
        // (att + x) / (total + x) >= reqRatio => x >= (reqRatio * total - att) / (1 - reqRatio)
        needToAttend =
          reqRatio < 1 ? Math.max(1, Math.ceil((reqRatio * total - att) / (1 - reqRatio))) : 0;
      }
    }

    return { total, att, missed, pct, eligible, canMiss, needToAttend };
  }, [attended, conducted, minRequired]);

  const handleReset = () => {
    setConducted('60');
    setAttended('48');
    setMinRequired(75);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Inputs Card */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
            <Calculator className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-bold text-slate-900">Calculate Attendance</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <label htmlFor="att-total" className="text-sm font-semibold text-slate-700">
                Total Classes Conducted
              </label>
              <input
                id="att-total"
                type="number"
                min="0"
                value={conducted}
                onChange={(e) => setConducted(e.target.value)}
                className="w-36 rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold tabular-nums focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between gap-3">
              <label htmlFor="att-present" className="text-sm font-semibold text-slate-700">
                Classes Attended
              </label>
              <input
                id="att-present"
                type="number"
                min="0"
                value={attended}
                onChange={(e) => setAttended(e.target.value)}
                className="w-36 rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold tabular-nums focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between gap-3">
              <label htmlFor="att-req" className="text-sm font-semibold text-slate-700">
                Minimum Required (%)
              </label>
              <select
                id="att-req"
                value={minRequired}
                onChange={(e) => setMinRequired(Number(e.target.value))}
                className="w-36 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold focus:border-blue-500 focus:outline-none"
              >
                {[65, 70, 75, 80, 85, 90].map((v) => (
                  <option key={v} value={v}>
                    {v}%
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={() => void incrementToolUses('attendance')}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
            >
              <Calculator className="w-4 h-4" />
              Calculate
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

        {/* Right Attendance Result Panel matching PDF Page 10 */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="bg-gradient-to-r from-[#EFF6FF] to-[#F4F9FF] border border-blue-100 rounded-2xl p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div className="text-center sm:border-r sm:border-blue-200/70 sm:pr-4">
              <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700">
                <Award className="w-4 h-4 text-blue-600" />
                Your Attendance
              </div>
              <div className="text-4xl font-extrabold text-blue-600 mt-2 tabular-nums">
                {stats.pct.toFixed(2)}%
              </div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-sm font-semibold text-slate-700">Status</div>
              <div
                className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-sm font-bold ${
                  stats.eligible ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-700'
                }`}
              >
                {stats.eligible ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Eligible
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-4 h-4" />
                    Shortage
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Recommendation Banner */}
          <div
            className={`rounded-xl p-4 flex items-center gap-3 border ${
              stats.eligible
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}
          >
            <Target className={`w-6 h-6 shrink-0 ${stats.eligible ? 'text-emerald-600' : 'text-amber-600'}`} />
            <div>
              {stats.eligible ? (
                <>
                  <p className="text-sm font-bold">
                    You can miss {stats.canMiss} more {stats.canMiss === 1 ? 'class' : 'classes'}
                  </p>
                  <p className="text-xs opacity-80">
                    and still maintain {minRequired}% minimum attendance.
                  </p>
                </>
              ) : (
                <>
                  <p className="text-sm font-bold">
                    Attend the next {stats.needToAttend} consecutive {stats.needToAttend === 1 ? 'class' : 'classes'}
                  </p>
                  <p className="text-xs opacity-80">
                    to bring your attendance back up to {minRequired}%.
                  </p>
                </>
              )}
            </div>
          </div>

          {/* 3 Summary Stat Tiles */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-[#F0F6FF] border border-blue-100 p-4 flex items-center gap-3">
              <CalendarDays className="w-6 h-6 text-blue-600 shrink-0" />
              <div>
                <p className="text-xs text-slate-500 font-medium">Total Classes</p>
                <p className="text-xl font-extrabold text-slate-900 tabular-nums">{stats.total}</p>
              </div>
            </div>
            <div className="rounded-xl bg-[#ECFDF5] border border-emerald-100 p-4 flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
              <div>
                <p className="text-xs text-slate-500 font-medium">Attended</p>
                <p className="text-xl font-extrabold text-slate-900 tabular-nums">{stats.att}</p>
              </div>
            </div>
            <div className="rounded-xl bg-[#F5F3FF] border border-violet-100 p-4 flex items-center gap-3">
              <XCircle className="w-6 h-6 text-violet-600 shrink-0" />
              <div>
                <p className="text-xs text-slate-500 font-medium">Missed</p>
                <p className="text-xl font-extrabold text-slate-900 tabular-nums">{stats.missed}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Formula & About Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
          <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
            <Info className="w-4 h-4 text-blue-600" />
            Formula
          </div>
          <p className="text-sm font-mono text-slate-700 bg-slate-50 rounded-xl px-4 py-2.5 border border-slate-100">
            Attendance (%) = (Classes Attended ÷ Total Classes) × 100
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
          <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
            <Info className="w-4 h-4 text-blue-600" />
            About
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            This calculator computes your current attendance percentage, verifies exam eligibility against your university threshold, and shows exactly how many classes you can safely skip or need to attend.
          </p>
        </div>
      </div>
    </div>
  );
}
