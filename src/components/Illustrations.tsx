import React from 'react';

export function StudentSolveLogo({
  dark = false,
  subtitle,
  compact = false,
}: {
  dark?: boolean;
  subtitle?: string;
  compact?: boolean;
}) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      <svg
        width={compact ? 32 : 38}
        height={compact ? 32 : 38}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M20 6L3 14.5L20 23L37 14.5L20 6Z" fill="#2563EB" />
        <path d="M20 6L37 14.5L20 23V6Z" fill="#1D4ED8" />
        <path
          d="M9 18.5V27.5C9 29.8 14 33 20 33C26 33 31 29.8 31 27.5V18.5L20 24L9 18.5Z"
          fill={dark ? '#93C5FD' : '#3B82F6'}
        />
        <path d="M35 15.5V25.5" stroke="#60A5FA" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="35" cy="26.5" r="2.2" fill="#2563EB" />
      </svg>
      <div className="leading-none">
        <div className={`font-extrabold tracking-tight ${compact ? 'text-lg' : 'text-[21px]'}`}>
          <span className={dark ? 'text-white' : 'text-slate-900'}>Student</span>
          <span className="text-blue-600">Solve</span>
        </div>
        {subtitle && (
          <p className={`text-[11px] font-medium mt-0.5 ${dark ? 'text-slate-300' : 'text-slate-500'}`}>
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}

export function HeroIllustration() {
  return (
    <svg viewBox="0 0 360 220" fill="none" className="w-full max-w-[340px] h-auto" aria-hidden="true">
      <ellipse cx="185" cy="198" rx="135" ry="12" fill="#DBEAFE" />
      {/* Stacked books left */}
      <rect x="26" y="132" width="96" height="22" rx="6" fill="#3B82F6" />
      <rect x="34" y="138" width="76" height="10" rx="3" fill="#EFF6FF" />
      <rect x="20" y="156" width="106" height="24" rx="6" fill="#6366F1" />
      <rect x="28" y="162" width="88" height="12" rx="3" fill="#EEF2FF" />
      <rect x="28" y="182" width="94" height="14" rx="5" fill="#1E3A8A" />
      {/* Laptop */}
      <rect x="108" y="68" width="164" height="110" rx="12" fill="#1E293B" />
      <rect x="116" y="76" width="148" height="94" rx="7" fill="#3B82F6" />
      <rect x="116" y="76" width="148" height="94" rx="7" fill="url(#heroLaptopGrad)" />
      {/* Code symbol */}
      <path d="M168 112L152 124L168 136" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M212 112L228 124L212 136" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M196 106L184 142" stroke="#BFDBFE" strokeWidth="5.5" strokeLinecap="round" />
      {/* Laptop base */}
      <path d="M84 178H296L284 194H96L84 178Z" fill="#CBD5E1" />
      <rect x="166" y="182" width="48" height="5" rx="2.5" fill="#94A3B8" />
      {/* Graduation Cap on top right corner */}
      <g transform="translate(178, 12) rotate(12)">
        <path d="M48 8L0 26L48 44L96 26L48 8Z" fill="#1E3A8A" />
        <path d="M20 34V54C20 59 32 64 48 64C64 64 76 59 76 54V34L48 45L20 34Z" fill="#1D4ED8" />
        <path d="M86 30V54" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="86" cy="56" r="4.5" fill="#F59E0B" />
      </g>
      {/* Potted plant right */}
      <path d="M294 156H334L328 194H300L294 156Z" fill="#E2E8F0" />
      <rect x="291" y="150" width="46" height="8" rx="4" fill="#F1F5F9" />
      <path d="M314 150C314 132 302 120 294 124C294 138 304 148 314 150Z" fill="#22C55E" />
      <path d="M314 150C314 126 328 114 338 120C336 136 324 148 314 150Z" fill="#16A34A" />
      <path d="M314 150C312 124 316 106 322 104C326 118 322 138 314 150Z" fill="#4ADE80" />
      <defs>
        <linearGradient id="heroLaptopGrad" x1="116" y1="76" x2="264" y2="170" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563EB" />
          <stop offset="1" stopColor="#60A5FA" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function BannerIllustration({
  variant,
}: {
  variant: 'materials' | 'questions' | 'tools' | 'projects' | 'calculator' | 'planner' | 'code';
}) {
  return (
    <svg viewBox="0 0 280 120" fill="none" className="w-[220px] sm:w-[250px] h-auto shrink-0" aria-hidden="true">
      <ellipse cx="145" cy="108" rx="115" ry="9" fill="#DBEAFE" />
      {/* Left books stack */}
      <rect x="28" y="64" width="76" height="16" rx="4" fill="#2563EB" />
      <rect x="34" y="68" width="60" height="8" rx="2" fill="#EFF6FF" />
      <rect x="22" y="82" width="84" height="18" rx="5" fill="#6366F1" />
      <rect x="28" y="87" width="68" height="8" rx="2" fill="#EEF2FF" />
      {/* Center-right focal graphic */}
      {variant === 'questions' ? (
        <g>
          <rect x="118" y="18" width="86" height="84" rx="10" fill="#1E293B" />
          <rect x="124" y="24" width="74" height="72" rx="6" fill="white" />
          <rect x="144" y="12" width="34" height="12" rx="4" fill="#3B82F6" />
          <rect x="134" y="38" width="12" height="12" rx="3" fill="#DBEAFE" />
          <path d="M137 44L140 47L144 41" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
          <rect x="152" y="42" width="36" height="5" rx="2.5" fill="#CBD5E1" />
          <rect x="134" y="56" width="12" height="12" rx="3" fill="#DCFCE7" />
          <path d="M137 62L140 65L144 59" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" />
          <rect x="152" y="60" width="32" height="5" rx="2.5" fill="#CBD5E1" />
          <rect x="134" y="74" width="12" height="12" rx="3" fill="#DBEAFE" />
          <rect x="152" y="78" width="28" height="5" rx="2.5" fill="#CBD5E1" />
        </g>
      ) : variant === 'calculator' ? (
        <g>
          <rect x="128" y="18" width="76" height="84" rx="10" fill="#1E40AF" />
          <rect x="136" y="26" width="60" height="20" rx="5" fill="#DBEAFE" />
          <rect x="138" y="54" width="14" height="12" rx="3" fill="#93C5FD" />
          <rect x="159" y="54" width="14" height="12" rx="3" fill="#93C5FD" />
          <rect x="180" y="54" width="14" height="12" rx="3" fill="#60A5FA" />
          <rect x="138" y="72" width="14" height="12" rx="3" fill="#93C5FD" />
          <rect x="159" y="72" width="14" height="12" rx="3" fill="#93C5FD" />
          <rect x="180" y="72" width="14" height="24" rx="3" fill="#3B82F6" />
          <rect x="138" y="88" width="35" height="8" rx="3" fill="#BFDBFE" />
        </g>
      ) : variant === 'planner' ? (
        <g>
          <rect x="116" y="20" width="90" height="78" rx="10" fill="white" stroke="#2563EB" strokeWidth="3" />
          <rect x="116" y="20" width="90" height="20" rx="7" fill="#2563EB" />
          <circle cx="136" cy="18" r="4" fill="#1D4ED8" />
          <circle cx="161" cy="18" r="4" fill="#1D4ED8" />
          <circle cx="186" cy="18" r="4" fill="#1D4ED8" />
          <rect x="128" y="50" width="12" height="12" rx="3" fill="#22C55E" />
          <rect x="148" y="53" width="44" height="6" rx="3" fill="#CBD5E1" />
          <rect x="128" y="70" width="12" height="12" rx="3" fill="#3B82F6" />
          <rect x="148" y="73" width="36" height="6" rx="3" fill="#CBD5E1" />
          <circle cx="218" cy="78" r="22" fill="#EFF6FF" stroke="#2563EB" strokeWidth="4" />
          <path d="M218 66V78L227 83" stroke="#1E3A8A" strokeWidth="3" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <rect x="108" y="24" width="114" height="72" rx="9" fill="#1E293B" />
          <rect x="114" y="30" width="102" height="60" rx="5" fill="#2563EB" />
          <path d="M94 96H236L228 106H102L94 96Z" fill="#CBD5E1" />
          {variant === 'materials' && (
            <path d="M165 44L142 54L165 64L188 54L165 44Z" fill="white" />
          )}
          {(variant === 'projects' || variant === 'code') && (
            <>
              <path d="M150 52L138 60L150 68" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M180 52L192 60L180 68" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M169 48L161 72" stroke="#BFDBFE" strokeWidth="3.5" strokeLinecap="round" />
            </>
          )}
          {variant === 'tools' && (
            <>
              <path d="M152 48L178 72" stroke="white" strokeWidth="5" strokeLinecap="round" />
              <path d="M178 48L152 72" stroke="#BFDBFE" strokeWidth="5" strokeLinecap="round" />
            </>
          )}
        </g>
      )}
      {/* Right plant accent */}
      <path d="M236 82C236 68 248 58 256 64C254 76 244 82 236 82Z" fill="#22C55E" />
      <path d="M234 86C228 74 220 70 218 76C222 84 228 88 234 86Z" fill="#16A34A" />
    </svg>
  );
}

export function ProjectCardThumbnail({ category }: { category: string }) {
  const lower = category.toLowerCase();
  if (lower.includes('ai') || lower.includes('machine')) {
    return (
      <div className="h-32 w-full rounded-xl bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#2563EB] flex items-center justify-center relative overflow-hidden">
        <svg viewBox="0 0 120 80" className="w-28 h-20" fill="none" aria-hidden="true">
          <rect x="34" y="18" width="52" height="44" rx="14" fill="#EFF6FF" />
          <circle cx="50" cy="38" r="6" fill="#2563EB" />
          <circle cx="70" cy="38" r="6" fill="#2563EB" />
          <rect x="48" y="50" width="24" height="4" rx="2" fill="#93C5FD" />
          <path d="M60 18V8" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" />
          <circle cx="60" cy="8" r="3.5" fill="#60A5FA" />
        </svg>
      </div>
    );
  }
  if (lower.includes('mobile')) {
    return (
      <div className="h-32 w-full rounded-xl bg-gradient-to-br from-[#0EA5E9] to-[#2563EB] flex items-center justify-center">
        <svg viewBox="0 0 120 80" className="w-24 h-20" fill="none" aria-hidden="true">
          <rect x="40" y="6" width="40" height="68" rx="8" fill="#0F172A" />
          <rect x="44" y="12" width="32" height="54" rx="5" fill="#38BDF8" />
          <circle cx="60" cy="30" r="9" fill="#FDE047" />
          <rect x="49" y="46" width="22" height="5" rx="2.5" fill="white" />
          <rect x="53" y="55" width="14" height="4" rx="2" fill="#BAE6FD" />
        </svg>
      </div>
    );
  }
  if (lower.includes('iot') || lower.includes('embedded')) {
    return (
      <div className="h-32 w-full rounded-xl bg-gradient-to-br from-[#064E3B] to-[#059669] flex items-center justify-center">
        <svg viewBox="0 0 120 80" className="w-28 h-20" fill="none" aria-hidden="true">
          <rect x="24" y="18" width="72" height="44" rx="6" fill="#065F46" stroke="#34D399" strokeWidth="2.5" />
          <rect x="46" y="28" width="28" height="24" rx="3" fill="#0F172A" />
          <path d="M36 28V52M84 28V52M46 40H36M74 40H84" stroke="#6EE7B7" strokeWidth="2.5" />
          <circle cx="31" cy="25" r="3" fill="#FBBF24" />
          <circle cx="89" cy="55" r="3" fill="#F87171" />
        </svg>
      </div>
    );
  }
  if (lower.includes('data')) {
    return (
      <div className="h-32 w-full rounded-xl bg-gradient-to-br from-[#1E1B4B] to-[#3B82F6] flex items-center justify-center">
        <svg viewBox="0 0 120 80" className="w-28 h-20" fill="none" aria-hidden="true">
          <rect x="22" y="12" width="76" height="52" rx="7" fill="#0F172A" />
          <rect x="34" y="42" width="9" height="16" rx="2" fill="#60A5FA" />
          <rect x="48" y="34" width="9" height="24" rx="2" fill="#3B82F6" />
          <rect x="62" y="26" width="9" height="32" rx="2" fill="#38BDF8" />
          <rect x="76" y="20" width="9" height="38" rx="2" fill="#22D3EE" />
          <rect x="44" y="66" width="32" height="4" rx="2" fill="#94A3B8" />
        </svg>
      </div>
    );
  }
  if (lower.includes('engineering')) {
    return (
      <div className="h-32 w-full rounded-xl bg-gradient-to-br from-[#334155] to-[#64748B] flex items-center justify-center">
        <svg viewBox="0 0 120 80" className="w-28 h-20" fill="none" aria-hidden="true">
          <circle cx="48" cy="44" r="18" stroke="#E2E8F0" strokeWidth="7" strokeDasharray="6 4" />
          <circle cx="48" cy="44" r="7" fill="#CBD5E1" />
          <circle cx="78" cy="30" r="13" stroke="#93C5FD" strokeWidth="6" strokeDasharray="5 3" />
          <circle cx="78" cy="30" r="5" fill="#EFF6FF" />
        </svg>
      </div>
    );
  }
  return (
    <div className="h-32 w-full rounded-xl bg-gradient-to-br from-[#1D4ED8] to-[#3B82F6] flex items-center justify-center">
      <svg viewBox="0 0 120 80" className="w-28 h-20" fill="none" aria-hidden="true">
        <rect x="24" y="14" width="72" height="48" rx="6" fill="#0F172A" />
        <rect x="29" y="19" width="62" height="38" rx="3" fill="#EFF6FF" />
        <rect x="29" y="19" width="62" height="9" rx="2" fill="#2563EB" />
        <rect x="34" y="33" width="22" height="18" rx="2" fill="#DBEAFE" />
        <rect x="60" y="33" width="26" height="7" rx="2" fill="#CBD5E1" />
        <rect x="60" y="44" width="20" height="7" rx="2" fill="#93C5FD" />
        <path d="M16 62H104L98 68H22L16 62Z" fill="#CBD5E1" />
      </svg>
    </div>
  );
}
