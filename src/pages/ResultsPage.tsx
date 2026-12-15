import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Download, Printer, Star, Trash2 } from 'lucide-react';
import { useCourse } from '../context/CourseContext';
import { TOPIC_STATIONS } from '../data/curriculum';
import { PsychRadarChart } from '../components/SvgIllustrations';
import { AnimatedCounter } from '../components/Card3D';

export function ResultsPage() {
  const { lang, t, progress, resetProgress } = useCourse();
  const [confirmReset, setConfirmReset] = useState(false);

  const totalStars = TOPIC_STATIONS.reduce(
    (sum, st) => sum + (progress.quizScores[st.id]?.stars ?? 0),
    0
  );
  const completedStations = TOPIC_STATIONS.filter(
    (st) => (progress.quizScores[st.id]?.stars ?? 0) >= 2
  ).length;

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ilk-bolalik-natijalar-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold text-teal-800 dark:text-teal-400">{t.results.kicker}</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            {t.results.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {t.results.lead}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 no-print">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{t.results.printBtn}</span>
          </button>
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t.results.exportBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs font-semibold hover:bg-amber-50 dark:hover:bg-amber-950/30 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{t.results.resetBtn}</span>
          </button>
        </div>
      </div>

      {confirmReset && (
        <div className="rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 p-4 flex flex-wrap items-center justify-between gap-4 text-sm">
          <span className="font-semibold text-amber-950 dark:text-amber-100">
            {t.results.resetConfirm}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                resetProgress();
                setConfirmReset(false);
              }}
              className="px-4 py-1.5 rounded-lg bg-amber-700 text-white text-xs font-semibold cursor-pointer"
            >
              {t.results.confirmYes}
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-4 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer"
            >
              {t.results.confirmNo}
            </button>
          </div>
        </div>
      )}

      {/* 4 Summary Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">{t.results.totalXp}</p>
          <p className="font-display text-3xl font-bold text-teal-800 dark:text-teal-400 font-mono-num mt-1">
            <AnimatedCounter value={progress.xp} />
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">{t.results.totalStars}</p>
          <p className="font-display text-3xl font-bold text-amber-600 dark:text-amber-400 font-mono-num mt-1">
            {totalStars}/{TOPIC_STATIONS.length * 3}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">{t.results.stationsDone}</p>
          <p className="font-display text-3xl font-bold text-emerald-700 dark:text-emerald-400 font-mono-num mt-1">
            {completedStations}/{TOPIC_STATIONS.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">{t.results.reviewsWritten}</p>
          <p className="font-display text-3xl font-bold text-slate-900 dark:text-white font-mono-num mt-1">
            {progress.reviews.length + Object.keys(progress.caseResponses).length}
          </p>
        </div>
      </div>

      {/* Psych Radar & Quiz History */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            {t.results.psychSectionTitle}
          </h2>
          {progress.psychProfile ? (
            <PsychRadarChart
              profile={progress.psychProfile}
              labels={t.topic.test.psychAxes}
            />
          ) : (
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {t.results.psychEmpty}
            </p>
          )}
        </section>

        <section className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            {t.results.quizHistoryTitle}
          </h2>
          {Object.keys(progress.quizScores).length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">{t.results.quizEmpty}</p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {TOPIC_STATIONS.map((st) => {
                const rec = progress.quizScores[st.id];
                if (!rec) return null;
                return (
                  <div key={st.id} className="py-3.5 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {st.number}. {st.title[lang]}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-mono-num">
                        {rec.score}/{rec.total}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      {[1, 2, 3].map((idx) => (
                        <Star
                          key={idx}
                          className={`w-4 h-4 ${
                            idx <= rec.stars
                              ? 'fill-amber-500 text-amber-500'
                              : 'text-slate-300 dark:text-slate-700'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* Saved Reviews & Case Responses */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 space-y-5">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          {t.results.reviewsSectionTitle}
        </h2>

        {progress.reviews.length === 0 && Object.keys(progress.caseResponses).length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">{t.results.reviewsEmpty}</p>
        ) : (
          <div className="space-y-4">
            {progress.reviews.map((rev) => (
              <div
                key={rev.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-2"
              >
                <p className="text-sm font-bold text-teal-800 dark:text-teal-400">{rev.sourceTitle}</p>
                <p className="text-xs text-slate-600 dark:text-slate-300">{rev.relevance}</p>
                <p className="text-xs text-slate-800 dark:text-slate-200 font-medium">{rev.conclusion}</p>
              </div>
            ))}
            {Object.entries(progress.caseResponses).map(([caseId, text]) => (
              <div
                key={caseId}
                className="rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-1.5"
              >
                <p className="text-xs font-mono-num font-semibold text-emerald-700 dark:text-emerald-400">
                  {caseId.toUpperCase()}
                </p>
                <p className="text-sm text-slate-700 dark:text-slate-200">{text}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </motion.div>
  );
}
