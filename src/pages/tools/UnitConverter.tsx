import React, { useMemo, useState } from 'react';
import { ArrowLeftRight, RotateCcw } from 'lucide-react';
import { useApp } from '../../context/AppContext';

type CategoryKey = 'length' | 'weight' | 'temperature' | 'time' | 'data' | 'speed';

interface UnitDef {
  label: string;
  factor: number; // relative to base unit
}

const CATEGORIES: Record<CategoryKey, { title: string; units: Record<string, UnitDef> }> = {
  length: {
    title: 'Length',
    units: {
      m: { label: 'Meters (m)', factor: 1 },
      km: { label: 'Kilometers (km)', factor: 1000 },
      cm: { label: 'Centimeters (cm)', factor: 0.01 },
      mm: { label: 'Millimeters (mm)', factor: 0.001 },
      in: { label: 'Inches (in)', factor: 0.0254 },
      ft: { label: 'Feet (ft)', factor: 0.3048 },
      mi: { label: 'Miles (mi)', factor: 1609.344 },
    },
  },
  weight: {
    title: 'Weight / Mass',
    units: {
      kg: { label: 'Kilograms (kg)', factor: 1 },
      g: { label: 'Grams (g)', factor: 0.001 },
      mg: { label: 'Milligrams (mg)', factor: 0.000001 },
      lb: { label: 'Pounds (lb)', factor: 0.45359237 },
      oz: { label: 'Ounces (oz)', factor: 0.0283495 },
      t: { label: 'Metric Tons (t)', factor: 1000 },
    },
  },
  temperature: {
    title: 'Temperature',
    units: {
      c: { label: 'Celsius (°C)', factor: 1 },
      f: { label: 'Fahrenheit (°F)', factor: 1 },
      k: { label: 'Kelvin (K)', factor: 1 },
    },
  },
  time: {
    title: 'Time',
    units: {
      s: { label: 'Seconds (s)', factor: 1 },
      ms: { label: 'Milliseconds (ms)', factor: 0.001 },
      min: { label: 'Minutes (min)', factor: 60 },
      hr: { label: 'Hours (hr)', factor: 3600 },
      day: { label: 'Days', factor: 86400 },
    },
  },
  data: {
    title: 'Data Storage',
    units: {
      b: { label: 'Bytes (B)', factor: 1 },
      kb: { label: 'Kilobytes (KB)', factor: 1024 },
      mb: { label: 'Megabytes (MB)', factor: 1024 * 1024 },
      gb: { label: 'Gigabytes (GB)', factor: 1024 ** 3 },
      tb: { label: 'Terabytes (TB)', factor: 1024 ** 4 },
    },
  },
  speed: {
    title: 'Speed',
    units: {
      mps: { label: 'Meters / second (m/s)', factor: 1 },
      kmph: { label: 'Kilometers / hour (km/h)', factor: 1 / 3.6 },
      mph: { label: 'Miles / hour (mph)', factor: 0.44704 },
      knot: { label: 'Knots (kn)', factor: 0.514444 },
    },
  },
};

function convertTemp(value: number, from: string, to: string): number {
  let c = value;
  if (from === 'f') c = ((value - 32) * 5) / 9;
  else if (from === 'k') c = value - 273.15;

  if (to === 'f') return (c * 9) / 5 + 32;
  if (to === 'k') return c + 273.15;
  return c;
}

export function UnitConverter() {
  const { incrementToolUses } = useApp();
  const [category, setCategory] = useState<CategoryKey>('length');
  const [fromUnit, setFromUnit] = useState('km');
  const [toUnit, setToUnit] = useState('m');
  const [value, setValue] = useState('1');

  const unitList = CATEGORIES[category].units;

  const handleCategoryChange = (next: CategoryKey) => {
    setCategory(next);
    const keys = Object.keys(CATEGORIES[next].units);
    setFromUnit(keys[0]);
    setToUnit(keys[1] || keys[0]);
    setValue('1');
  };

  const result = useMemo(() => {
    const num = parseFloat(value);
    if (Number.isNaN(num)) return '';
    if (category === 'temperature') {
      return Number(convertTemp(num, fromUnit, toUnit).toFixed(4)).toString();
    }
    const f1 = unitList[fromUnit]?.factor ?? 1;
    const f2 = unitList[toUnit]?.factor ?? 1;
    const out = (num * f1) / f2;
    return Number(out.toPrecision(8)).toString();
  }, [category, fromUnit, toUnit, unitList, value]);

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
    void incrementToolUses('unit-converter');
  };

  return (
    <div className="max-w-4xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
      <div className="flex flex-wrap gap-2">
        {(Object.keys(CATEGORIES) as CategoryKey[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => handleCategoryChange(key)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              category === key
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {CATEGORIES[key].title}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-end">
        <div className="md:col-span-5 space-y-2">
          <label className="block text-xs font-semibold text-slate-600">From</label>
          <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
          >
            {Object.entries(unitList).map(([k, u]) => (
              <option key={k} value={k}>
                {u.label}
              </option>
            ))}
          </select>
          <input
            type="number"
            step="any"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-3 text-lg font-bold text-slate-900 tabular-nums focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div className="md:col-span-1 flex justify-center pb-2">
          <button
            type="button"
            onClick={handleSwap}
            title="Swap Units"
            aria-label="Swap Units"
            className="w-11 h-11 rounded-xl border border-blue-200 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowLeftRight className="w-5 h-5" />
          </button>
        </div>

        <div className="md:col-span-5 space-y-2">
          <label className="block text-xs font-semibold text-slate-600">To</label>
          <select
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
          >
            {Object.entries(unitList).map(([k, u]) => (
              <option key={k} value={k}>
                {u.label}
              </option>
            ))}
          </select>
          <div className="w-full rounded-xl border border-blue-200 bg-[#EFF6FF] px-3.5 py-3 text-lg font-extrabold text-blue-700 tabular-nums min-h-[54px] flex items-center">
            {result || '0'}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
        <p className="text-sm text-slate-700 font-mono">
          {value || 0} {unitList[fromUnit]?.label} ={' '}
          <span className="font-bold text-blue-700">
            {result || 0} {unitList[toUnit]?.label}
          </span>
        </p>
        <button
          type="button"
          onClick={() => setValue('1')}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>
    </div>
  );
}
