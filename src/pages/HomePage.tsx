import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Brain, Compass, Gamepad2, ShieldCheck } from 'lucide-react';
import { useCourse } from '../context/CourseContext';
import { DevelopmentalTriadDiagram } from '../components/SvgIllustrations';
import { Card3D } from '../components/Card3D';
import type { SphereType } from '../types/course';

export function HomePage() {
  const { lang, t, allSources } = useCourse();
  const [selectedSphere, setSelectedSphere] = useState<SphereType | null>(null);

  const sphereCards: {
    key: SphereType;
    title: string;
    meta: string;
    desc: string;
    accentClass: string;
    icon: React.ReactNode;
  }[] = [
    {
      key: 'cognitive',
      title: t.home.spheres.cognitiveTitle,
      meta: t.home.spheres.cognitiveMeta,
      desc: t.home.spheres.cognitiveDesc,
      accentClass: 'border-teal-200 dark:border-teal-800/70',
      icon: <Brain className="w-5 h-5 text-teal-700 dark:text-teal-400" />,
    },
    {
      key: 'personal',
      title: t.home.spheres.personalTitle,
      meta: t.home.spheres.personalMeta,
      desc: t.home.spheres.personalDesc,
      accentClass: 'border-emerald-200 dark:border-emerald-800/70',
      icon: <Compass className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />,
    },
    {
      key: 'emotional',
      title: t.home.spheres.emotionalTitle,
      meta: t.home.spheres.emotionalMeta,
      desc: t.home.spheres.emotionalDesc,
      accentClass: 'border-amber-200 dark:border-amber-800/70',
      icon: <ShieldCheck className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-16"
    >
      {/* Hero Split Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          <p className="text-xs font-semibold tracking-wide text-teal-800 dark:text-teal-400">
            {t.home.kicker}
          </p>

          <h1
            className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold leading-[1.14] text-slate-900 dark:text-white"
            style={{ textWrap: 'balance' }}
          >
            {t.home.heroTitle}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            {t.home.heroLead}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              to="/topic/ilk-bolalik-psixologiyasi"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-teal-800 hover:bg-teal-900 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.home.primaryBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/map"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.home.secondaryBtn}</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 flex">
          <Card3D className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {t.home.triadTitle}
                </h2>
                <span className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                  1–3 y
                </span>
              </div>
              <DevelopmentalTriadDiagram
                lang={lang}
                activeSphere={selectedSphere}
                onSelectSphere={(s) => setSelectedSphere((prev) => (prev === s ? null : s))}
              />
            </div>
            <p className="mt-4 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {t.home.triadCaption}
            </p>
          </Card3D>
        </div>
      </section>

      {/* 4-Column Academic KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 border-y border-slate-200 dark:border-slate-800 py-6">
        <div className="px-2">
          <p className="font-display text-2xl font-bold text-slate-900 dark:text-white font-mono-num">
            {t.home.kpi.topicsValue}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{t.home.kpi.topicsLabel}</p>
        </div>
        <div className="px-2">
          <p className="font-display text-2xl font-bold text-teal-800 dark:text-teal-400 font-mono-num">
            {t.home.kpi.spheresValue}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{t.home.kpi.spheresLabel}</p>
        </div>
        <div className="px-2">
          <p className="font-display text-2xl font-bold text-emerald-800 dark:text-emerald-400 font-mono-num">
            {t.home.kpi.bloomValue}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{t.home.kpi.bloomLabel}</p>
        </div>
        <div className="px-2">
          <p className="font-display text-2xl font-bold text-amber-700 dark:text-amber-400 font-mono-num">
            {t.home.kpi.sourcesValue}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{t.home.kpi.sourcesLabel}</p>
        </div>
      </section>

      {/* Three Developmental Spheres Section */}
      <section className="space-y-6">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {t.home.spheresSectionTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            {t.home.spheresSectionLead}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sphereCards.map((card) => {
            const isHighlighted = selectedSphere === card.key;
            return (
              <Card3D key={card.key}>
                <button
                  type="button"
                  onClick={() => setSelectedSphere((prev) => (prev === card.key ? null : card.key))}
                  className={`w-full h-full text-left rounded-xl border p-6 bg-white dark:bg-[#111922] transition-colors cursor-pointer ${
                    isHighlighted
                      ? 'ring-2 ring-teal-700 dark:ring-teal-400 border-transparent'
                      : card.accentClass
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    {card.icon}
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      1–3
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                    {card.title}
                  </h3>
                  <p className="text-xs text-teal-800 dark:text-teal-400 font-medium mt-1.5">
                    {card.meta}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-3">
                    {card.desc}
                  </p>
                </button>
              </Card3D>
            );
          })}
        </div>
      </section>

      {/* 4-Stage Course Architecture */}
      <section className="space-y-6">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {t.home.architectureTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            {t.home.architectureLead}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <Link
            to="/topic/ilk-bolalik-psixologiyasi?tab=lesson"
            className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 hover:border-teal-700 dark:hover:border-teal-500 transition-colors"
          >
            <BookOpen className="w-5 h-5 text-teal-700 dark:text-teal-400 mb-3" />
            <h3 className="font-semibold text-base text-slate-900 dark:text-white group-hover:text-teal-800 dark:group-hover:text-teal-300">
              {t.home.modules.lectureTitle}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
              {t.home.modules.lectureDesc}
            </p>
          </Link>

          <Link
            to="/topic/ilk-bolalik-psixologiyasi?tab=practice"
            className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 hover:border-emerald-700 dark:hover:border-emerald-500 transition-colors"
          >
            <Compass className="w-5 h-5 text-emerald-700 dark:text-emerald-400 mb-3" />
            <h3 className="font-semibold text-base text-slate-900 dark:text-white group-hover:text-emerald-800 dark:group-hover:text-emerald-300">
              {t.home.modules.caseTitle}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
              {t.home.modules.caseDesc}
            </p>
          </Link>

          <Link
            to="/arena"
            className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 hover:border-amber-600 dark:hover:border-amber-400 transition-colors"
          >
            <Gamepad2 className="w-5 h-5 text-amber-600 dark:text-amber-400 mb-3" />
            <h3 className="font-semibold text-base text-slate-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-300">
              {t.home.modules.gameTitle}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
              {t.home.modules.gameDesc}
            </p>
          </Link>

          <Link
            to="/topic/ilk-bolalik-psixologiyasi?tab=test"
            className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 hover:border-teal-700 dark:hover:border-teal-500 transition-colors"
          >
            <ShieldCheck className="w-5 h-5 text-teal-700 dark:text-teal-400 mb-3" />
            <h3 className="font-semibold text-base text-slate-900 dark:text-white group-hover:text-teal-800 dark:group-hover:text-teal-300">
              {t.home.modules.psychTitle}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
              {t.home.modules.psychDesc}
            </p>
          </Link>
        </div>
      </section>

      {/* Selected Scientific Literature Preview */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            {t.home.libraryPreviewTitle}
          </h2>
          <Link
            to="/topic/ilk-bolalik-psixologiyasi?tab=lesson"
            className="text-sm font-semibold text-teal-800 dark:text-teal-400 hover:underline inline-flex items-center gap-1.5"
          >
            <span>{t.home.libraryPreviewAction}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {allSources.slice(0, 4).map((src) => (
            <div key={src.id} className="py-4 first:pt-1 last:pb-1 flex flex-col md:flex-row md:items-baseline justify-between gap-2">
              <div className="space-y-1">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {src.author} <span aria-hidden="true">·</span> {src.year} <span aria-hidden="true">·</span> {src.publisher}
                </p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {src.title[lang]}
                </p>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 md:max-w-md">
                {src.keyThesis[lang]}
              </p>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
