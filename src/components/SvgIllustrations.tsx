import React, { useState } from 'react';
import type { Language, PsychProfileResult, SphereType } from '../types/course';

export function DevelopmentalTriadDiagram({
  lang,
  activeSphere,
  onSelectSphere,
}: {
  lang: Language;
  activeSphere?: SphereType | null;
  onSelectSphere?: (s: SphereType) => void;
}) {
  const [hovered, setHovered] = useState<SphereType | null>(null);
  const current = activeSphere ?? hovered;

  const labels: Record<Language, {
    cog: string;
    cogSub: string;
    per: string;
    perSub: string;
    emo: string;
    emoSub: string;
    center: string;
    centerSub: string;
  }> = {
    uz: {
      cog: 'Bilish sohasi',
      cogSub: 'Idrok · Nutq · Tafakkur',
      per: 'Shaxsiy soha',
      perSub: '«Men o‘zim!» · Avtonomiya',
      emo: 'Emotsional soha',
      emoSub: 'Bog‘lanish · Empatiya',
      center: '1–3 yosh',
      centerSub: 'Predmetli faoliyat',
    },
    ru: {
      cog: 'Познавательная',
      cogSub: 'Восприятие · Речь · Действие',
      per: 'Личностная',
      perSub: '«Я сам!» · Автономия',
      emo: 'Эмоциональная',
      emoSub: 'Привязанность · Эмпатия',
      center: '1–3 года',
      centerSub: 'Предметная деятельность',
    },
    en: {
      cog: 'Cognitive',
      cogSub: 'Perception · Speech · Action',
      per: 'Personal',
      perSub: '"I Myself!" · Autonomy',
      emo: 'Emotional',
      emoSub: 'Attachment · Empathy',
      center: 'Ages 1–3',
      centerSub: 'Object Activity',
    },
  };

  const l = labels[lang];

  return (
    <svg
      viewBox="0 0 480 380"
      className="w-full h-auto select-none"
      role="img"
      aria-label={l.center}
    >
      <defs>
        <pattern id="academic-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path
            d="M 24 0 L 0 0 0 24"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.06"
            strokeWidth="1"
          />
        </pattern>
      </defs>

      <rect width="480" height="380" rx="16" fill="url(#academic-grid)" className="text-slate-600 dark:text-slate-300" />

      {/* Outer orbital ring */}
      <circle
        cx="240"
        cy="195"
        r="142"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.12"
        strokeDasharray="4 6"
        strokeWidth="1.5"
        className="text-teal-700 dark:text-teal-400"
      />

      {/* Cognitive Sphere (Top) */}
      <g
        className="cursor-pointer transition-opacity duration-200"
        opacity={current && current !== 'cognitive' ? 0.55 : 1}
        onMouseEnter={() => setHovered('cognitive')}
        onMouseLeave={() => setHovered(null)}
        onClick={() => onSelectSphere?.('cognitive')}
      >
        <circle
          cx="240"
          cy="122"
          r="84"
          className="fill-teal-700/12 stroke-teal-700 dark:fill-teal-400/15 dark:stroke-teal-400"
          strokeWidth={current === 'cognitive' ? '2.5' : '1.5'}
        />
        <text
          x="240"
          y="96"
          textAnchor="middle"
          className="fill-teal-900 dark:fill-teal-200 text-[15px] font-semibold"
          style={{ fontFamily: 'Fraunces, Georgia, serif' }}
        >
          {l.cog}
        </text>
        <text
          x="240"
          y="116"
          textAnchor="middle"
          className="fill-slate-600 dark:fill-slate-300 text-[11px]"
        >
          {l.cogSub}
        </text>
      </g>

      {/* Personal Sphere (Bottom Left) */}
      <g
        className="cursor-pointer transition-opacity duration-200"
        opacity={current && current !== 'personal' ? 0.55 : 1}
        onMouseEnter={() => setHovered('personal')}
        onMouseLeave={() => setHovered(null)}
        onClick={() => onSelectSphere?.('personal')}
      >
        <circle
          cx="175"
          cy="238"
          r="84"
          className="fill-emerald-700/12 stroke-emerald-700 dark:fill-emerald-400/15 dark:stroke-emerald-400"
          strokeWidth={current === 'personal' ? '2.5' : '1.5'}
        />
        <text
          x="154"
          y="250"
          textAnchor="middle"
          className="fill-emerald-900 dark:fill-emerald-200 text-[15px] font-semibold"
          style={{ fontFamily: 'Fraunces, Georgia, serif' }}
        >
          {l.per}
        </text>
        <text
          x="154"
          y="270"
          textAnchor="middle"
          className="fill-slate-600 dark:fill-slate-300 text-[11px]"
        >
          {l.perSub}
        </text>
      </g>

      {/* Emotional Sphere (Bottom Right) */}
      <g
        className="cursor-pointer transition-opacity duration-200"
        opacity={current && current !== 'emotional' ? 0.55 : 1}
        onMouseEnter={() => setHovered('emotional')}
        onMouseLeave={() => setHovered(null)}
        onClick={() => onSelectSphere?.('emotional')}
      >
        <circle
          cx="305"
          cy="238"
          r="84"
          className="fill-amber-600/12 stroke-amber-600 dark:fill-amber-400/15 dark:stroke-amber-400"
          strokeWidth={current === 'emotional' ? '2.5' : '1.5'}
        />
        <text
          x="326"
          y="250"
          textAnchor="middle"
          className="fill-amber-900 dark:fill-amber-200 text-[15px] font-semibold"
          style={{ fontFamily: 'Fraunces, Georgia, serif' }}
        >
          {l.emo}
        </text>
        <text
          x="326"
          y="270"
          textAnchor="middle"
          className="fill-slate-600 dark:fill-slate-300 text-[11px]"
        >
          {l.emoSub}
        </text>
      </g>

      {/* Central Axis Core */}
      <circle
        cx="240"
        cy="196"
        r="46"
        className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
        strokeWidth="1.5"
      />
      <text
        x="240"
        y="192"
        textAnchor="middle"
        className="fill-slate-900 dark:fill-white text-[14px] font-bold"
        style={{ fontFamily: 'IBM Plex Mono, monospace' }}
      >
        {l.center}
      </text>
      <text
        x="240"
        y="210"
        textAnchor="middle"
        className="fill-teal-800 dark:fill-teal-300 text-[10px] font-medium"
      >
        {l.centerSub}
      </text>
    </svg>
  );
}

export function StationEmblemSvg({ number }: { number: string }) {
  if (number === '01') {
    return (
      <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" aria-hidden="true">
        <circle cx="32" cy="22" r="13" className="fill-teal-600/15 stroke-teal-700 dark:stroke-teal-400" strokeWidth="1.75" />
        <circle cx="22" cy="39" r="13" className="fill-emerald-600/15 stroke-emerald-700 dark:stroke-emerald-400" strokeWidth="1.75" />
        <circle cx="42" cy="39" r="13" className="fill-amber-600/15 stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.75" />
      </svg>
    );
  }
  if (number === '02') {
    return (
      <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" aria-hidden="true">
        <rect x="14" y="40" width="36" height="10" rx="3" className="fill-teal-600/20 stroke-teal-700 dark:stroke-teal-400" strokeWidth="1.75" />
        <rect x="20" y="27" width="24" height="10" rx="3" className="fill-emerald-600/20 stroke-emerald-700 dark:stroke-emerald-400" strokeWidth="1.75" />
        <rect x="26" y="14" width="12" height="10" rx="3" className="fill-amber-600/20 stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.75" />
      </svg>
    );
  }
  if (number === '03') {
    return (
      <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" aria-hidden="true">
        <path
          d="M14 20 C14 14 20 12 32 12 C44 12 50 14 50 24 C50 33 44 36 32 36 L22 46 L22 36 C16 35 14 30 14 20 Z"
          className="fill-emerald-600/15 stroke-emerald-700 dark:stroke-emerald-400"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <circle cx="25" cy="24" r="2.2" className="fill-teal-700 dark:fill-teal-300" />
        <circle cx="32" cy="24" r="2.2" className="fill-teal-700 dark:fill-teal-300" />
        <circle cx="39" cy="24" r="2.2" className="fill-amber-600 dark:fill-amber-400" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" aria-hidden="true">
      <polygon
        points="32,10 52,22 52,42 32,54 12,42 12,22"
        className="fill-amber-600/15 stroke-amber-600 dark:stroke-amber-400"
        strokeWidth="1.75"
      />
      <path d="M23 33 L29 39 L42 25" fill="none" className="stroke-teal-800 dark:stroke-teal-300" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PsychRadarChart({
  profile,
  labels,
}: {
  profile: PsychProfileResult;
  labels: {
    scaffolding: string;
    attunement: string;
    autonomy: string;
    crisis: string;
  };
}) {
  const cx = 180;
  const cy = 140;
  const maxR = 92;

  const normalize = (val: number) => Math.max(0.2, Math.min(1, val / 100));
  const top = normalize(profile.scaffolding) * maxR;
  const right = normalize(profile.attunement) * maxR;
  const bottom = normalize(profile.autonomy) * maxR;
  const left = normalize(profile.crisis) * maxR;

  const points = [
    `${cx},${cy - top}`,
    `${cx + right},${cy}`,
    `${cx},${cy + bottom}`,
    `${cx - left},${cy}`,
  ].join(' ');

  return (
    <svg viewBox="0 0 360 280" className="w-full max-w-md mx-auto h-auto" role="img" aria-label="Psychological Profile Radar">
      {[0.25, 0.5, 0.75, 1].map((step) => {
        const r = maxR * step;
        const p = `${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}`;
        return (
          <polygon
            key={step}
            points={p}
            fill="none"
            className="stroke-slate-200 dark:stroke-slate-700"
            strokeWidth="1"
          />
        );
      })}
      <line x1={cx} y1={cy - maxR} x2={cx} y2={cy + maxR} className="stroke-slate-200 dark:stroke-slate-700" strokeWidth="1" />
      <line x1={cx - maxR} y1={cy} x2={cx + maxR} y2={cy} className="stroke-slate-200 dark:stroke-slate-700" strokeWidth="1" />

      <polygon
        points={points}
        className="fill-teal-600/25 stroke-teal-700 dark:fill-teal-400/25 dark:stroke-teal-400"
        strokeWidth="2.5"
      />

      <circle cx={cx} cy={cy - top} r="4.5" className="fill-teal-700 dark:fill-teal-300" />
      <circle cx={cx + right} cy={cy} r="4.5" className="fill-amber-600 dark:fill-amber-400" />
      <circle cx={cx} cy={cy + bottom} r="4.5" className="fill-emerald-700 dark:fill-emerald-400" />
      <circle cx={cx - left} cy={cy} r="4.5" className="fill-teal-700 dark:fill-teal-300" />

      <text x={cx} y="24" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[11px] font-semibold">
        {labels.scaffolding} ({profile.scaffolding}%)
      </text>
      <text x={cx + maxR + 12} y={cy + 4} textAnchor="start" className="fill-slate-700 dark:fill-slate-200 text-[11px] font-semibold">
        {profile.attunement}%
      </text>
      <text x={cx + maxR + 12} y={cy + 18} textAnchor="start" className="fill-slate-500 dark:fill-slate-400 text-[10px]">
        {labels.attunement}
      </text>
      <text x={cx} y="264" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[11px] font-semibold">
        {labels.autonomy} ({profile.autonomy}%)
      </text>
      <text x={cx - maxR - 12} y={cy + 4} textAnchor="end" className="fill-slate-700 dark:fill-slate-200 text-[11px] font-semibold">
        {profile.crisis}%
      </text>
      <text x={cx - maxR - 12} y={cy + 18} textAnchor="end" className="fill-slate-500 dark:fill-slate-400 text-[10px]">
        {labels.crisis}
      </text>
    </svg>
  );
}
