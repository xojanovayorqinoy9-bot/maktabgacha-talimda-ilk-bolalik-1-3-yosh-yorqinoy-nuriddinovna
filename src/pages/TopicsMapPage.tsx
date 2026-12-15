import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Star } from 'lucide-react';
import { TOPIC_STATIONS } from '../data/curriculum';
import { useCourse } from '../context/CourseContext';
import { StationEmblemSvg } from '../components/SvgIllustrations';
import { AnimatedCounter, Card3D } from '../components/Card3D';

type StationFilter = 'all' | 'in_progress' | 'completed';

export function TopicsMapPage() {
  const { lang, t, progress } = useCourse();
  const [filter, setFilter] = useState<StationFilter>('all');

  const totalStars = TOPIC_STATIONS.reduce(
    (sum, st) => sum + (progress.quizScores[st.id]?.stars ?? 0),
    0
  );
  const maxStars = TOPIC_STATIONS.length * 3;

  const completedStationsCount = TOPIC_STATIONS.filter((st) => {
    const slidesDone = (progress.completedSlides[st.id]?.length ?? 0) >= st.slides.length;
    const quizDone = (progress.quizScores[st.id]?.stars ?? 0) >= 2;
    return slidesDone && quizDone;
  }).length;

  const filteredStations = TOPIC_STATIONS.filter((st) => {
    const slidesCount = progress.completedSlides[st.id]?.length ?? 0;
    const quiz = progress.quizScores[st.id];
    const isCompleted = slidesCount >= st.slides.length && (quiz?.stars ?? 0) >= 2;
    const isInProgress = !isCompleted && (slidesCount > 0 || Boolean(quiz));
    if (filter === 'completed') return isCompleted;
    if (filter === 'in_progress') return isInProgress;
    return true;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10"
    >
      {/* Header & Summary Strip */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold text-teal-800 dark:text-teal-400">
            {t.map.kicker}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            {t.map.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {t.map.lead}
          </p>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-3 gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-4 shrink-0">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">{t.map.summaryTotalXp}</p>
            <p className="text-xl font-bold text-teal-800 dark:text-teal-400 font-mono-num mt-0.5">
              <AnimatedCounter value={progress.xp} />
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">{t.map.summaryStars}</p>
            <p className="text-xl font-bold text-amber-600 dark:text-amber-400 font-mono-num mt-0.5">
              {totalStars}/{maxStars}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">{t.map.summaryCompleted}</p>
            <p className="text-xl font-bold text-emerald-700 dark:text-emerald-400 font-mono-num mt-0.5">
              {completedStationsCount}/{TOPIC_STATIONS.length}
            </p>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex items-center p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800/80">
          {(
            [
              { id: 'all', label: t.map.filterAll },
              { id: 'in_progress', label: t.map.filterInProgress },
              { id: 'completed', label: t.map.filterCompleted },
            ] as { id: StationFilter; label: string }[]
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setFilter(btn.id)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === btn.id
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Connected Course Path & Station Cards */}
      <div className="relative space-y-6">
        {/* Vertical connector line on desktop */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute left-10 top-8 bottom-8 w-px bg-slate-200 dark:bg-slate-800"
        />

        {filteredStations.length === 0 ? (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            {t.map.notStarted}
          </div>
        ) : (
          filteredStations.map((station) => {
            const slidesDone = progress.completedSlides[station.id]?.length ?? 0;
            const totalSlides = station.slides.length;
            const quizRecord = progress.quizScores[station.id];
            const earnedStars = quizRecord?.stars ?? 0;
            const pct = Math.round(
              ((slidesDone / totalSlides) * 0.5 + (earnedStars / 3) * 0.5) * 100
            );

            return (
              <div key={station.id} className="relative md:pl-24">
                {/* Node index marker on timeline */}
                <div
                  aria-hidden="true"
                  className={`hidden md:flex absolute left-4 top-8 w-12 h-12 rounded-full items-center justify-center font-mono-num text-sm font-bold border-2 ${
                    earnedStars >= 2
                      ? 'bg-emerald-700 text-white border-emerald-700 dark:bg-emerald-600 dark:border-emerald-600'
                      : 'bg-white dark:bg-[#111922] text-teal-900 dark:text-teal-300 border-teal-700 dark:border-teal-500'
                  }`}
                >
                  {station.number}
                </div>

                <Card3D>
                  <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 sm:p-7 space-y-5">
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                      <div className="flex items-start gap-4">
                        <StationEmblemSvg number={station.number} />
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                            <span className="font-mono-num font-semibold text-teal-800 dark:text-teal-400">
                              {t.map.stationLabel} {station.number}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{station.ageRange}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono-num">+{station.xpReward} {t.map.xpLabel}</span>
                          </div>
                          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
                            {station.title[lang]}
                          </h2>
                          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                            {station.subtitle[lang]}
                          </p>
                        </div>
                      </div>

                      {/* Earned Stars Display */}
                      <div className="flex items-center gap-1.5 shrink-0" aria-label={`${earnedStars}/3 ${t.map.starsLabel}`}>
                        {[1, 2, 3].map((starIndex) => (
                          <Star
                            key={starIndex}
                            className={`w-5 h-5 ${
                              starIndex <= earnedStars
                                ? 'fill-amber-500 text-amber-500'
                                : 'text-slate-300 dark:text-slate-700'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
                      {station.description[lang]}
                    </p>

                    {/* Station Progress Bar & Stats */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800/80 text-xs">
                      <div>
                        <span className="text-slate-500 dark:text-slate-400">{t.map.slidesProgress}: </span>
                        <span className="font-mono-num font-semibold text-slate-900 dark:text-white">
                          {slidesDone}/{totalSlides}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-500 dark:text-slate-400">{t.map.quizBest}: </span>
                        <span className="font-mono-num font-semibold text-slate-900 dark:text-white">
                          {quizRecord ? `${quizRecord.score}/${quizRecord.total}` : t.map.notStarted}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                          <div
                            className="h-full bg-teal-700 dark:bg-teal-400 transition-all duration-300"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="font-mono-num font-semibold text-slate-700 dark:text-slate-300">
                          {pct}%
                        </span>
                      </div>
                    </div>

                    {/* Quick Sub-tab Launchers + Primary Station CTA */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <div className="flex flex-wrap items-center gap-2">
                        {(
                          [
                            { tab: 'lesson', label: t.map.quickTabs.lesson },
                            { tab: 'practice', label: t.map.quickTabs.practice },
                            { tab: 'game', label: t.map.quickTabs.game },
                            { tab: 'test', label: t.map.quickTabs.test },
                          ] as const
                        ).map((sub) => (
                          <Link
                            key={sub.tab}
                            to={`/topic/${station.slug}?tab=${sub.tab}`}
                            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap shrink-0"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>

                      <Link
                        to={`/topic/${station.slug}`}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-800 hover:bg-teal-900 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>{t.map.enterStation}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </Card3D>
              </div>
            );
          })
        )}
      </div>
    </motion.div>
  );
}
