import React, { useEffect, useRef, useState } from 'react';
import {
  Clock,
  HelpCircle,
  Maximize2,
  Minimize2,
  RotateCcw,
  Users,
  User,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useCourse } from '../context/CourseContext';
import type { MistakeRecord } from '../types/course';

export type PlayMode = 'solo' | 'team';

export function MistakeAnalysisPanel({ mistakes }: { mistakes: MistakeRecord[] }) {
  const { lang } = useCourse();

  const heading =
    lang === 'uz'
      ? 'Xatolar tahlili (Metodik sharh)'
      : lang === 'ru'
      ? 'Разбор ошибок (Методический анализ)'
      : 'Mistake Analysis (Methodological Review)';

  const perfectText =
    lang === 'uz'
      ? 'Xatolar qayd etilmadi — barcha savollar aniq yechildi!'
      : lang === 'ru'
      ? 'Ошибок нет — все задания выполнены точно!'
      : 'Zero mistakes recorded — every prompt answered accurately!';

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/50 p-5 space-y-3 text-left">
      <h4 className="text-sm font-bold text-slate-900 dark:text-white">{heading}</h4>
      {mistakes.length === 0 ? (
        <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">{perfectText}</p>
      ) : (
        <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
          {mistakes.map((m, i) => (
            <div
              key={i}
              className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-3.5 text-xs space-y-1.5"
            >
              {m.actor && (
                <p className="font-mono-num font-semibold text-teal-800 dark:text-teal-400">
                  {m.actor}
                </p>
              )}
              <p className="font-semibold text-slate-900 dark:text-white">{m.question}</p>
              <p className="text-amber-700 dark:text-amber-400">
                {lang === 'uz' ? 'Tanlangan:' : lang === 'ru' ? 'Выбрано:' : 'Chosen:'} {m.chosen}
              </p>
              <p className="text-emerald-700 dark:text-emerald-400 font-semibold">
                {lang === 'uz' ? 'To‘g‘ri javob:' : lang === 'ru' ? 'Верный ответ:' : 'Correct:'}{' '}
                {m.correct}
              </p>
              <p className="text-slate-600 dark:text-slate-300">{m.explanation}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function GameShell({
  title,
  scenarioIntro,
  rules,
  mode,
  onModeChange,
  scoreDisplay,
  timerSeconds,
  onRestart,
  hideModeSwitch = false,
  children,
}: {
  title: string;
  scenarioIntro: string;
  rules: string[];
  mode: PlayMode;
  onModeChange: (m: PlayMode) => void;
  scoreDisplay: string;
  timerSeconds?: number;
  onRestart: () => void;
  hideModeSwitch?: boolean;
  children: React.ReactNode;
}) {
  const { lang, muted, toggleMute } = useCourse();
  const containerRef = useRef<HTMLDivElement>(null);
  const [showRules, setShowRules] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && containerRef.current) {
        await containerRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  };

  const labels = {
    uz: { solo: 'Yakka', team: 'Jamoaviy', rules: 'Qoidalar', restart: 'Qayta', fs: 'To‘liq ekran' },
    ru: { solo: 'Соло', team: 'Команда', rules: 'Правила', restart: 'Заново', fs: 'Полный экран' },
    en: { solo: 'Solo', team: 'Team', rules: 'Rules', restart: 'Restart', fs: 'Fullscreen' },
  }[lang];

  return (
    <div
      ref={containerRef}
      className={`rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-4 sm:p-6 space-y-5 ${
        isFullscreen ? 'fixed inset-0 z-50 overflow-y-auto rounded-none' : ''
      }`}
    >
      {/* Top Game Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="space-y-0.5">
          <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            {title}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">{scenarioIntro}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!hideModeSwitch && (
            <div className="inline-flex p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => onModeChange('solo')}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                  mode === 'solo'
                    ? 'bg-white dark:bg-slate-900 text-teal-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span>{labels.solo}</span>
              </button>
              <button
                type="button"
                onClick={() => onModeChange('team')}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                  mode === 'team'
                    ? 'bg-white dark:bg-slate-900 text-teal-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>{labels.team}</span>
              </button>
            </div>
          )}

          {timerSeconds !== undefined && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-mono-num text-xs font-semibold text-slate-700 dark:text-slate-200">
              <Clock className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
              {Math.floor(timerSeconds / 60)}:{String(timerSeconds % 60).padStart(2, '0')}
            </span>
          )}

          <span className="px-3 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 font-mono-num text-xs font-bold text-amber-800 dark:text-amber-300">
            {scoreDisplay}
          </span>

          <button
            type="button"
            onClick={() => setShowRules(true)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            title={labels.rules}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{labels.rules}</span>
          </button>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute' : 'Mute'}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={labels.fs}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{labels.restart}</span>
          </button>
        </div>
      </div>

      {/* Rules Modal */}
      {showRules && (
        <div className="rounded-xl border border-teal-300 dark:border-teal-700 bg-teal-50/90 dark:bg-teal-950/80 p-4 space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-teal-950 dark:text-teal-100">{labels.rules}</p>
            <button
              type="button"
              onClick={() => setShowRules(false)}
              className="p-1 rounded hover:bg-teal-100 dark:hover:bg-teal-900 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <ul className="list-disc pl-5 space-y-1 text-xs text-teal-900 dark:text-teal-200">
            {rules.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </div>
      )}

      {children}
    </div>
  );
}
