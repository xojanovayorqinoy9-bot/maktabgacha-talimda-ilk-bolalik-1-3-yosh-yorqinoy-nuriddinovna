import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Search,
  Star,
} from 'lucide-react';
import { PSYCH_DIAGNOSTIC_TEST, TOPIC_STATIONS } from '../data/curriculum';
import { useCourse } from '../context/CourseContext';
import type { MistakeRecord, QuizQuestion, SourceKind } from '../types/course';
import {
  BloomSprintGame,
  CrisisSimulatorGame,
  MemoryMatchGame,
  MilestoneSorterGame,
  type GameKey,
} from '../components/GamesSuite';
import { TugOfWarGame } from '../components/TugOfWarGame';
import { LessonGuideSection, FactOrMythPractice } from '../components/TopicLessonExtras';
import { MistakeAnalysisPanel } from '../components/GameShell';
import { PsychRadarChart } from '../components/SvgIllustrations';
import { AnimatedCounter } from '../components/Card3D';

type TopicTab = 'lesson' | 'practice' | 'game' | 'test';

export function TopicWorkspacePage() {
  const { topicId } = useParams<{ topicId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    lang,
    t,
    progress,
    allSources,
    getTopicQuestions,
    markSlideCompleted,
    saveCaseResponse,
    saveReview,
    savePsychProfile,
    saveQuizResult,
  } = useCourse();

  const station = TOPIC_STATIONS.find((s) => s.slug === topicId) ?? TOPIC_STATIONS[0];

  const paramTab = searchParams.get('tab');
  const activeTab: TopicTab =
    paramTab === 'practice' || paramTab === 'game' || paramTab === 'test'
      ? paramTab
      : 'lesson';

  const setActiveTab = (tab: TopicTab) => {
    setSearchParams({ tab });
  };

  /* Lesson Slide & Library State */
  const [slideIndex, setSlideIndex] = useState(0);
  const [libQuery, setLibQuery] = useState('');
  const [libKind, setLibKind] = useState<'all' | SourceKind>('all');

  /* Practice Case & Review State */
  const [caseDrafts, setCaseDrafts] = useState<Record<string, string>>({});
  const [revealedCases, setRevealedCases] = useState<Record<string, boolean>>({});
  const [savedNoticeId, setSavedNoticeId] = useState<string | null>(null);

  const [reviewSourceId, setReviewSourceId] = useState(allSources[0]?.id ?? '');
  const [revRelevance, setRevRelevance] = useState('');
  const [revMethod, setRevMethod] = useState('');
  const [revCritique, setRevCritique] = useState('');
  const [revConclusion, setRevConclusion] = useState('');

  /* Game Tab State */
  const [embeddedGame, setEmbeddedGame] = useState<GameKey | 'tug_of_war'>('memory');

  /* Test Tab State */
  const [testSubTab, setTestSubTab] = useState<'psych' | 'quiz'>('quiz');
  const [psychAnswers, setPsychAnswers] = useState<Record<string, number>>({});
  const [quizSeed, setQuizSeed] = useState(1);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [quizCorrectCount, setQuizCorrectCount] = useState(0);
  const [quizMistakes, setQuizMistakes] = useState<MistakeRecord[]>([]);
  const [quizFinished, setQuizFinished] = useState(false);

  const quizPool: QuizQuestion[] = useMemo(() => {
    const raw = getTopicQuestions(station.id);
    const custom = raw.filter((q) => q.isCustom);
    const standard = raw.filter((q) => !q.isCustom);
    const shuffle = (arr: QuizQuestion[]) => {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    };
    return [...shuffle(custom), ...shuffle(standard)].slice(0, 15);
  }, [getTopicQuestions, station.id, quizSeed]);

  useEffect(() => {
    setSlideIndex(0);
    setQuizIndex(0);
    setSelectedOption(null);
    setChecked(false);
    setQuizCorrectCount(0);
    setQuizMistakes([]);
    setQuizFinished(false);
  }, [station.id]);

  const currentSlide = station.slides[slideIndex] ?? station.slides[0];
  const completedSlides = progress.completedSlides[station.id] ?? [];
  const isSlideDone = completedSlides.includes(currentSlide.id);

  const filteredSources = allSources.filter((src) => {
    const matchesKind = libKind === 'all' || src.kind === libKind;
    const q = libQuery.trim().toLowerCase();
    if (!q) return matchesKind;
    return (
      matchesKind &&
      (src.author.toLowerCase().includes(q) ||
        src.title[lang].toLowerCase().includes(q) ||
        src.keyThesis[lang].toLowerCase().includes(q))
    );
  });

  const handleSaveCase = (caseId: string) => {
    const text = caseDrafts[caseId] ?? progress.caseResponses[caseId] ?? '';
    saveCaseResponse(caseId, text);
    setSavedNoticeId(caseId);
    setTimeout(() => setSavedNoticeId(null), 1800);
  };

  const handleSaveReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revRelevance.trim() || !revConclusion.trim()) return;
    const src = allSources.find((s) => s.id === reviewSourceId) ?? allSources[0];
    saveReview({
      sourceId: src.id,
      sourceTitle: `${src.author} (${src.year}) — ${src.title[lang]}`,
      relevance: revRelevance.trim(),
      methodology: revMethod.trim(),
      critique: revCritique.trim(),
      conclusion: revConclusion.trim(),
    });
    setRevRelevance('');
    setRevMethod('');
    setRevCritique('');
    setRevConclusion('');
  };

  const handleSubmitPsych = () => {
    const totals = { scaffolding: 0, attunement: 0, autonomy: 0, crisis: 0 };
    const counts = { scaffolding: 0, attunement: 0, autonomy: 0, crisis: 0 };

    PSYCH_DIAGNOSTIC_TEST.forEach((q) => {
      const optIdx = psychAnswers[q.id];
      if (optIdx !== undefined && q.options[optIdx]) {
        const opt = q.options[optIdx];
        totals[opt.axis] += opt.weight;
        counts[opt.axis] += 5;
      }
    });

    const toPct = (val: number, max: number) => (max > 0 ? Math.round((val / max) * 100) : 60);

    savePsychProfile({
      scaffolding: toPct(totals.scaffolding, counts.scaffolding),
      attunement: toPct(totals.attunement, counts.attunement),
      autonomy: toPct(totals.autonomy, counts.autonomy),
      crisis: toPct(totals.crisis, counts.crisis),
    });
  };

  const currentQuestion = quizPool[quizIndex];

  const handleCheckQuiz = () => {
    if (selectedOption === null || checked || !currentQuestion) return;
    setChecked(true);
    if (selectedOption === currentQuestion.correctIndex) {
      setQuizCorrectCount((c) => c + 1);
    } else {
      setQuizMistakes((prev) => [
        ...prev,
        {
          question: currentQuestion.question[lang],
          chosen: currentQuestion.options[selectedOption]?.[lang] ?? '—',
          correct: currentQuestion.options[currentQuestion.correctIndex]?.[lang] ?? '—',
          explanation: currentQuestion.explanation[lang],
        },
      ]);
    }
  };

  const handleNextQuiz = () => {
    if (quizIndex + 1 < quizPool.length) {
      setQuizIndex((i) => i + 1);
      setSelectedOption(null);
      setChecked(false);
    } else {
      setQuizFinished(true);
      saveQuizResult(station.id, quizCorrectCount, quizPool.length);
    }
  };

  const handleRestartQuiz = () => {
    setQuizSeed((s) => s + 1);
    setQuizIndex(0);
    setSelectedOption(null);
    setChecked(false);
    setQuizCorrectCount(0);
    setQuizMistakes([]);
    setQuizFinished(false);
  };

  const quizStars =
    quizPool.length > 0
      ? quizCorrectCount / quizPool.length >= 0.85
        ? 3
        : quizCorrectCount / quizPool.length >= 0.6
        ? 2
        : quizCorrectCount > 0
        ? 1
        : 0
      : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8"
    >
      {/* Breadcrumb & Topic Header */}
      <div className="space-y-4">
        <Link
          to="/map"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 dark:text-teal-400 hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{t.topic.backToMap}</span>
        </Link>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
          <div className="space-y-2 max-w-4xl">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-mono-num font-semibold text-teal-800 dark:text-teal-400">
                {t.map.stationLabel} {station.number}
              </span>
              <span aria-hidden="true">·</span>
              <span>{station.ageRange}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num">{station.estimatedMinutes} min</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-snug">
              {station.title[lang]}
            </h1>
          </div>

          {/* 4-Tab Segmented Switcher */}
          <div
            role="tablist"
            className="inline-flex items-center p-1 rounded-xl bg-slate-200/80 dark:bg-slate-800/90 shrink-0 self-start lg:self-auto"
          >
            {(['lesson', 'practice', 'game', 'test'] as TopicTab[]).map((tab) => (
              <button
                key={tab}
                role="tab"
                aria-selected={activeTab === tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tab
                    ? 'bg-white dark:bg-slate-900 text-teal-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {t.topic.tabs[tab]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* TAB 1: DARS (STRUCTURED LESSON GUIDE + LECTURE PRESENTATION + SCIENTIFIC LIBRARY) */}
      {activeTab === 'lesson' && (
        <div className="space-y-12">
          <LessonGuideSection station={station} />

          {/* Projector-Ready Lecture Presentation Stage */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <BookOpen className="w-4 h-4 text-teal-700 dark:text-teal-400" />
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {t.topic.lesson.slideDeckTitle}
                  </span>
                </div>
                <span className="font-mono-num text-xs font-semibold text-teal-800 dark:text-teal-400">
                  {t.topic.lesson.slideCounter} {currentSlide.index}
                </span>
              </div>

              <div className="space-y-4">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-snug">
                  {currentSlide.title[lang]}
                </h2>

                <p className="text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-relaxed">
                  {currentSlide.summary[lang]}
                </p>

                <ul className="space-y-3 pt-2">
                  {currentSlide.keyPoints.map((kp, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm sm:text-base text-slate-700 dark:text-slate-300"
                    >
                      <span className="font-mono-num text-xs font-bold text-teal-800 dark:text-teal-400 mt-1 shrink-0">
                        0{i + 1}.
                      </span>
                      <span>{kp[lang]}</span>
                    </li>
                  ))}
                </ul>

                {/* Theorist Quote Box (hairline border, no thick left bar) */}
                <blockquote className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 p-4 space-y-1.5">
                  <p className="text-sm italic text-slate-800 dark:text-slate-200">
                    {currentSlide.theoristQuote.quote[lang]}
                  </p>
                  <footer className="text-xs font-semibold text-teal-800 dark:text-teal-400">
                    — {currentSlide.theoristQuote.author} ({currentSlide.theoristQuote.year})
                  </footer>
                </blockquote>

                {/* Projector Classroom Discussion Tip */}
                <div className="rounded-xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/70 dark:bg-amber-950/30 p-4 text-xs sm:text-sm text-amber-950 dark:text-amber-100">
                  <span className="font-semibold">{t.topic.lesson.projectorTip}: </span>
                  {currentSlide.projectorNote[lang]}
                </div>
              </div>

              {/* Slide Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={slideIndex === 0}
                    onClick={() => setSlideIndex((i) => Math.max(0, i - 1))}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>{t.topic.lesson.prevSlide}</span>
                  </button>
                  <button
                    type="button"
                    disabled={slideIndex === station.slides.length - 1}
                    onClick={() => setSlideIndex((i) => Math.min(station.slides.length - 1, i + 1))}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <span>{t.topic.lesson.nextSlide}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => markSlideCompleted(station.id, currentSlide.id)}
                  disabled={isSlideDone}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    isSlideDone
                      ? 'bg-emerald-700 text-white'
                      : 'bg-teal-800 hover:bg-teal-900 text-white'
                  }`}
                >
                  <Check className="w-4 h-4" />
                  <span>{isSlideDone ? t.topic.lesson.completedMark : t.topic.lesson.markComplete}</span>
                </button>
              </div>
            </div>

            {/* Right Sidebar: Slide Index & Learning Outcomes */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-5 space-y-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {t.topic.lesson.outcomesTitle}
                </h3>
                <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {station.learningOutcomes.map((out, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono-num text-teal-700 dark:text-teal-400 font-semibold">
                        0{idx + 1}
                      </span>
                      <span>{out[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-5 space-y-2">
                {station.slides.map((sl, i) => {
                  const done = completedSlides.includes(sl.id);
                  return (
                    <button
                      key={sl.id}
                      type="button"
                      onClick={() => setSlideIndex(i)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        i === slideIndex
                          ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-900 dark:text-teal-200 font-semibold'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <span className="truncate">
                        {sl.index} · {sl.title[lang]}
                      </span>
                      {done && <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </aside>
          </section>

          {/* Scientific Books, Articles & Theses Database */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                {t.topic.lesson.libraryTitle}
              </h2>

              <div className="flex flex-wrap items-center gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={libQuery}
                    onChange={(e) => setLibQuery(e.target.value)}
                    placeholder={t.topic.lesson.searchPlaceholder}
                    className="pl-9 pr-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white focus:outline-2 focus:outline-teal-700 w-60"
                  />
                </div>

                <div className="inline-flex p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                  {(
                    [
                      { k: 'all', l: t.topic.lesson.filterAll },
                      { k: 'book', l: t.topic.lesson.filterBook },
                      { k: 'article', l: t.topic.lesson.filterArticle },
                      { k: 'thesis', l: t.topic.lesson.filterThesis },
                    ] as const
                  ).map((btn) => (
                    <button
                      key={btn.k}
                      type="button"
                      onClick={() => setLibKind(btn.k)}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                        libKind === btn.k
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {btn.l}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredSources.map((src) => (
                <article
                  key={src.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-2.5 bg-slate-50/50 dark:bg-slate-900/40"
                >
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-teal-800 dark:text-teal-400">{src.author}</span>{' '}
                    <span aria-hidden="true">·</span> {src.year} <span aria-hidden="true">·</span>{' '}
                    {src.publisher}
                  </p>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                    {src.title[lang]}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {src.annotation[lang]}
                  </p>
                  <p className="text-xs text-slate-800 dark:text-slate-200 pt-1">
                    <span className="font-semibold text-emerald-800 dark:text-emerald-400">
                      {t.topic.lesson.keyThesisLabel}:{' '}
                    </span>
                    {src.keyThesis[lang]}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: MASHQ (CASE STUDIES + BLOOM TAXONOMY + TAQRIZ WORKSHOP) */}
      {activeTab === 'practice' && (
        <div className="space-y-12">
          <section className="space-y-6">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              {t.topic.practice.casesTitle}
            </h2>

            <div className="space-y-6">
              {station.cases.map((cs) => {
                const draft = caseDrafts[cs.id] ?? progress.caseResponses[cs.id] ?? '';
                const isRevealed = Boolean(revealedCases[cs.id]);

                return (
                  <div
                    key={cs.id}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 sm:p-8 space-y-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-mono-num font-semibold text-teal-800 dark:text-teal-400">
                        {cs.code} <span aria-hidden="true">·</span> {t.topic.practice.bloomBadge[cs.bloomLevel]}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      {cs.title[lang]}
                    </h3>

                    <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                      {cs.scenario[lang]}
                    </p>

                    <div className="space-y-2">
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                        {t.topic.practice.questionsHeading}:
                      </p>
                      <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                        {cs.analysisQuestions.map((q, idx) => (
                          <li key={idx}>{q[lang]}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor={`case-${cs.id}`}
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        {t.topic.practice.yourAnalysisLabel}
                      </label>
                      <textarea
                        id={`case-${cs.id}`}
                        rows={4}
                        value={draft}
                        onChange={(e) => setCaseDrafts((d) => ({ ...d, [cs.id]: e.target.value }))}
                        placeholder={t.topic.practice.yourAnalysisPlaceholder}
                        className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3.5 text-sm text-slate-900 dark:text-white focus:outline-2 focus:outline-teal-700"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => handleSaveCase(cs.id)}
                        className="px-4 py-2 rounded-lg bg-teal-800 hover:bg-teal-900 text-white text-xs font-semibold cursor-pointer"
                      >
                        {savedNoticeId === cs.id
                          ? t.topic.practice.savedNotice
                          : t.topic.practice.saveAnalysisBtn}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setRevealedCases((prev) => ({ ...prev, [cs.id]: !prev[cs.id] }))
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline cursor-pointer"
                      >
                        {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        <span>
                          {isRevealed ? t.topic.practice.hideGuideline : t.topic.practice.revealGuideline}
                        </span>
                      </button>
                    </div>

                    {isRevealed && (
                      <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 p-4 space-y-2 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                        <p className="font-semibold text-emerald-900 dark:text-emerald-300">
                          {cs.expertGuideline[lang]}
                        </p>
                        <ul className="list-disc pl-5 text-xs text-slate-600 dark:text-slate-300 space-y-1">
                          {cs.evaluationCriteria.map((cr, idx) => (
                            <li key={idx}>{cr[lang]}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Exercise 2: Fact vs Myth Diagnostic Check */}
          <FactOrMythPractice items={station.practiceStatements} />

          {/* Exercise 3: Academic Review (Taqriz) Workshop */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 sm:p-8 space-y-6">
            <div className="max-w-2xl space-y-1.5">
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                {t.topic.practice.reviewTitle}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">{t.topic.practice.reviewLead}</p>
            </div>

            <form onSubmit={handleSaveReview} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  {t.topic.practice.selectSource}
                </label>
                <select
                  value={reviewSourceId}
                  onChange={(e) => setReviewSourceId(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white"
                >
                  {allSources.map((src) => (
                    <option key={src.id} value={src.id}>
                      {src.author} ({src.year}) — {src.title[lang]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t.topic.practice.relevanceLabel}
                  </label>
                    <textarea
                      required
                      rows={3}
                      value={revRelevance}
                      onChange={(e) => setRevRelevance(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3 text-sm text-slate-900 dark:text-white"
                    />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t.topic.practice.methodologyLabel}
                  </label>
                  <textarea
                    rows={3}
                    value={revMethod}
                    onChange={(e) => setRevMethod(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3 text-sm text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t.topic.practice.critiqueLabel}
                  </label>
                  <textarea
                    rows={3}
                    value={revCritique}
                    onChange={(e) => setRevCritique(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3 text-sm text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t.topic.practice.conclusionLabel}
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={revConclusion}
                    onChange={(e) => setRevConclusion(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3 text-sm text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold cursor-pointer"
              >
                {t.topic.practice.saveReviewBtn}
              </button>
            </form>

            {progress.reviews.length > 0 && (
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {t.topic.practice.savedReviewsHeading} ({progress.reviews.length})
                </h3>
                {progress.reviews.slice(0, 3).map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 text-xs space-y-1"
                  >
                    <p className="font-semibold text-teal-800 dark:text-teal-400">{rev.sourceTitle}</p>
                    <p className="text-slate-700 dark:text-slate-300">{rev.conclusion}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 3: O'YIN (EMBEDDED INTERACTIVE METHODS LAB) */}
      {activeTab === 'game' && (
        <div className="space-y-6">
          <div className="inline-flex flex-wrap p-1 rounded-xl bg-slate-200/80 dark:bg-slate-800/80 gap-1">
            {(
              [
                { id: 'memory', label: t.arena.games.memoryTitle },
                { id: 'sorter', label: t.arena.games.sorterTitle },
                { id: 'crisis', label: t.arena.games.crisisTitle },
                { id: 'bloom', label: t.arena.games.bloomTitle },
                {
                  id: 'tug_of_war',
                  label: lang === 'uz' ? 'Arqon tortish' : lang === 'ru' ? 'Перетягивание каната' : 'Tug of War',
                },
              ] as { id: GameKey | 'tug_of_war'; label: string }[]
            ).map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setEmbeddedGame(g.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                  embeddedGame === g.id
                    ? 'bg-white dark:bg-slate-900 text-teal-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 sm:p-8">
            {embeddedGame === 'memory' && <MemoryMatchGame />}
            {embeddedGame === 'sorter' && <MilestoneSorterGame />}
            {embeddedGame === 'crisis' && <CrisisSimulatorGame />}
            {embeddedGame === 'bloom' && <BloomSprintGame />}
            {embeddedGame === 'tug_of_war' && <TugOfWarGame />}
          </div>
        </div>
      )}

      {/* TAB 4: TEST (PSYCHOLOGICAL TEST + REINFORCING FINAL QUIZ) */}
      {activeTab === 'test' && (
        <div className="space-y-8">
          <div className="inline-flex p-1 rounded-xl bg-slate-200/80 dark:bg-slate-800/80 gap-1">
            <button
              type="button"
              onClick={() => setTestSubTab('quiz')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                testSubTab === 'quiz'
                  ? 'bg-white dark:bg-slate-900 text-teal-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {t.topic.test.quizTab}
            </button>
            <button
              type="button"
              onClick={() => setTestSubTab('psych')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                testSubTab === 'psych'
                  ? 'bg-white dark:bg-slate-900 text-teal-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {t.topic.test.psychTab}
            </button>
          </div>

          {testSubTab === 'quiz' ? (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {t.topic.test.quizTitle}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">{t.topic.test.quizLead}</p>
              </div>

              {quizFinished ? (
                <div className="space-y-6">
                  <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-8 text-center space-y-5">
                    <p className="text-xs font-semibold text-teal-800 dark:text-teal-400">
                      {t.topic.test.resultHeadline}
                    </p>
                    <p className="font-display text-4xl font-bold text-slate-900 dark:text-white font-mono-num">
                      <AnimatedCounter value={quizCorrectCount} /> / {quizPool.length}
                    </p>
                    <div className="flex items-center justify-center gap-2">
                      {[1, 2, 3].map((s) => (
                        <Star
                          key={s}
                          className={`w-7 h-7 ${
                            s <= quizStars
                              ? 'fill-amber-500 text-amber-500'
                              : 'text-slate-300 dark:text-slate-700'
                          }`}
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={handleRestartQuiz}
                      className="px-5 py-2.5 rounded-lg bg-teal-800 hover:bg-teal-900 text-white text-xs font-semibold cursor-pointer"
                    >
                      {t.topic.test.restartQuiz}
                    </button>
                  </div>

                  <MistakeAnalysisPanel mistakes={quizMistakes} />
                </div>
              ) : (
                currentQuestion && (
                  <div className="space-y-5">
                    <div className="flex items-center justify-between text-xs font-mono-num text-slate-500 dark:text-slate-400">
                      <span>
                        {quizIndex + 1} / {quizPool.length}
                      </span>
                      <span>{t.topic.practice.bloomBadge[currentQuestion.bloomLevel]}</span>
                    </div>

                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white leading-relaxed">
                      {currentQuestion.question[lang]}
                    </h3>

                    <div className="space-y-2.5">
                      {currentQuestion.options.map((opt, idx) => {
                        const isCorrect = idx === currentQuestion.correctIndex;
                        const isPicked = idx === selectedOption;

                        let btnStyle =
                          'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:border-teal-600 text-slate-800 dark:text-slate-100';
                        if (checked) {
                          if (isCorrect) {
                            btnStyle =
                              'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100 font-semibold';
                          } else if (isPicked) {
                            btnStyle =
                              'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100';
                          }
                        } else if (isPicked) {
                          btnStyle =
                            'border-teal-700 bg-teal-50 dark:bg-teal-950/50 text-teal-950 dark:text-teal-100 font-semibold';
                        }

                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={checked}
                            onClick={() => setSelectedOption(idx)}
                            className={`w-full text-left p-4 rounded-xl border text-sm transition-colors cursor-pointer ${btnStyle}`}
                          >
                            {opt[lang]}
                          </button>
                        );
                      })}
                    </div>

                    {checked && (
                      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 p-4 text-sm space-y-1">
                        <p className="font-semibold text-teal-800 dark:text-teal-400">
                          {selectedOption === currentQuestion.correctIndex
                            ? t.topic.test.correctLabel
                            : t.topic.test.incorrectLabel}
                        </p>
                        <p className="text-slate-700 dark:text-slate-200">
                          {currentQuestion.explanation[lang]}
                        </p>
                      </div>
                    )}

                    <div className="flex justify-end">
                      {!checked ? (
                        <button
                          type="button"
                          disabled={selectedOption === null}
                          onClick={handleCheckQuiz}
                          className="px-5 py-2.5 rounded-lg bg-teal-800 hover:bg-teal-900 disabled:opacity-40 text-white text-xs font-semibold cursor-pointer"
                        >
                          {t.topic.test.checkAnswer}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={handleNextQuiz}
                          className="px-5 py-2.5 rounded-lg bg-teal-800 hover:bg-teal-900 text-white text-xs font-semibold cursor-pointer"
                        >
                          {quizIndex + 1 < quizPool.length
                            ? t.topic.test.nextQuestion
                            : t.topic.test.finishQuiz}
                        </button>
                      )}
                    </div>
                  </div>
                )
              )}
            </div>
          ) : (
            /* Psychological Diagnostic Test */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 sm:p-8 space-y-6">
                <div className="space-y-1">
                  <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {t.topic.test.psychTitle}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{t.topic.test.psychLead}</p>
                </div>

                <div className="space-y-6">
                  {PSYCH_DIAGNOSTIC_TEST.map((item, qIdx) => (
                    <div
                      key={item.id}
                      className="space-y-3 pb-5 border-b border-slate-100 dark:border-slate-800 last:border-b-0"
                    >
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        <span className="font-mono-num text-teal-800 dark:text-teal-400 mr-2">
                          0{qIdx + 1}.
                        </span>
                        {item.situation[lang]}
                      </p>
                      <div className="space-y-2">
                        {item.options.map((opt, optIdx) => (
                          <label
                            key={optIdx}
                            className={`flex items-start gap-3 p-3 rounded-lg border text-xs sm:text-sm cursor-pointer transition-colors ${
                              psychAnswers[item.id] === optIdx
                                ? 'border-teal-700 bg-teal-50/70 dark:bg-teal-950/40 text-slate-900 dark:text-white font-medium'
                                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900'
                            }`}
                          >
                            <input
                              type="radio"
                              name={item.id}
                              checked={psychAnswers[item.id] === optIdx}
                              onChange={() =>
                                setPsychAnswers((prev) => ({ ...prev, [item.id]: optIdx }))
                              }
                              className="mt-0.5 accent-teal-700"
                            />
                            <span>{opt.label[lang]}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  disabled={Object.keys(psychAnswers).length < PSYCH_DIAGNOSTIC_TEST.length}
                  onClick={handleSubmitPsych}
                  className="px-5 py-2.5 rounded-lg bg-teal-800 hover:bg-teal-900 disabled:opacity-40 text-white text-xs font-semibold cursor-pointer"
                >
                  {progress.psychProfile ? t.topic.test.psychRetake : t.topic.test.psychSubmit}
                </button>
              </div>

              <aside className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 space-y-4">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {t.results.psychSectionTitle}
                </h3>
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
              </aside>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}
