import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Lightbulb, Play, XCircle } from 'lucide-react';
import type { Language, PracticeSortItem, TopicStation } from '../types/course';
import { useCourse } from '../context/CourseContext';

/* Interactive Animated SVG Schema customized per Topic */
export function InteractiveTopicSchema({
  topicId,
  lang,
}: {
  topicId: string;
  lang: Language;
}) {
  const [step, setStep] = useState(0);

  const schemas: Record<
    string,
    {
      title: Record<Language, string>;
      nodes: {
        label: Record<Language, string>;
        detail: Record<Language, string>;
      }[];
    }
  > = {
    'ilk-bolalik-psixologiyasi': {
      title: {
        uz: '1–3 yosh rivojlanish zanjiri (Interfaol sxema)',
        ru: 'Цепочка развития 1–3 лет (Интерактивная схема)',
        en: 'Ages 1–3 Developmental Chain (Interactive Schema)',
      },
      nodes: [
        {
          label: { uz: '1. Tik yurish', ru: '1. Прямохождение', en: '1. Walking' },
          detail: {
            uz: 'Qo‘llar ozod bo‘lib, bola predmetlarga mustaqil yetib boradi (1 yosh).',
            ru: 'Освобождаются руки и расширяется пространство действий (1 год).',
            en: 'Frees both hands for active object exploration (age 1).',
          },
        },
        {
          label: { uz: '2. Predmetli faoliyat', ru: '2. Предметность', en: '2. Tool Play' },
          detail: {
            uz: 'Idrok markazda turadi, qurolli harakatlar va ko‘rgazmali tafakkur rivojlanadi.',
            ru: 'Восприятие доминирует, формируется наглядно-действенное мышление.',
            en: 'Perception anchors thinking through physical cultural tools.',
          },
        },
        {
          label: { uz: '3. Nutq portlashi', ru: '3. Взрыв речи', en: '3. Speech Leap' },
          detail: {
            uz: '1,5–2 yoshda 300–1000 so‘z va umumlashtiruvchi frazalar paydo bo‘ladi.',
            ru: 'В 1,5–2 года словарь растёт до 300–1000 слов, мышление становится речевым.',
            en: '18–24m burst builds 300–1000 words and verbal generalization.',
          },
        },
        {
          label: { uz: '4. «Men o‘zim!»', ru: '4. «Я сам!»', en: '4. "I Myself!"' },
          detail: {
            uz: 'Shaxsiy avtonomiya va xavfsiz bog‘lanish tayanchida iroda shakllanadi.',
            ru: 'На базе привязанности и автономии формируются границы «Я».',
            en: 'Autonomy and secure attachment forge emerging willpower.',
          },
        },
      ],
    },
    'sensoromotor-predmetli': {
      title: {
        uz: 'L. A. Venger: Pertseptiv harakatlar evolyutsiyasi',
        ru: 'Л. А. Венгер: Эволюция перцептивных действий',
        en: 'L. A. Venger: Evolution of Perceptual Matching',
      },
      nodes: [
        {
          label: { uz: '1. Kuch bilan urinish', ru: '1. Силовые пробы', en: '1. Force Trial' },
          detail: {
            uz: '1–1,5 yosh: bola shakl teshikka sig‘masa ham kuch bilan itarib ko‘radi.',
            ru: '1–1,5 года: попытки протолкнуть фигуру силой без учёта формы.',
            en: '12–18m: attempts to push blocks by brute force without orientation.',
          },
        },
        {
          label: { uz: '2. Amaliy chamalash', ru: '2. Примеривание', en: '2. Alignment' },
          detail: {
            uz: '1,5–2,5 yosh: figurani burib, teshiklarga navbatma-navbat qo‘yib tekshiradi.',
            ru: '1,5–2,5 года: поворот и прикладывание фигуры к разным отверстиям.',
            en: '18–30m: rotates and tests pieces against candidate openings.',
          },
        },
        {
          label: { uz: '3. Ko‘z bilan aniqlash', ru: '3. Зрительный выбор', en: '3. Visual Match' },
          detail: {
            uz: '2,5–3 yosh: harakatdan oldin ko‘z bilan to‘g‘ri etalonni aniqlaydi.',
            ru: '2,5–3 года: точное зрительное соотнесение до физического действия.',
            en: '30–36m: pre-action visual matching using internal standards.',
          },
        },
      ],
    },
    'nutq-va-men-ozim': {
      title: {
        uz: 'Nutq va «Men» avtonomiyasi dinamikasi',
        ru: 'Динамика речи и автономии «Я»',
        en: 'Trajectory of Speech & Self-Autonomy',
      },
      nodes: [
        {
          label: { uz: 'Xolofraza (1–1,5 y)', ru: 'Голофраза (1–1,5 г)', en: 'Holophrase (12–18m)' },
          detail: {
            uz: 'Bir so‘z butun gap o‘rnini bosadi («Suv!» = Menga suv bering).',
            ru: 'Одно слово выражает целое намерение («Пить!»).',
            en: 'Single words express whole sentence intent.',
          },
        },
        {
          label: { uz: 'Telegraf nutq (2 y)', ru: 'Телеграфная (2 г)', en: 'Telegraphic (24m)' },
          detail: {
            uz: '2–3 asosiy so‘z birikmasi va predmet/harakat umumlashmasi.',
            ru: 'Связка 2–3 значимых слов без предлогов.',
            en: 'Two-to-three content word combinations.',
          },
        },
        {
          label: { uz: '«Men» va Inqiroz (2,5–3 y)', ru: '«Я сам!» (2,5–3 г)', en: '"I Myself!" (30–36m)' },
          detail: {
            uz: 'Shaxsiy olmosh, egotsentrik rejalash nutqi va mustaqillik talabi.',
            ru: 'Местоимение «Я», эгоцентрическая речь и поиск автономии.',
            en: 'First-person "I", private planning speech, and autonomy.',
          },
        },
        {
          label: { uz: 'Rolli o‘yinga chiqish', ru: 'Выход в игру', en: 'Role-Play Entry' },
          detail: {
            uz: 'Inqiroz energiyasi syujetli-rolli o‘yinga aylanadi («Men shifokorman»).',
            ru: 'Энергия кризиса переходит в сюжетно-ролевую игру.',
            en: 'Crisis energy transitions into symbolic role-play.',
          },
        },
      ],
    },
    'diagnostika-taqriz': {
      title: {
        uz: 'Ilmiy kuzatuvdan Pedagogik yordamgacha (4 bosqich)',
        ru: 'От научного наблюдения к педагогической поддержке (4 шага)',
        en: 'From Objective Observation to ZPD Scaffolding (4 Steps)',
      },
      nodes: [
        {
          label: { uz: '1. Tabiiy kuzatuv', ru: '1. Наблюдение', en: '1. Observation' },
          detail: {
            uz: 'O‘yin va rejim jarayonida kamida 3 ta vaqt kesimida ma’lumot yig‘ish.',
            ru: 'Не менее 3 срезов в естественной игре и режимных моментах.',
            en: 'At least 3 time samples across natural play and routines.',
          },
        },
        {
          label: { uz: '2. Fakt | Talqin', ru: '2. Факт | Анализ', en: '2. Fact | Analysis' },
          detail: {
            uz: 'Yorliqsiz aniq harakatni yozish va keyin nazariy izoh berish.',
            ru: 'Строгое разделение проверяемых фактов и интерпретации.',
            en: 'Separate verifiable behaviors from theoretical interpretation.',
          },
        },
        {
          label: { uz: '3. ZBR yordami', ru: '3. Поддержка в ЗБР', en: '3. ZPD Support' },
          detail: {
            uz: 'Tamg‘a bosmasdan, bolaning ertangi imkoniyatiga mos muhit tuzish.',
            ru: 'Проектирование адресной помощи без навешивания ярлыков.',
            en: 'Tailor individualized scaffolding without stigmatizing labels.',
          },
        },
      ],
    },
  };

  const schema = schemas[topicId] ?? schemas['ilk-bolalik-psixologiyasi'];
  const activeNode = schema.nodes[step] ?? schema.nodes[0];

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          {schema.title[lang]}
        </h3>
        <button
          type="button"
          onClick={() => setStep((s) => (s + 1) % schema.nodes.length)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-800 text-white text-xs font-semibold hover:bg-teal-900 cursor-pointer"
        >
          <Play className="w-3.5 h-3.5" />
          <span>{lang === 'uz' ? 'Keyingi bosqich' : lang === 'ru' ? 'Следующий шаг' : 'Next Stage'}</span>
        </button>
      </div>

      {/* SVG Animated Progression Flow */}
      <svg viewBox="0 0 720 110" className="w-full h-auto" role="img" aria-label={schema.title[lang]}>
        {schema.nodes.map((node, i) => {
          const count = schema.nodes.length;
          const xStart = 90;
          const spacing = count > 1 ? 540 / (count - 1) : 0;
          const cx = xStart + i * spacing;
          const cy = 48;
          const isActive = i === step;

          return (
            <g key={i} className="cursor-pointer" onClick={() => setStep(i)}>
              {i < count - 1 && (
                <line
                  x1={cx + 28}
                  y1={cy}
                  x2={cx + spacing - 28}
                  y2={cy}
                  strokeWidth="2.5"
                  strokeDasharray={i < step ? 'none' : '5 5'}
                  className={
                    i < step
                      ? 'stroke-teal-700 dark:stroke-teal-400 transition-all duration-300'
                      : 'stroke-slate-300 dark:stroke-slate-700'
                  }
                />
              )}
              <circle
                cx={cx}
                cy={cy}
                r={isActive ? 26 : 21}
                className={`transition-all duration-300 ${
                  isActive
                    ? 'fill-teal-800 stroke-amber-500 dark:fill-teal-500 dark:stroke-amber-400'
                    : i < step
                    ? 'fill-emerald-700/20 stroke-emerald-700 dark:fill-emerald-500/20 dark:stroke-emerald-400'
                    : 'fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-700'
                }`}
                strokeWidth={isActive ? 3 : 1.75}
              />
              <text
                x={cx}
                y={cy + 5}
                textAnchor="middle"
                className={`text-xs font-bold font-mono-num ${
                  isActive ? 'fill-white' : 'fill-slate-800 dark:fill-slate-200'
                }`}
              >
                0{i + 1}
              </text>
              <text
                x={cx}
                y={94}
                textAnchor="middle"
                className={`text-[11px] font-semibold ${
                  isActive
                    ? 'fill-teal-900 dark:fill-teal-300'
                    : 'fill-slate-600 dark:fill-slate-400'
                }`}
              >
                {node.label[lang]}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="rounded-xl border border-teal-200 dark:border-teal-800/60 bg-teal-50/60 dark:bg-teal-950/30 p-4 text-sm text-slate-800 dark:text-slate-100">
        <span className="font-semibold text-teal-900 dark:text-teal-300">
          {activeNode.label[lang]}:{' '}
        </span>
        {activeNode.detail[lang]}
      </div>
    </div>
  );
}

/* Structured Lesson Guide (Hook, Explanation, 4+ Examples, Common Mistakes, Summary, Interactive Tasks) */
export function LessonGuideSection({ station }: { station: TopicStation }) {
  const { lang } = useCourse();
  const guide = station.lessonGuide;
  const [taskAnswers, setTaskAnswers] = useState<Record<string, number>>({});

  const headings = {
    uz: {
      hook: 'Hayotiy vaziyatdan boshlanish',
      explain: 'Sodda va aniq tushuntirish',
      examples: 'Kamida 4 ta amaliy misol',
      mistakes: 'Ko‘p uchraydigan xatolar va ilmiy haqiqat',
      summary: 'Qisqa akademik xulosa',
      tasks: 'Vaziyatli interfaol topshiriqlar',
    },
    ru: {
      hook: 'Жизненная ситуация для старта',
      explain: 'Простое и чёткое объяснение',
      examples: 'Практические примеры (4+)',
      mistakes: 'Частые ошибки и научная коррекция',
      summary: 'Краткий академический вывод',
      tasks: 'Ситуационные интерактивные задания',
    },
    en: {
      hook: 'Real-Life Situational Hook',
      explain: 'Clear Conceptual Explanation',
      examples: 'Four Concrete Developmental Examples',
      mistakes: 'Common Misconceptions & Corrections',
      summary: 'Concise Academic Summary',
      tasks: 'Interactive Situational Checkpoints',
    },
  }[lang];

  return (
    <div className="space-y-8">
      {/* Real-life Hook & Simple Explanation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/50 dark:bg-amber-950/20 p-6 space-y-2.5">
          <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 text-xs font-bold">
            <Lightbulb className="w-4 h-4" />
            <span>{headings.hook}</span>
          </div>
          <p className="text-sm sm:text-base text-slate-800 dark:text-slate-100 leading-relaxed">
            {guide.realLifeHook[lang]}
          </p>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 space-y-2.5">
          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            {headings.explain}
          </h3>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
            {guide.simpleExplanation[lang]}
          </p>
        </div>
      </div>

      {/* Animated Interactive Schema */}
      <InteractiveTopicSchema topicId={station.id} lang={lang} />

      {/* 4+ Practical Examples */}
      <section className="space-y-4">
        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          {headings.examples}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {guide.examples.map((ex, i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-5 space-y-2"
            >
              <span className="font-mono-num text-xs font-semibold text-teal-800 dark:text-teal-400">
                {ex.age}
              </span>
              <h4 className="font-semibold text-sm text-slate-900 dark:text-white">
                {ex.title[lang]}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {ex.detail[lang]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Common Mistakes */}
      <section className="space-y-4">
        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          {headings.mistakes}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {guide.commonMistakes.map((m, i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-5 space-y-3"
            >
              <div className="flex items-start gap-2 text-xs font-semibold text-amber-800 dark:text-amber-300">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{m.myth[lang]}</span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed pt-2 border-t border-slate-100 dark:border-slate-800">
                {m.correction[lang]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Situational Checkpoints */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 space-y-5">
        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          {headings.tasks}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {guide.interactiveTasks.map((task) => {
            const picked = taskAnswers[task.id];
            return (
              <div key={task.id} className="rounded-xl border border-slate-200 dark:border-slate-700 p-5 space-y-3">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {task.situation[lang]}
                </p>
                <div className="space-y-2">
                  {task.options.map((opt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setTaskAnswers((p) => ({ ...p, [task.id]: idx }))}
                      className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs transition-colors cursor-pointer ${
                        picked === idx
                          ? idx === task.correctIndex
                            ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100 font-semibold'
                            : 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100'
                          : 'border-slate-200 dark:border-slate-700 hover:border-teal-600 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {opt[lang]}
                    </button>
                  ))}
                </div>
                {picked !== undefined && (
                  <p className="text-xs text-teal-800 dark:text-teal-300 pt-1">
                    {task.explanation[lang]}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Short Summary */}
      <div className="rounded-xl border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/50 dark:bg-emerald-950/20 p-5 space-y-1">
        <p className="text-xs font-bold text-emerald-800 dark:text-emerald-400">{headings.summary}</p>
        <p className="text-sm font-medium text-slate-900 dark:text-white leading-relaxed">
          {guide.shortSummary[lang]}
        </p>
      </div>
    </div>
  );
}

/* Practice Exercise 2: Fact vs Myth Diagnostic Sorter */
export function FactOrMythPractice({ items }: { items: PracticeSortItem[] }) {
  const { lang } = useCourse();
  const [answers, setAnswers] = useState<Record<string, boolean>>({});

  const title =
    lang === 'uz'
      ? '2-topshiriq: Ilmiy fakt yoki xato qarash? (Tahliliy tekshiruv)'
      : lang === 'ru'
      ? 'Задание 2: Научный факт или заблуждение? (Аналитическая проверка)'
      : 'Exercise 2: Scientific Fact or Misconception? (Diagnostic Check)';

  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 sm:p-8 space-y-5">
      <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
        {title}
      </h2>

      <div className="space-y-4">
        {items.map((item) => {
          const picked = answers[item.id];
          const answered = picked !== undefined;
          const isCorrect = answered && picked === item.isTrue;

          return (
            <div
              key={item.id}
              className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 sm:p-5 space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-sm font-medium text-slate-900 dark:text-white">
                  {item.statement[lang]}
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setAnswers((a) => ({ ...a, [item.id]: true }))}
                    className={`px-3.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                      picked === true
                        ? 'bg-teal-800 text-white border-teal-800'
                        : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {lang === 'uz' ? 'To‘g‘ri' : lang === 'ru' ? 'Верно' : 'True'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setAnswers((a) => ({ ...a, [item.id]: false }))}
                    className={`px-3.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                      picked === false
                        ? 'bg-amber-700 text-white border-amber-700'
                        : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {lang === 'uz' ? 'Xato' : lang === 'ru' ? 'Неверно' : 'False'}
                  </button>
                </div>
              </div>

              {answered && (
                <div className="flex items-start gap-2 text-xs pt-2 border-t border-slate-100 dark:border-slate-800">
                  {isCorrect ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  )}
                  <span className="text-slate-700 dark:text-slate-300">{item.explanation[lang]}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
