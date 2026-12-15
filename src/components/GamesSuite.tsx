import React, { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { useCourse } from '../context/CourseContext';
import type { BloomLevel, Language, LocalizedText, SphereType } from '../types/course';

export type GameKey = 'memory' | 'sorter' | 'crisis' | 'bloom';

/* ---------------- 1. 3D PEDAGOGICAL CARD DUET ---------------- */
interface MemoryCardItem {
  uid: string;
  pairId: string;
  side: 'theorist' | 'concept';
  text: LocalizedText;
}

const MEMORY_PAIRS: { id: string; theorist: LocalizedText; concept: LocalizedText }[] = [
  {
    id: 'vygotsky',
    theorist: { uz: 'L. S. Vigotskiy', ru: 'Л. С. Выготский', en: 'L. S. Vygotsky' },
    concept: {
      uz: 'Yaqin rivojlanish zonasi (ZBR) & 3 yosh inqirozi',
      ru: 'Зона ближайшего развития (ЗБР) и кризис 3 лет',
      en: 'Zone of Proximal Development & Age 3 Crisis',
    },
  },
  {
    id: 'elkonin',
    theorist: { uz: 'D. B. Elkonin', ru: 'Д. Б. Эльконин', en: 'D. B. Elkonin' },
    concept: {
      uz: '1–3 yoshda predmetli-qurolli yetakchi faoliyat',
      ru: 'Ведущая предметно-орудийная деятельность (1–3 года)',
      en: 'Object-Tool Leading Activity (Ages 1–3)',
    },
  },
  {
    id: 'erikson',
    theorist: { uz: 'E. H. Erikson', ru: 'Э. Эриксон', en: 'E. H. Erikson' },
    concept: {
      uz: 'Avtonomiya va uyat/shubha bosqichi',
      ru: 'Стадия «Автономия против стыда и сомнения»',
      en: 'Autonomy vs. Shame and Doubt Stage',
    },
  },
  {
    id: 'piaget',
    theorist: { uz: 'J. Piaje', ru: 'Ж. Пиаже', en: 'J. Piaget' },
    concept: {
      uz: 'Sensoromotor intellektdan ramziy fikrga o‘tish',
      ru: 'Переход от сенсомоторики к символической функции',
      en: 'Sensorimotor to Symbolic Representation Shift',
    },
  },
  {
    id: 'bowlby',
    theorist: { uz: 'J. Boulbi', ru: 'Дж. Боулби', en: 'J. Bowlby' },
    concept: {
      uz: 'Xavfsiz bog‘lanish va emotsional tayanch baza',
      ru: 'Надёжная привязанность и эмоциональная база',
      en: 'Secure Attachment & Emotional Base',
    },
  },
  {
    id: 'lisina',
    theorist: { uz: 'M. I. Lisina', ru: 'М. И. Лисина', en: 'M. I. Lisina' },
    concept: {
      uz: 'Kattalar bilan vaziyatli-ishbilarmonlik muloqoti',
      ru: 'Ситуативно-деловое общение со взрослым',
      en: 'Situational-Practical Adult Communication',
    },
  },
];

function shuffleCards(seed: number): MemoryCardItem[] {
  const raw: MemoryCardItem[] = MEMORY_PAIRS.flatMap((pair) => [
    { uid: `${pair.id}-a-${seed}`, pairId: pair.id, side: 'theorist', text: pair.theorist },
    { uid: `${pair.id}-b-${seed}`, pairId: pair.id, side: 'concept', text: pair.concept },
  ]);
  const arr = [...raw];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function MemoryMatchGame() {
  const { lang, t, saveGameScore, triggerConfetti } = useCourse();
  const [seed, setSeed] = useState(1);
  const cards = useMemo(() => shuffleCards(seed), [seed]);
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  const handleFlip = (card: MemoryCardItem) => {
    if (locked || flippedIds.includes(card.uid) || matchedPairs.includes(card.pairId)) return;

    const nextFlipped = [...flippedIds, card.uid];
    setFlippedIds(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [firstUid, secondUid] = nextFlipped;
      const first = cards.find((c) => c.uid === firstUid);
      const second = cards.find((c) => c.uid === secondUid);

      if (first && second && first.pairId === second.pairId) {
        const nextMatched = [...matchedPairs, first.pairId];
        setMatchedPairs(nextMatched);
        setFlippedIds([]);
        if (nextMatched.length === MEMORY_PAIRS.length) {
          const finalScore = Math.max(40, 120 - (moves + 1 - MEMORY_PAIRS.length) * 8);
          saveGameScore('memory', finalScore);
          triggerConfetti();
        }
      } else {
        setLocked(true);
        setTimeout(() => {
          setFlippedIds([]);
          setLocked(false);
        }, 750);
      }
    }
  };

  const restart = () => {
    setSeed((s) => s + 1);
    setFlippedIds([]);
    setMatchedPairs([]);
    setMoves(0);
    setLocked(false);
  };

  const isDone = matchedPairs.length === MEMORY_PAIRS.length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4 text-xs">
          <span className="font-mono-num font-semibold text-teal-800 dark:text-teal-400">
            {matchedPairs.length}/{MEMORY_PAIRS.length}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-num text-slate-600 dark:text-slate-300">
            {t.arena.movesLabel}: {moves}
          </span>
        </div>
        <button
          type="button"
          onClick={restart}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{t.arena.resetGame}</span>
        </button>
      </div>

      {isDone && (
        <div className="rounded-xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 p-4 flex items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-2 font-semibold text-emerald-900 dark:text-emerald-200">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>
              {lang === 'uz'
                ? `Barcha 6 nazariy juftlik ${moves} urinishda topildi!`
                : lang === 'ru'
                ? `Все 6 теоретических пар найдены за ${moves} ходов!`
                : `All 6 theorist-concept pairs matched in ${moves} attempts!`}
            </span>
          </div>
          <span className="font-mono-num font-bold text-amber-700 dark:text-amber-400">
            +{Math.max(40, 120 - (moves - MEMORY_PAIRS.length) * 8)} {t.arena.scoreLabel}
          </span>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
        {cards.map((card) => {
          const isFlipped = flippedIds.includes(card.uid) || matchedPairs.includes(card.pairId);
          const isMatched = matchedPairs.includes(card.pairId);

          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleFlip(card)}
              className="perspective-1000 h-28 sm:h-32 w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500 rounded-xl"
            >
              <div
                className={`relative w-full h-full transition-transform duration-300 preserve-3d ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* Card Front (Hidden State) */}
                <div className="absolute inset-0 backface-hidden rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#141E28] flex flex-col items-center justify-center p-3 hover:border-teal-600 dark:hover:border-teal-400">
                  <span className="font-display text-lg font-bold text-teal-800 dark:text-teal-400">
                    1–3
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                    {lang === 'uz' ? 'Ochish' : lang === 'ru' ? 'Открыть' : 'Flip'}
                  </span>
                </div>

                {/* Card Back (Revealed State) */}
                <div
                  className={`absolute inset-0 backface-hidden rotate-y-180 rounded-xl border p-3 flex flex-col justify-center ${
                    isMatched
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100'
                      : 'border-teal-700 bg-teal-50 dark:bg-teal-950/60 text-slate-900 dark:text-white'
                  }`}
                >
                  <span className="text-[10px] font-mono-num uppercase tracking-wide text-teal-800 dark:text-teal-300 mb-1">
                    {card.side === 'theorist'
                      ? lang === 'uz'
                        ? 'Olim'
                        : lang === 'ru'
                        ? 'Учёный'
                        : 'Theorist'
                      : lang === 'uz'
                      ? 'Konsepsiya'
                      : lang === 'ru'
                      ? 'Концепция'
                      : 'Concept'}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold leading-snug">
                    {card.text[lang]}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- 2. AGES 1-3 SPHERE & MILESTONE SORTER ---------------- */
const MILESTONE_ITEMS: {
  id: string;
  sphere: SphereType;
  age: string;
  text: LocalizedText;
  rationale: LocalizedText;
}[] = [
  {
    id: 'm1',
    sphere: 'cognitive',
    age: '1,5–2 y',
    text: {
      uz: '«Bu nima?» savollari va lug‘atning 300+ so‘zgacha keskin ortishi',
      ru: 'Вопросы «Что это?» и скачок словаря до 300+ слов',
      en: '"What is that?" questions and vocabulary surge past 300 words',
    },
    rationale: {
      uz: 'Bilish sohasi: idrok va nutqning tizimli birlashuvi.',
      ru: 'Познавательная сфера: системное соединение восприятия и речи.',
      en: 'Cognitive sphere: systematic integration of perception and naming.',
    },
  },
  {
    id: 'm2',
    sphere: 'personal',
    age: '2,5–3 y',
    text: {
      uz: '«Men o‘zim!» talabi va kattalarning yordamini keskin rad etish (negativizm)',
      ru: 'Требование «Я сам!» и резкий отказ от помощи взрослого (негативизм)',
      en: '"I myself!" insistence and resisting adult assistance (negativism)',
    },
    rationale: {
      uz: 'Shaxsiy soha: «Men» chegaralari va Erikson avtonomiyasi.',
      ru: 'Личностная сфера: границы «Я» и автономия по Эриксону.',
      en: 'Personal sphere: emerging self-boundaries and Eriksonian autonomy.',
    },
  },
  {
    id: 'm3',
    sphere: 'emotional',
    age: '1–2 y',
    text: {
      uz: 'Yig‘layotgan tengdoshiga o‘z o‘yinchog‘ini olib kelib ovutishga urinish',
      ru: 'Попытка утешить плачущего сверстника, протягивая ему игрушку',
      en: 'Offering a comfort toy to a crying peer',
    },
    rationale: {
      uz: 'Emotsional soha: ilk empatiya va prosotsial hamdardlik.',
      ru: 'Эмоциональная сфера: ранняя эмпатия и сопереживание.',
      en: 'Emotional sphere: instrumental empathy and prosocial attunement.',
    },
  },
  {
    id: 'm4',
    sphere: 'cognitive',
    age: '1–2 y',
    text: {
      uz: 'Tayoqcha yordamida uzoqdagi koptokni o‘ziga tortib olish (ko‘rgazmali-harakatli tafakkur)',
      ru: 'Доставание далёкого мяча палочкой (наглядно-действенное мышление)',
      en: 'Using a stick to pull a distant ball closer (visual-action thinking)',
    },
    rationale: {
      uz: 'Bilish sohasi: qurolli vosita orqali amaliy masala yechimi.',
      ru: 'Познавательная сфера: решение практической задачи орудием.',
      en: 'Cognitive sphere: tool-mediated practical problem solving.',
    },
  },
  {
    id: 'm5',
    sphere: 'emotional',
    age: '1–3 y',
    text: {
      uz: 'Notanish xonada onaga qarab «xavfsiz baza» signalini tekshirish',
      ru: 'Проверка взглядом «надёжной базы» мамы в незнакомой комнате',
      en: 'Social referencing back to caregiver as a "secure base" in new rooms',
    },
    rationale: {
      uz: 'Emotsional soha: Boulbi va Eynsvortning xavfsiz bog‘lanish mexanizmi.',
      ru: 'Эмоциональная сфера: механизм привязанности Боулби — Эйнсворт.',
      en: 'Emotional sphere: Bowlby & Ainsworth secure attachment referencing.',
    },
  },
  {
    id: 'm6',
    sphere: 'personal',
    age: '2–3 y',
    text: {
      uz: 'Ko‘zguda o‘zini tanib, «Bu men!» deb ko‘rsatish va shaxsiy olmoshni ishlatish',
      ru: 'Узнавание себя в зеркале и переход к местоимению «Я»',
      en: 'Mirror self-recognition and consistent use of "I" / "mine"',
    },
    rationale: {
      uz: 'Shaxsiy soha: o‘z-o‘zini anglash va Men-konsepsiya kurtaklari.',
      ru: 'Личностная сфера: самосознание и зачатки Я-концепции.',
      en: 'Personal sphere: self-awareness and foundational self-concept.',
    },
  },
];

export function MilestoneSorterGame() {
  const { lang, t, saveGameScore, triggerConfetti } = useCourse();
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<{ correct: boolean; text: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const current = MILESTONE_ITEMS[index];

  const sphereButtons: { key: SphereType; label: LocalizedText }[] = [
    { key: 'cognitive', label: { uz: 'Bilish sohasi', ru: 'Познавательная сфера', en: 'Cognitive Sphere' } },
    { key: 'personal', label: { uz: 'Shaxsiy soha', ru: 'Личностная сфера', en: 'Personal Sphere' } },
    { key: 'emotional', label: { uz: 'Emotsional soha', ru: 'Эмоциональная сфера', en: 'Emotional Sphere' } },
  ];

  const handleChoose = (sphere: SphereType) => {
    if (feedback || finished) return;
    const isCorrect = sphere === current.sphere;
    const nextScore = isCorrect ? score + 20 : score;
    setScore(nextScore);
    setFeedback({
      correct: isCorrect,
      text: current.rationale[lang],
    });
  };

  const handleNext = () => {
    setFeedback(null);
    if (index + 1 < MILESTONE_ITEMS.length) {
      setIndex((i) => i + 1);
    } else {
      setFinished(true);
      saveGameScore('sorter', score);
      if (score >= 80) triggerConfetti();
    }
  };

  const reset = () => {
    setIndex(0);
    setScore(0);
    setFeedback(null);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#141E28] p-6 text-center space-y-4">
        <p className="text-xs font-semibold text-teal-800 dark:text-teal-400">
          {t.arena.games.sorterTitle}
        </p>
        <p className="font-display text-3xl font-bold font-mono-num text-slate-900 dark:text-white">
          {score} / {MILESTONE_ITEMS.length * 20}
        </p>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-800 text-white text-xs font-semibold hover:bg-teal-900 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{t.arena.resetGame}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono-num">
        <span>
          {index + 1} / {MILESTONE_ITEMS.length}
        </span>
        <span className="font-semibold text-amber-700 dark:text-amber-400">
          {t.arena.scoreLabel}: {score}
        </span>
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#141E28] p-6 space-y-5">
        <div className="space-y-1">
          <span className="font-mono-num text-xs text-teal-800 dark:text-teal-400 font-semibold">
            {current.age}
          </span>
          <h4 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
            {current.text[lang]}
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {sphereButtons.map((btn) => (
            <button
              key={btn.key}
              type="button"
              disabled={Boolean(feedback)}
              onClick={() => handleChoose(btn.key)}
              className={`px-4 py-3 rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${
                feedback && btn.key === current.sphere
                  ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:border-teal-600 text-slate-800 dark:text-slate-100'
              }`}
            >
              {btn.label[lang]}
            </button>
          ))}
        </div>

        {feedback && (
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2 text-xs sm:text-sm">
              {feedback.correct ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              )}
              <span className="text-slate-700 dark:text-slate-200">{feedback.text}</span>
            </div>
            <button
              type="button"
              onClick={handleNext}
              className="px-4 py-2 rounded-lg bg-teal-800 text-white text-xs font-semibold hover:bg-teal-900 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {index + 1 < MILESTONE_ITEMS.length ? t.topic.test.nextQuestion : t.topic.test.finishQuiz}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- 3. AGE 3 CRISIS ("I MYSELF!") SIMULATOR ---------------- */
const CRISIS_SCENES: {
  id: string;
  prompt: LocalizedText;
  choices: {
    label: LocalizedText;
    points: number;
    childReaction: LocalizedText;
  }[];
}[] = [
  {
    id: 'cr-1',
    prompt: {
      uz: '2 yoshu 9 oylik Laylo qishki kurtkasining zamogini o‘zi qadamoqchi, lekin u chiqib ketmayapti. Barcha bolalar eshik oldida kutyapti.',
      ru: 'Лайло (2 г. 9 мес.) пытается сама застегнуть молнию куртки, но замок заедает. Группа ждёт у двери.',
      en: 'Laylo (2y 9m) struggles to zip her winter coat while the class waits by the door.',
    },
    choices: [
      {
        label: {
          uz: '«Sen hali kichkinasan, men qadayman» deb qo‘lidan tortib olish',
          ru: '«Ты ещё маленькая, дай я сама» — забрать и застегнуть',
          en: '"You’re too little, let me do it" and take over completely',
        },
        points: 0,
        childReaction: {
          uz: 'Natija: Laylo kurtkani yechib tashladi va polga yotib yig‘ladi (Negativizm avj oldi).',
          ru: 'Реакция: Лайло стянула куртку и упала на пол с плачем (вспышка негативизма).',
          en: 'Outcome: Laylo rips the coat off and drops to the floor crying (negativism triggered).',
        },
      },
      {
        label: {
          uz: '«Pastini men ushlab turaman, yuqoriga sen tortasan — birga!» (ZBR hamkorlik)',
          ru: '«Я придержу низ замка, а ты потянешь вверх — вместе!» (ЗБР)',
          en: '"I’ll hold the bottom pin, and you pull the zipper up—teamwork!" (ZPD)',
        },
        points: 35,
        childReaction: {
          uz: 'Natija: Laylo zamokni o‘zi yuqoriga tortdi va «Men qildim!» deb faxr bilan jilmaydi.',
          ru: 'Реакция: Девочка сама дотянула молнию и с гордостью улыбнулась: «Я сама!»',
          en: 'Outcome: Laylo zips it up successfully and beams with pride: "I did it!"',
        },
      },
    ],
  },
  {
    id: 'cr-2',
    prompt: {
      uz: '2,5 yoshli Jasur tushki uyqudan keyin oq paypog‘ini emas, ko‘k paypog‘ini kiyishni talab qilib oyoq tirab turib oldi.',
      ru: 'Джасур (2,5 года) после тихого часа наотрез отказывается от белых носков и требует синие.',
      en: 'Jasur (2.5y) refuses white socks after naptime and insists loudly on wearing blue socks.',
    },
    choices: [
      {
        label: {
          uz: 'Avtonomiyani hurmat qilib, xavfsiz chegarada istagan rangini kiyishga ruxsat berish',
          ru: 'Уважить выбор в безопасных границах и разрешить надеть синие носки',
          en: 'Honor harmless personal agency and allow the blue socks',
        },
        points: 35,
        childReaction: {
          uz: 'Natija: Mojaro 10 soniyada tugadi; Jasur boshqa kiyimlarini ham xotirjam kiydi.',
          ru: 'Реакция: Конфликт исчерпан за 10 секунд; Джасур спокойно оделся сам.',
          en: 'Outcome: Conflict dissolves in seconds; Jasur dresses calmly without further resistance.',
        },
      },
      {
        label: {
          uz: '«Rejimda oq yozilgan, gap qaytarma!» deb majburan kiydirish',
          ru: '«Положено белые, не спорь!» — надеть силой',
          en: '"White is the rule, stop arguing!" and force them on',
        },
        points: 5,
        childReaction: {
          uz: 'Natija: Jasur 15 daqiqa davomida har bir keyingi taklifga «Yo‘q!» deb qarshi chiqdi.',
          ru: 'Реакция: Весь последующий полдник сопровождался протестами и слезами.',
          en: 'Outcome: Jasur escalates into 15 minutes of generalized defiance during snack.',
        },
      },
    ],
  },
  {
    id: 'cr-3',
    prompt: {
      uz: '2 yoshu 10 oylik Dilnoza rasm chizish vaqtida flomaster bilan stol ustiga chiza boshladi.',
      ru: 'Дилноза (2 г. 10 мес.) начала рисовать фломастером прямо по крышке стола.',
      en: 'Dilnoza (2y 10m) begins scribbling with a marker directly across the table surface.',
    },
    choices: [
      {
        label: {
          uz: 'Qo‘lini muloyim to‘xtatib: «Flomaster qog‘ozga chizadi. Mana katta qog‘oz, keling birga stolni artamiz»',
          ru: 'Мягко остановить руку: «Фломастер рисует на бумаге. Вот лист, а стол вместе протрём»',
          en: 'Gently pause her hand: "Markers draw on paper. Here’s a big sheet, let’s wipe the table together"',
        },
        points: 30,
        childReaction: {
          uz: 'Natija: Chegara aniq qo‘yildi, shu bilan birga shaxsiy qadr-qimmat saqlandi va qog‘ozga o‘tdi.',
          ru: 'Реакция: Граница обозначена спокойно, достоинство сохранено, ребёнок перешёл на лист.',
          en: 'Outcome: Boundary held calmly without shame; Dilnoza transitions smoothly to paper.',
        },
      },
      {
        label: {
          uz: 'Flomasterni tortib olib, «Yomon qiz ekansan!» deb uyaltirish',
          ru: 'Вырвать фломастер и пристыдить: «Плохая девочка!»',
          en: 'Snatch the marker and shame her: "You are a bad girl!"',
        },
        points: 0,
        childReaction: {
          uz: 'Natija: Erikson bo‘yicha shubha/uyat hissi va yig‘i reaksiyasi yuzaga keldi.',
          ru: 'Реакция: Формируется чувство стыда (по Эриксону) и обида на воспитателя.',
          en: 'Outcome: Induces Eriksonian shame and distress rather than rule internalization.',
        },
      },
    ],
  },
];

export function CrisisSimulatorGame() {
  const { lang, t, saveGameScore, triggerConfetti } = useCourse();
  const [step, setStep] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  const scene = CRISIS_SCENES[step];

  const choose = (idx: number) => {
    if (selectedChoice !== null) return;
    setSelectedChoice(idx);
    setTotalPoints((p) => p + scene.choices[idx].points);
  };

  const next = () => {
    setSelectedChoice(null);
    if (step + 1 < CRISIS_SCENES.length) {
      setStep((s) => s + 1);
    } else {
      setDone(true);
      saveGameScore('crisis', totalPoints);
      if (totalPoints >= 70) triggerConfetti();
    }
  };

  const reset = () => {
    setStep(0);
    setTotalPoints(0);
    setSelectedChoice(null);
    setDone(false);
  };

  if (done) {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#141E28] p-6 text-center space-y-4">
        <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
          {t.arena.games.crisisTitle}
        </p>
        <p className="font-display text-3xl font-bold font-mono-num text-slate-900 dark:text-white">
          {totalPoints} / 100
        </p>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-800 text-white text-xs font-semibold hover:bg-teal-900 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{t.arena.resetGame}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-xs font-mono-num text-slate-500 dark:text-slate-400">
        <span>
          {step + 1} / {CRISIS_SCENES.length}
        </span>
        <span className="font-semibold text-amber-700 dark:text-amber-400">
          {t.arena.scoreLabel}: {totalPoints}
        </span>
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#141E28] p-6 space-y-4">
        <p className="text-base font-medium text-slate-900 dark:text-white leading-relaxed">
          {scene.prompt[lang]}
        </p>

        <div className="space-y-2.5">
          {scene.choices.map((ch, idx) => (
            <button
              key={idx}
              type="button"
              disabled={selectedChoice !== null}
              onClick={() => choose(idx)}
              className={`w-full text-left p-4 rounded-xl border text-sm transition-colors cursor-pointer ${
                selectedChoice === idx
                  ? ch.points >= 25
                    ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100'
                    : 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100'
                  : 'border-slate-200 dark:border-slate-700 hover:border-teal-600 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100'
              }`}
            >
              {ch.label[lang]}
            </button>
          ))}
        </div>

        {selectedChoice !== null && (
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
              {scene.choices[selectedChoice].childReaction[lang]}
            </p>
            <button
              type="button"
              onClick={next}
              className="px-4 py-2 rounded-lg bg-teal-800 text-white text-xs font-semibold hover:bg-teal-900 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {step + 1 < CRISIS_SCENES.length ? t.topic.test.nextQuestion : t.topic.test.finishQuiz}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- 4. BLOOM TAXONOMY SPRINT ---------------- */
const BLOOM_PROMPTS: {
  prompt: LocalizedText;
  level: BloomLevel;
}[] = [
  {
    prompt: {
      uz: '2 yoshli bolaning negativizmi bilan oddiy charchoq yig‘isini qanday belgilar asosida farqlaysiz?',
      ru: 'По каким признакам вы разграничите негативизм 2-летнего ребёнка и плач от усталости?',
      en: 'By what observable criteria do you differentiate 2-year-old negativism from fatigue crying?',
    },
    level: 'analyze',
  },
  {
    prompt: {
      uz: 'Amaliyotchi talabaning «Bola yig‘lamayapti, demak to‘liq moslashdi» degan xulosasini ilmiy asoslab tanqid qiling.',
      ru: 'Критически оцените вывод практиканта: «Ребёнок не плачет — значит, адаптация завершена».',
      en: 'Critically evaluate the trainee’s claim: "Because the toddler isn’t crying, adaptation is complete."',
    },
    level: 'evaluate',
  },
  {
    prompt: {
      uz: '1,5 yoshli bolalarda nutqni faollashtirish uchun 10 daqiqalik predmetli hamkorlik ssenariysini ishlab chiqing.',
      ru: 'Разработайте 10-минутный сценарий предметного сотрудничества для стимуляции речи в 1,5 года.',
      en: 'Design a 10-minute object-collaboration script to trigger expressive speech at 18 months.',
    },
    level: 'create',
  },
  {
    prompt: {
      uz: 'Predmetning fizik xususiyati (yumshoq/qattiq) bilan uning ijtimoiy-madaniy qurol vazifasini solishtiring.',
      ru: 'Сопоставьте физические свойства предмета и его общественно-орудийную функцию.',
      en: 'Contrast an object’s physical traits with its culturally prescribed tool function.',
    },
    level: 'analyze',
  },
  {
    prompt: {
      uz: 'Ilk yosh guruhi uchun mo‘ljallangan yangi mobil o‘yinchoq yoki sorterning pedagogik samaradorligini mezonlar bo‘yicha baholang.',
      ru: 'Оцените по научным критериям педагогическую эффективность нового сортера для ясельной группы.',
      en: 'Judge the pedagogical validity of a new toddler shape sorter against sensory standards.',
    },
    level: 'evaluate',
  },
];

export function BloomSprintGame() {
  const { lang, t, saveGameScore, triggerConfetti } = useCourse();
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<BloomLevel | null>(null);
  const [done, setDone] = useState(false);

  const item = BLOOM_PROMPTS[idx];

  const handlePick = (lvl: BloomLevel) => {
    if (picked) return;
    setPicked(lvl);
    if (lvl === item.level) {
      setScore((s) => s + 20);
    }
  };

  const next = () => {
    setPicked(null);
    if (idx + 1 < BLOOM_PROMPTS.length) {
      setIdx((i) => i + 1);
    } else {
      setDone(true);
      saveGameScore('bloom', score);
      if (score >= 60) triggerConfetti();
    }
  };

  const reset = () => {
    setIdx(0);
    setScore(0);
    setPicked(null);
    setDone(false);
  };

  if (done) {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#141E28] p-6 text-center space-y-4">
        <p className="text-xs font-semibold text-teal-800 dark:text-teal-400">
          {t.arena.games.bloomTitle}
        </p>
        <p className="font-display text-3xl font-bold font-mono-num text-slate-900 dark:text-white">
          {score} / {BLOOM_PROMPTS.length * 20}
        </p>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-800 text-white text-xs font-semibold hover:bg-teal-900 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{t.arena.resetGame}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-xs font-mono-num text-slate-500 dark:text-slate-400">
        <span>
          {idx + 1} / {BLOOM_PROMPTS.length}
        </span>
        <span className="font-semibold text-amber-700 dark:text-amber-400">
          {t.arena.scoreLabel}: {score}
        </span>
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#141E28] p-6 space-y-4">
        <p className="text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
          {item.prompt[lang]}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {(['analyze', 'evaluate', 'create'] as BloomLevel[]).map((lvl) => (
            <button
              key={lvl}
              type="button"
              disabled={Boolean(picked)}
              onClick={() => handlePick(lvl)}
              className={`px-4 py-3 rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${
                picked && lvl === item.level
                  ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200'
                  : picked === lvl
                  ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:border-teal-600 text-slate-800 dark:text-slate-100'
              }`}
            >
              {t.topic.practice.bloomBadge[lvl]}
            </button>
          ))}
        </div>

        {picked && (
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              {picked === item.level ? t.topic.test.correctLabel : t.topic.practice.bloomBadge[item.level]}
            </span>
            <button
              type="button"
              onClick={next}
              className="px-4 py-2 rounded-lg bg-teal-800 text-white text-xs font-semibold hover:bg-teal-900 cursor-pointer"
            >
              {idx + 1 < BLOOM_PROMPTS.length ? t.topic.test.nextQuestion : t.topic.test.finishQuiz}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
