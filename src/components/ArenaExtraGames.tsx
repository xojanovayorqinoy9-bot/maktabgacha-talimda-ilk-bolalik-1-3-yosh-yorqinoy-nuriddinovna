import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Flag,
  Search,
  Shield,
  Swords,
  Trophy,
} from 'lucide-react';
import { useCourse } from '../context/CourseContext';
import type { LocalizedText, MistakeRecord, QuizQuestion } from '../types/course';
import { GameShell, MistakeAnalysisPanel, type PlayMode } from './GameShell';
import { playGameSound } from '../utils/sound';

function shuffleList<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/* ============================================================================
   1. BOSS JANGI (Mixed topics, team/solo defeats "Pedagogik Miflar Bossi")
   ============================================================================ */
export function BossBattleGame() {
  const { lang, allQuestions, muted, saveGameScore, triggerConfetti } = useCourse();
  const [mode, setMode] = useState<PlayMode>('team');
  const [seed, setSeed] = useState(1);
  const questions = useMemo(() => shuffleList(allQuestions).slice(0, 10), [allQuestions, seed]);

  const [idx, setIdx] = useState(0);
  const [bossHp, setBossHp] = useState(100);
  const [heroHp, setHeroHp] = useState(100);
  const [score, setScore] = useState(0);
  const [teamTurn, setTeamTurn] = useState<1 | 2>(1);
  const [mistakes, setMistakes] = useState<MistakeRecord[]>([]);
  const [elapsed, setElapsed] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  const isFinished = bossHp <= 0 || heroHp <= 0 || idx >= questions.length;

  useEffect(() => {
    if (isFinished) return;
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(t);
  }, [isFinished]);

  const restart = () => {
    setSeed((s) => s + 1);
    setIdx(0);
    setBossHp(100);
    setHeroHp(100);
    setScore(0);
    setTeamTurn(1);
    setMistakes([]);
    setElapsed(0);
    setPicked(null);
  };

  const q = questions[idx];

  const handleAnswer = (optIdx: number) => {
    if (picked !== null || !q || isFinished) return;
    setPicked(optIdx);
    const correct = optIdx === q.correctIndex;

    let nextBoss = bossHp;
    let nextHero = heroHp;
    let nextScore = score;

    if (correct) {
      playGameSound('correct', muted);
      nextBoss = Math.max(0, bossHp - 20);
      nextScore = score + 50;
      setBossHp(nextBoss);
      setScore(nextScore);
      if (nextBoss <= 0) {
        playGameSound('win', muted);
        saveGameScore('boss_battle', nextScore + nextHero);
        triggerConfetti();
      }
    } else {
      playGameSound('wrong', muted);
      nextHero = Math.max(0, heroHp - 25);
      setHeroHp(nextHero);
      setMistakes((m) => [
        ...m,
        {
          actor: mode === 'team' ? `Jamoa ${teamTurn}` : undefined,
          question: q.question[lang],
          chosen: q.options[optIdx]?.[lang] ?? '—',
          correct: q.options[q.correctIndex]?.[lang] ?? '—',
          explanation: q.explanation[lang],
        },
      ]);
      if (nextHero <= 0) {
        saveGameScore('boss_battle', nextScore);
      }
    }

    setTimeout(() => {
      setPicked(null);
      setIdx((i) => {
        const nextI = i + 1;
        if (nextI >= questions.length && nextBoss > 0 && nextHero > 0) {
          saveGameScore('boss_battle', nextScore);
        }
        return nextI;
      });
      if (mode === 'team') setTeamTurn((t) => (t === 1 ? 2 : 1));
    }, 850);
  };

  const title = lang === 'uz' ? 'Boss jangi: Miflar qiroli' : lang === 'ru' ? 'Битва с боссом: Король мифов' : 'Boss Battle: King of Myths';
  const intro =
    lang === 'uz'
      ? 'Barcha 4 mavzudan aralash savollar orqali «Ilk bolalik miflari» bossining kuchini tugating!'
      : lang === 'ru'
      ? 'Одолейте босса «Мифы раннего детства», отвечая на вопросы из всех 4 тем!'
      : 'Defeat the "Toddlerhood Myths" Boss together using mixed questions from all 4 topics!';

  return (
    <GameShell
      title={title}
      scenarioIntro={intro}
      rules={[
        'Har bir to‘g‘ri javob Boss jonidan 20% kamaytiradi (+50 ball).',
        'Xato javob jamoa/o‘yinchi jonidan 25% olib tashlaydi.',
        'Jamoaviy rejimda 1- va 2-jamoa navbatma-navbat hujum qiladi.',
      ]}
      mode={mode}
      onModeChange={(m) => {
        setMode(m);
        restart();
      }}
      scoreDisplay={`${score} ball`}
      timerSeconds={elapsed}
      onRestart={restart}
    >
      {/* Health Bars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 p-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300">
              <Shield className="w-4 h-4" />
              {mode === 'team' ? `Jamoa (Navbat: #${teamTurn})` : 'Talaba Qahramon'}
            </span>
            <span className="font-mono-num">{heroHp}%</span>
          </div>
          <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div className="h-full bg-emerald-600 transition-all duration-300" style={{ width: `${heroHp}%` }} />
          </div>
        </div>

        <div className="rounded-xl border border-amber-200 dark:border-amber-800 p-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 text-amber-800 dark:text-amber-300">
              <Swords className="w-4 h-4" />
              «Ilk bolalik miflari» Bossi
            </span>
            <span className="font-mono-num">{bossHp}%</span>
          </div>
          <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div className="h-full bg-amber-600 transition-all duration-300" style={{ width: `${bossHp}%` }} />
          </div>
        </div>
      </div>

      {isFinished ? (
        <div className="space-y-5">
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 p-6 text-center space-y-2">
            <Trophy className="w-8 h-8 text-amber-500 mx-auto" />
            <p className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              {bossHp <= 0
                ? lang === 'uz'
                  ? 'Boss mag‘lub etildi! G‘alaba!'
                  : lang === 'ru'
                  ? 'Босс побеждён!'
                  : 'Boss Defeated!'
                : lang === 'uz'
                ? 'Jang yakunlandi!'
                : lang === 'ru'
                ? 'Битва завершена!'
                : 'Battle Ended!'}
            </p>
            <p className="font-mono-num text-sm text-teal-800 dark:text-teal-400">
              {score} ball
            </p>
          </div>
          <MistakeAnalysisPanel mistakes={mistakes} />
        </div>
      ) : (
        q && (
          <div className="space-y-4">
            <p className="text-xs font-mono-num text-slate-500 dark:text-slate-400">
              {idx + 1} / {questions.length}
            </p>
            <p className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white">
              {q.question[lang]}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {q.options.map((opt, oIdx) => (
                <button
                  key={oIdx}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => handleAnswer(oIdx)}
                  className={`text-left p-4 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                    picked !== null && oIdx === q.correctIndex
                      ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50'
                      : picked === oIdx
                      ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40'
                      : 'border-slate-200 dark:border-slate-700 hover:border-teal-600 bg-slate-50/70 dark:bg-slate-900/40'
                  }`}
                >
                  {opt[lang]}
                </button>
              ))}
            </div>
          </div>
        )
      )}
    </GameShell>
  );
}

/* ============================================================================
   2. OMAD G'ILDIRAGI (Spinning Wheel -> Points/Bonus -> Bank Question)
   ============================================================================ */
const WHEEL_SEGMENTS = [
  { label: '+100', pts: 100, mult: 1, color: '#0F5C6E' },
  { label: '2x Bonus', pts: 150, mult: 2, color: '#D97706' },
  { label: '+200', pts: 200, mult: 1, color: '#1E6B52' },
  { label: '+300', pts: 300, mult: 1, color: '#0F5C6E' },
  { label: '+150', pts: 150, mult: 1, color: '#B45309' },
  { label: '+500', pts: 500, mult: 1, color: '#15803D' },
];

export function WheelOfFortuneGame() {
  const { lang, allQuestions, muted, saveGameScore, triggerConfetti } = useCourse();
  const [mode, setMode] = useState<PlayMode>('team');
  const [seed, setSeed] = useState(1);
  const questions = useMemo(() => shuffleList(allQuestions).slice(0, 6), [allQuestions, seed]);

  const [round, setRound] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [activeSegment, setActiveSegment] = useState<(typeof WHEEL_SEGMENTS)[number] | null>(null);
  const [scores, setScores] = useState<[number, number]>([0, 0]);
  const [turn, setTurn] = useState<0 | 1>(0);
  const [mistakes, setMistakes] = useState<MistakeRecord[]>([]);
  const [elapsed, setElapsed] = useState(0);

  const done = round >= questions.length;

  useEffect(() => {
    if (done) return;
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(t);
  }, [done]);

  const restart = () => {
    setSeed((s) => s + 1);
    setRound(0);
    setRotation(0);
    setSpinning(false);
    setActiveSegment(null);
    setScores([0, 0]);
    setTurn(0);
    setMistakes([]);
    setElapsed(0);
  };

  const spinWheel = () => {
    if (spinning || activeSegment || done) return;
    playGameSound('spin', muted);
    setSpinning(true);
    const chosenIdx = Math.floor(Math.random() * WHEEL_SEGMENTS.length);
    const extraSpins = 720 + (360 - chosenIdx * 60 - 30);
    setRotation((r) => r + extraSpins);
    setTimeout(() => {
      setSpinning(false);
      setActiveSegment(WHEEL_SEGMENTS[chosenIdx]);
    }, 950);
  };

  const answerWheel = (optIdx: number) => {
    if (!activeSegment || !questions[round]) return;
    const q = questions[round];
    const ok = optIdx === q.correctIndex;
    const nextScores: [number, number] = [...scores] as [number, number];

    if (ok) {
      playGameSound('correct', muted);
      nextScores[turn] += activeSegment.pts * activeSegment.mult;
      setScores(nextScores);
    } else {
      playGameSound('wrong', muted);
      setMistakes((m) => [
        ...m,
        {
          actor: mode === 'team' ? `Jamoa ${turn + 1}` : undefined,
          question: q.question[lang],
          chosen: q.options[optIdx]?.[lang] ?? '—',
          correct: q.options[q.correctIndex]?.[lang] ?? '—',
          explanation: q.explanation[lang],
        },
      ]);
    }

    setActiveSegment(null);
    const nextRound = round + 1;
    setRound(nextRound);
    if (mode === 'team') setTurn((t) => (t === 0 ? 1 : 0));
    if (nextRound >= questions.length) {
      playGameSound('win', muted);
      saveGameScore('wheel', Math.max(nextScores[0], nextScores[1]));
      triggerConfetti();
    }
  };

  return (
    <GameShell
      title={lang === 'uz' ? 'Omad g‘ildiragi' : lang === 'ru' ? 'Колесо удачи' : 'Wheel of Fortune'}
      scenarioIntro={
        lang === 'uz'
          ? 'G‘ildirakni aylantiring, bonus ballni yutib oling va bolalar psixologiyasi savoliga javob bering!'
          : lang === 'ru'
          ? 'Крутите колесо, получайте бонус и отвечайте на вопрос по психологии детства!'
          : 'Spin the wheel for point multipliers, then solve an early childhood psychology question!'
      }
      rules={[
        'Avval g‘ildirakni aylantiring va ball/bonusni aniqlang.',
        'So‘ngra berilgan savolga to‘g‘ri javob bersangiz ball hisobingizga qo‘shiladi.',
      ]}
      mode={mode}
      onModeChange={(m) => {
        setMode(m);
        restart();
      }}
      scoreDisplay={mode === 'team' ? `${scores[0]} : ${scores[1]}` : `${scores[0]} ball`}
      timerSeconds={elapsed}
      onRestart={restart}
    >
      {done ? (
        <div className="space-y-5">
          <div className="rounded-xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/30 p-6 text-center space-y-2">
            <Trophy className="w-8 h-8 text-amber-500 mx-auto" />
            <p className="font-display text-2xl font-bold font-mono-num text-slate-900 dark:text-white">
              {mode === 'team' ? `${scores[0]} : ${scores[1]}` : `${scores[0]} ball`}
            </p>
          </div>
          <MistakeAnalysisPanel mistakes={mistakes} />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-5 flex flex-col items-center space-y-4">
            <div className="relative w-56 h-56">
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-10 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[14px] border-t-amber-500" />
              <svg
                viewBox="0 0 200 200"
                className="w-full h-full"
                style={{
                  transform: `rotate(${rotation}deg)`,
                  transition: 'transform 950ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                {WHEEL_SEGMENTS.map((seg, i) => {
                  const angle = (i * 60 * Math.PI) / 180;
                  const nextAngle = ((i + 1) * 60 * Math.PI) / 180;
                  const x1 = 100 + 95 * Math.sin(angle);
                  const y1 = 100 - 95 * Math.cos(angle);
                  const x2 = 100 + 95 * Math.sin(nextAngle);
                  const y2 = 100 - 95 * Math.cos(nextAngle);
                  const textAngle = i * 60 + 30;
                  return (
                    <g key={i}>
                      <path
                        d={`M100,100 L${x1},${y1} A95,95 0 0,1 ${x2},${y2} Z`}
                        fill={seg.color}
                        stroke="#ffffff"
                        strokeWidth="2"
                      />
                      <text
                        x="100"
                        y="35"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="11"
                        fontWeight="bold"
                        transform={`rotate(${textAngle}, 100, 100)`}
                      >
                        {seg.label}
                      </text>
                    </g>
                  );
                })}
                <circle cx="100" cy="100" r="16" fill="#ffffff" />
              </svg>
            </div>

            <button
              type="button"
              disabled={spinning || Boolean(activeSegment)}
              onClick={spinWheel}
              className="px-5 py-2.5 rounded-lg bg-amber-600 hover:bg-amber-700 disabled:opacity-40 text-white text-xs font-semibold cursor-pointer"
            >
              {mode === 'team' ? `Jamoa #${turn + 1}: ` : ''}
              {lang === 'uz' ? 'G‘ildirakni aylantirish' : lang === 'ru' ? 'Крутить колесо' : 'Spin Wheel'}
            </button>
          </div>

          <div className="md:col-span-7">
            {activeSegment && questions[round] ? (
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-5 space-y-4">
                <span className="font-mono-num text-xs font-bold text-amber-700 dark:text-amber-400">
                  {activeSegment.label} · {round + 1}/{questions.length}
                </span>
                <p className="text-base font-semibold text-slate-900 dark:text-white">
                  {questions[round].question[lang]}
                </p>
                <div className="space-y-2">
                  {questions[round].options.map((opt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => answerWheel(idx)}
                      className="w-full text-left px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-teal-600 text-sm cursor-pointer"
                    >
                      {opt[lang]}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                {lang === 'uz'
                  ? 'Savolni ochish uchun chapdagi «G‘ildirakni aylantirish» tugmasini bosing.'
                  : lang === 'ru'
                  ? 'Нажмите «Крутить колесо», чтобы открыть вопрос.'
                  : 'Click "Spin Wheel" to reveal the next question.'}
              </div>
            )}
          </div>
        </div>
      )}
    </GameShell>
  );
}

/* ============================================================================
   3. JUFTINI TOP (Term & Definition Timed Matching)
   ============================================================================ */
const TERM_PAIRS: { id: string; term: LocalizedText; def: LocalizedText }[] = [
  {
    id: 'zbr',
    term: { uz: 'Yaqin rivojlanish zonasi', ru: 'Зона ближайшего развития', en: 'Zone of Proximal Dev.' },
    def: {
      uz: 'Kattalar yordamida bajariladigan ertangi imkoniyatlar',
      ru: 'Задачи, решаемые ребёнком в сотрудничестве со взрослым',
      en: 'Tasks achievable with guided adult scaffolding',
    },
  },
  {
    id: 'neg',
    term: { uz: 'Negativizm', ru: 'Негативизм', en: 'Negativism' },
    def: {
      uz: 'Istagan narsani ham katta aytgani uchun rad etish',
      ru: 'Отказ от желанного лишь потому, что предложил взрослый',
      en: 'Refusing even desired offers because an adult proposed it',
    },
  },
  {
    id: 'hol',
    term: { uz: 'Xolofraza', ru: 'Голофраза', en: 'Holophrase' },
    def: {
      uz: 'Butun gap ma’nosini beruvchi bitta so‘z («Suv!»)',
      ru: 'Одно слово, выражающее смысл целого предложения',
      en: 'Single word conveying an entire sentence intent',
    },
  },
  {
    id: 'tool',
    term: { uz: 'Qurolli harakat', ru: 'Орудийное действие', en: 'Tool Action' },
    def: {
      uz: 'Qoshiq yoki taroq kabi madaniy vositadan foydalanish',
      ru: 'Использование культурного предмета-посредника (ложка)',
      en: 'Using a culturally designed intermediary tool',
    },
  },
  {
    id: 'base',
    term: { uz: 'Xavfsiz baza', ru: 'Надёжная база', en: 'Secure Base' },
    def: {
      uz: 'Atrofni tadqiq qilishga kuch beruvchi ishonchli bog‘lanish',
      ru: 'Привязанность ко взрослому, дающая смелость исследовать мир',
      en: 'Attachment anchor enabling confident exploration',
    },
  },
];

export function TermMatchPairsGame() {
  const { lang, muted, saveGameScore, triggerConfetti } = useCourse();
  const [mode, setMode] = useState<PlayMode>('solo');
  const [seed, setSeed] = useState(1);
  const shuffledDefs = useMemo(() => shuffleList(TERM_PAIRS), [seed]);
  const [selectedTerm, setSelectedTerm] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState<MistakeRecord[]>([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);

  const isDone = matched.length === TERM_PAIRS.length || timeLeft <= 0;

  useEffect(() => {
    if (isDone) return;
    const t = setInterval(() => setTimeLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [isDone]);

  const restart = () => {
    setSeed((s) => s + 1);
    setSelectedTerm(null);
    setMatched([]);
    setMistakes([]);
    setScore(0);
    setTimeLeft(60);
  };

  const handlePickDef = (defPair: (typeof TERM_PAIRS)[number]) => {
    if (!selectedTerm || isDone || matched.includes(defPair.id)) return;
    if (selectedTerm === defPair.id) {
      playGameSound('correct', muted);
      const nextMatched = [...matched, defPair.id];
      const nextScore = score + 30;
      setMatched(nextMatched);
      setScore(nextScore);
      setSelectedTerm(null);
      if (nextMatched.length === TERM_PAIRS.length) {
        playGameSound('win', muted);
        saveGameScore('term_match', nextScore + timeLeft);
        triggerConfetti();
      }
    } else {
      playGameSound('wrong', muted);
      const termObj = TERM_PAIRS.find((p) => p.id === selectedTerm);
      if (termObj) {
        setMistakes((m) => [
          ...m,
          {
            question: termObj.term[lang],
            chosen: defPair.def[lang],
            correct: termObj.def[lang],
            explanation: `${termObj.term[lang]} — ${termObj.def[lang]}`,
          },
        ]);
      }
      setSelectedTerm(null);
    }
  };

  return (
    <GameShell
      title={lang === 'uz' ? 'Juftini top: Atama va Ta’rif' : lang === 'ru' ? 'Найди пару: Термин и определение' : 'Match Pairs: Terms & Definitions'}
      scenarioIntro={
        lang === 'uz'
          ? '60 soniya ichida psixologik atamalarni ularning aniq ilmiy ta’rifi bilan juftlang.'
          : lang === 'ru'
          ? 'Соедините психологические термины с их точными определениями за 60 секунд.'
          : 'Pair early childhood terms with their exact definitions before the 60-second timer runs out.'
      }
      rules={[
        'Chap ustundan atamani tanlang, so‘ngra o‘ng ustundan uning ta’rifini bosing.',
        'Har bir to‘g‘ri juftlik +30 ball va qolgan vaqt bonusi beradi.',
      ]}
      mode={mode}
      onModeChange={setMode}
      scoreDisplay={`${score} ball`}
      timerSeconds={timeLeft}
      onRestart={restart}
    >
      {isDone ? (
        <div className="space-y-5">
          <div className="rounded-xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/30 p-6 text-center space-y-2">
            <Trophy className="w-8 h-8 text-amber-500 mx-auto" />
            <p className="font-display text-2xl font-bold font-mono-num">
              {matched.length}/{TERM_PAIRS.length} · {score + (matched.length === TERM_PAIRS.length ? timeLeft : 0)} ball
            </p>
          </div>
          <MistakeAnalysisPanel mistakes={mistakes} />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2.5">
            {TERM_PAIRS.map((p) => {
              const done = matched.includes(p.id);
              const active = selectedTerm === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  disabled={done}
                  onClick={() => setSelectedTerm(p.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                    done
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 opacity-60'
                      : active
                      ? 'border-teal-700 bg-teal-50 dark:bg-teal-950/50 text-teal-900 dark:text-white'
                      : 'border-slate-200 dark:border-slate-700 hover:border-teal-600'
                  }`}
                >
                  {p.term[lang]}
                </button>
              );
            })}
          </div>

          <div className="space-y-2.5">
            {shuffledDefs.map((p) => {
              const done = matched.includes(p.id);
              return (
                <button
                  key={p.id}
                  type="button"
                  disabled={done || !selectedTerm}
                  onClick={() => handlePickDef(p)}
                  className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer ${
                    done
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 opacity-60'
                      : selectedTerm
                      ? 'border-slate-200 dark:border-slate-700 hover:border-amber-500'
                      : 'border-slate-200 dark:border-slate-800 opacity-75'
                  }`}
                >
                  {p.def[lang]}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </GameShell>
  );
}

/* ============================================================================
   4. KETMA-KETLIKNI TUZ (Drag & Drop + Tap Reorder of Developmental Stages)
   ============================================================================ */
const SEQUENCE_STEPS: { id: string; order: number; text: LocalizedText }[] = [
  {
    id: 'seq-1',
    order: 1,
    text: {
      uz: '12 oy: Tik yurish va qo‘llarning ozod bo‘lishi (spetsifik bo‘lmagan manipulyatsiya)',
      ru: '12 мес.: Прямохождение, освобождение рук и раннее манипулирование',
      en: '12m: Upright walking frees hands for exploratory object manipulation',
    },
  },
  {
    id: 'seq-2',
    order: 2,
    text: {
      uz: '16–18 oy: Xolofraza (1 so‘zli gap) va korrelyatsion/qurolli harakatlar',
      ru: '16–18 мес.: Голофраза (слово-предложение) и освоение орудий (ложка)',
      en: '16–18m: Holophrases ("Water!") and early cultural tool actions (spoon)',
    },
  },
  {
    id: 'seq-3',
    order: 3,
    text: {
      uz: '20–24 oy: Ko‘zguda o‘zini tanish, «so‘z portlashi» va tafakkur-nutq kesishuvi',
      ru: '20–24 мес.: Узнавание в зеркале, лексический взрыв, пересечение речи и мышления',
      en: '20–24m: Mirror self-recognition, vocabulary burst, thought-speech intersection',
    },
  },
  {
    id: 'seq-4',
    order: 4,
    text: {
      uz: '30–36 oy: «Men o‘zim!» (3 yosh inqirozi) va ko‘z bilan oldindan chamalash',
      ru: '30–36 мес.: Кризис «Я сам!» и переход к зрительному соотнесению форм',
      en: '30–36m: "I myself!" autonomy crisis and pre-action visual matching',
    },
  },
  {
    id: 'seq-5',
    order: 5,
    text: {
      uz: '3 yosh yakuni: Syujetli-rolli o‘yin faoliyatiga o‘tish',
      ru: 'Конец 3 года: Переход к ведущей сюжетно-ролевой игре',
      en: 'End of Age 3: Transition into sociodramatic role-play',
    },
  },
];

export function SequenceBuilderGame() {
  const { lang, muted, saveGameScore, triggerConfetti } = useCourse();
  const [mode, setMode] = useState<PlayMode>('solo');
  const [items, setItems] = useState(() => shuffleList(SEQUENCE_STEPS));
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [mistakes, setMistakes] = useState<MistakeRecord[]>([]);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (submitted) return;
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(t);
  }, [submitted]);

  const moveItem = (from: number, to: number) => {
    if (to < 0 || to >= items.length || submitted) return;
    const next = [...items];
    const [removed] = next.splice(from, 1);
    next.splice(to, 0, removed);
    setItems(next);
  };

  const checkOrder = () => {
    let correctCount = 0;
    const foundMistakes: MistakeRecord[] = [];
    items.forEach((item, i) => {
      if (item.order === i + 1) {
        correctCount += 1;
      } else {
        foundMistakes.push({
          question: `${i + 1}-o‘rin`,
          chosen: item.text[lang],
          correct: SEQUENCE_STEPS[i].text[lang],
          explanation: SEQUENCE_STEPS[i].text[lang],
        });
      }
    });
    const score = correctCount * 20;
    setMistakes(foundMistakes);
    setSubmitted(true);
    saveGameScore('sequence', score);
    if (correctCount === items.length) {
      playGameSound('win', muted);
      triggerConfetti();
    } else {
      playGameSound('wrong', muted);
    }
  };

  const restart = () => {
    setItems(shuffleList(SEQUENCE_STEPS));
    setSubmitted(false);
    setMistakes([]);
    setElapsed(0);
  };

  return (
    <GameShell
      title={lang === 'uz' ? 'Ketma-ketlikni tuz: 1–3 yosh evolutsiyasi' : lang === 'ru' ? 'Собери последовательность: 1–3 года' : 'Sequence Builder: Ages 1–3 Trajectory'}
      scenarioIntro={
        lang === 'uz'
          ? 'Rivojlanish bosqichlarini yosh o‘sishi bo‘yicha yuqoridan pastga to‘g‘ri tartibda joylashtiring.'
          : lang === 'ru'
          ? 'Расположите этапы развития 1–3 лет в хронологическом порядке сверху вниз.'
          : 'Drag or tap arrows to arrange early childhood milestones chronologically from top to bottom.'
      }
      rules={[
        'Kartochkalarni sichqoncha bilan sudrang yoki telefonlarda yuqori/past strelka tugmalarini bosing.',
        'Tartibni tuzib bo‘lgach «Tekshirish» tugmasini bosing.',
      ]}
      mode={mode}
      onModeChange={setMode}
      scoreDisplay={`${items.filter((it, i) => it.order === i + 1).length}/${items.length}`}
      timerSeconds={elapsed}
      onRestart={restart}
    >
      <div className="space-y-2.5">
        {items.map((item, i) => {
          const isRightSpot = submitted && item.order === i + 1;
          return (
            <div
              key={item.id}
              draggable={!submitted}
              onDragStart={() => setDragIdx(i)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (dragIdx !== null) moveItem(dragIdx, i);
                setDragIdx(null);
              }}
              className={`flex items-center justify-between gap-3 p-4 rounded-xl border text-sm transition-colors ${
                submitted
                  ? isRightSpot
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                    : 'border-amber-500 bg-amber-50 dark:bg-amber-950/30'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/50 cursor-grab'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="font-mono-num text-xs font-bold text-teal-800 dark:text-teal-400">
                  0{i + 1}
                </span>
                <span className="font-medium text-slate-900 dark:text-white">{item.text[lang]}</span>
              </div>
              {!submitted && (
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    disabled={i === 0}
                    onClick={() => moveItem(i, i - 1)}
                    aria-label="Move up"
                    className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={i === items.length - 1}
                    onClick={() => moveItem(i, i + 1)}
                    aria-label="Move down"
                    className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!submitted ? (
        <button
          type="button"
          onClick={checkOrder}
          className="px-5 py-2.5 rounded-lg bg-teal-800 hover:bg-teal-900 text-white text-xs font-semibold cursor-pointer"
        >
          {lang === 'uz' ? 'Tartibni tekshirish' : lang === 'ru' ? 'Проверить порядок' : 'Check Order'}
        </button>
      ) : (
        <MistakeAnalysisPanel mistakes={mistakes} />
      )}
    </GameShell>
  );
}

/* ============================================================================
   5. BILIMLAR JANGI (Jeopardy Categories & 100-500 Point Board)
   ============================================================================ */
export function KnowledgeBoardGame() {
  const { lang, getTopicQuestions, muted, saveGameScore, triggerConfetti } = useCourse();
  const [mode, setMode] = useState<PlayMode>('team');
  const [usedCells, setUsedCells] = useState<Record<string, boolean>>({});
  const [activeCell, setActiveCell] = useState<{
    key: string;
    pts: number;
    question: QuizQuestion;
  } | null>(null);
  const [scores, setScores] = useState<[number, number]>([0, 0]);
  const [turn, setTurn] = useState<0 | 1>(0);
  const [mistakes, setMistakes] = useState<MistakeRecord[]>([]);
  const [elapsed, setElapsed] = useState(0);

  const categories = [
    {
      topicId: 'ilk-bolalik-psixologiyasi',
      label: { uz: '1–3 yosh asoslari', ru: 'Основы 1–3 лет', en: 'Ages 1–3 Core' },
    },
    {
      topicId: 'sensoromotor-predmetli',
      label: { uz: 'Predmet & Sensor', ru: 'Предмет и сенсорика', en: 'Objects & Sensory' },
    },
    {
      topicId: 'nutq-va-men-ozim',
      label: { uz: 'Nutq & «Men o‘zim»', ru: 'Речь и «Я сам»', en: 'Speech & Autonomy' },
    },
    {
      topicId: 'diagnostika-taqriz',
      label: { uz: 'Diagnostika & Taqriz', ru: 'Диагностика', en: 'Diagnostics' },
    },
  ];
  const pointTiers = [100, 200, 300, 400, 500];
  const totalCells = categories.length * pointTiers.length;
  const allCleared = Object.keys(usedCells).length >= totalCells;

  useEffect(() => {
    if (allCleared) return;
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(t);
  }, [allCleared]);

  const restart = () => {
    setUsedCells({});
    setActiveCell(null);
    setScores([0, 0]);
    setTurn(0);
    setMistakes([]);
    setElapsed(0);
  };

  const openCell = (topicId: string, tierIdx: number, pts: number) => {
    const key = `${topicId}-${pts}`;
    if (usedCells[key]) return;
    const pool = getTopicQuestions(topicId);
    const q = pool[tierIdx % pool.length];
    if (!q) return;
    setActiveCell({ key, pts, question: q });
  };

  const answerCell = (optIdx: number) => {
    if (!activeCell) return;
    const { key, pts, question } = activeCell;
    const ok = optIdx === question.correctIndex;
    const nextScores: [number, number] = [...scores] as [number, number];

    if (ok) {
      playGameSound('correct', muted);
      nextScores[turn] += pts;
      setScores(nextScores);
    } else {
      playGameSound('wrong', muted);
      setMistakes((m) => [
        ...m,
        {
          actor: mode === 'team' ? `Jamoa #${turn + 1}` : undefined,
          question: question.question[lang],
          chosen: question.options[optIdx]?.[lang] ?? '—',
          correct: question.options[question.correctIndex]?.[lang] ?? '—',
          explanation: question.explanation[lang],
        },
      ]);
    }

    const nextUsed = { ...usedCells, [key]: true };
    setUsedCells(nextUsed);
    setActiveCell(null);
    if (mode === 'team') setTurn((t) => (t === 0 ? 1 : 0));

    if (Object.keys(nextUsed).length >= totalCells) {
      playGameSound('win', muted);
      saveGameScore('knowledge_board', Math.max(nextScores[0], nextScores[1]));
      triggerConfetti();
    }
  };

  return (
    <GameShell
      title={lang === 'uz' ? 'Bilimlar jangi (Ball taxtasi)' : lang === 'ru' ? 'Битва знаний (Своя игра)' : 'Knowledge Battle (Point Board)'}
      scenarioIntro={
        lang === 'uz'
          ? '4 ta kategoriya va 100–500 ballik savollarni tanlab eng yuqori ball to‘plang.'
          : lang === 'ru'
          ? 'Выбирайте категории и вопросы от 100 до 500 баллов.'
          : 'Pick categories and 100–500 point questions from the board.'
      }
      rules={[
        'Katakchani tanlang — ochilgan savolga to‘g‘ri javob bersangiz ko‘rsatilgan ball qo‘shiladi.',
        'Jamoaviy rejimda har savoldan keyin navbat almashadi.',
      ]}
      mode={mode}
      onModeChange={(m) => {
        setMode(m);
        restart();
      }}
      scoreDisplay={mode === 'team' ? `J1 ${scores[0]} : J2 ${scores[1]}` : `${scores[0]} ball`}
      timerSeconds={elapsed}
      onRestart={restart}
    >
      {activeCell ? (
        <div className="rounded-xl border border-teal-300 dark:border-teal-700 bg-teal-50/40 dark:bg-teal-950/20 p-6 space-y-4">
          <div className="flex items-center justify-between text-xs font-mono-num font-bold text-amber-700 dark:text-amber-400">
            <span>{activeCell.pts} ball</span>
            {mode === 'team' && <span>Jamoa #{turn + 1}</span>}
          </div>
          <p className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white">
            {activeCell.question.question[lang]}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {activeCell.question.options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => answerCell(idx)}
                className="text-left p-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111922] hover:border-teal-700 text-sm cursor-pointer"
              >
                {opt[lang]}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <div className="grid grid-cols-4 gap-2.5 min-w-[520px]">
            {categories.map((cat) => (
              <div
                key={cat.topicId}
                className="p-3 rounded-lg bg-teal-900 text-white text-xs font-bold text-center"
              >
                {cat.label[lang]}
              </div>
            ))}
            {pointTiers.map((pts, tierIdx) =>
              categories.map((cat) => {
                const key = `${cat.topicId}-${pts}`;
                const used = Boolean(usedCells[key]);
                return (
                  <button
                    key={key}
                    type="button"
                    disabled={used}
                    onClick={() => openCell(cat.topicId, tierIdx, pts)}
                    className={`py-4 rounded-lg border font-mono-num text-sm font-bold transition-colors cursor-pointer ${
                      used
                        ? 'border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 text-slate-400 opacity-50'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#16202B] hover:border-amber-500 text-amber-700 dark:text-amber-400'
                    }`}
                  >
                    {used ? '—' : pts}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}

      {mistakes.length > 0 && <MistakeAnalysisPanel mistakes={mistakes} />}
    </GameShell>
  );
}

/* ============================================================================
   6. JAMOALAR POYGASI (Animated Race Track toward Finish)
   ============================================================================ */
export function TeamRaceGame() {
  const { lang, allQuestions, muted, saveGameScore, triggerConfetti } = useCourse();
  const [mode, setMode] = useState<PlayMode>('team');
  const [seed, setSeed] = useState(1);
  const questions = useMemo(() => shuffleList(allQuestions).slice(0, 12), [allQuestions, seed]);

  const [pos, setPos] = useState<[number, number]>([0, 0]);
  const [qIdx, setQIdx] = useState(0);
  const [turn, setTurn] = useState<0 | 1>(0);
  const [mistakes, setMistakes] = useState<MistakeRecord[]>([]);
  const [elapsed, setElapsed] = useState(0);

  const goal = 5;
  const winnerIdx = pos[0] >= goal ? 0 : pos[1] >= goal ? 1 : null;
  const finished = winnerIdx !== null || qIdx >= questions.length;

  useEffect(() => {
    if (finished) return;
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(t);
  }, [finished]);

  const restart = () => {
    setSeed((s) => s + 1);
    setPos([0, 0]);
    setQIdx(0);
    setTurn(0);
    setMistakes([]);
    setElapsed(0);
  };

  const handlePick = (optIdx: number) => {
    const q = questions[qIdx];
    if (!q || finished) return;
    const ok = optIdx === q.correctIndex;
    const nextPos: [number, number] = [...pos] as [number, number];

    if (ok) {
      playGameSound('correct', muted);
      nextPos[turn] = Math.min(goal, nextPos[turn] + 1);
      setPos(nextPos);
      if (nextPos[turn] >= goal) {
        playGameSound('win', muted);
        saveGameScore('team_race', 100 + Math.max(0, 60 - elapsed));
        triggerConfetti();
      }
    } else {
      playGameSound('wrong', muted);
      setMistakes((m) => [
        ...m,
        {
          actor: mode === 'team' ? `Jamoa #${turn + 1}` : undefined,
          question: q.question[lang],
          chosen: q.options[optIdx]?.[lang] ?? '—',
          correct: q.options[q.correctIndex]?.[lang] ?? '—',
          explanation: q.explanation[lang],
        },
      ]);
    }

    setQIdx((i) => i + 1);
    if (mode === 'team') setTurn((t) => (t === 0 ? 1 : 0));
  };

  return (
    <GameShell
      title={lang === 'uz' ? 'Jamoalar poygasi: Marraga qadam' : lang === 'ru' ? 'Гонка команд к финишу' : 'Team Race to Mastery'}
      scenarioIntro={
        lang === 'uz'
          ? 'Har bir to‘g‘ri javob qahramoningizni marraga 1 qadam yaqinlashtiradi (5 qadam — g‘alaba!).'
          : lang === 'ru'
          ? 'Каждый верный ответ продвигает героя на 1 шаг к финишу (5 шагов — победа!).'
          : 'Every correct answer moves your runner 1 step closer to the finish line (first to 5 wins!).'
      }
      rules={[
        'To‘g‘ri javob yo‘lakchada oldinga siljitadi.',
        'Yakka rejimda vaqtga qarshi 5 qadamni tezroq bosib o‘ting.',
      ]}
      mode={mode}
      onModeChange={(m) => {
        setMode(m);
        restart();
      }}
      scoreDisplay={mode === 'team' ? `${pos[0]}/${goal} vs ${pos[1]}/${goal}` : `${pos[0]}/${goal}`}
      timerSeconds={elapsed}
      onRestart={restart}
    >
      {/* Race Track Visualization */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0D151D] p-5 space-y-4">
        {[0, ...(mode === 'team' ? [1] : [])].map((runner) => (
          <div key={runner} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className={runner === 0 ? 'text-teal-800 dark:text-teal-400' : 'text-emerald-800 dark:text-emerald-400'}>
                {mode === 'team' ? `Jamoa #${runner + 1}` : 'Talaba'}
              </span>
              <span className="font-mono-num">
                {pos[runner]}/{goal}
              </span>
            </div>
            <div className="relative h-9 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center px-2 overflow-hidden">
              <div
                className={`absolute w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold transition-all duration-300 z-10 ${
                  runner === 0 ? 'bg-teal-700' : 'bg-emerald-700'
                }`}
                style={{
                  left: `calc(${(pos[runner] / goal) * 86}% + 4px)`,
                }}
              >
                {runner + 1}
              </div>
              <Flag className="w-4 h-4 text-amber-500 ml-auto mr-2" />
            </div>
          </div>
        ))}
      </div>

      {finished ? (
        <div className="space-y-5">
          <div className="rounded-xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/30 p-6 text-center space-y-2">
            <Trophy className="w-8 h-8 text-amber-500 mx-auto" />
            <p className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              {winnerIdx !== null
                ? mode === 'team'
                  ? `Jamoa #${winnerIdx + 1} marraga birinchi yetib keldi!`
                  : 'Marra zabt etildi!'
                : 'Poyga yakunlandi!'}
            </p>
          </div>
          <MistakeAnalysisPanel mistakes={mistakes} />
        </div>
      ) : (
        questions[qIdx] && (
          <div className="space-y-4">
            <p className="text-xs font-semibold text-teal-800 dark:text-teal-400">
              {mode === 'team' ? `Navbat: Jamoa #${turn + 1}` : ''}
            </p>
            <p className="text-base font-semibold text-slate-900 dark:text-white">
              {questions[qIdx].question[lang]}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {questions[qIdx].options.map((opt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handlePick(idx)}
                  className="text-left p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-teal-600 text-sm cursor-pointer"
                >
                  {opt[lang]}
                </button>
              ))}
            </div>
          </div>
        )
      )}
    </GameShell>
  );
}

/* ============================================================================
   7. DETEKTIV CASE (Branching Case: Inspect Clues & Make Decisions)
   ============================================================================ */
interface DetectiveClue {
  id: string;
  label: LocalizedText;
  text: LocalizedText;
}

const DETECTIVE_CLUES: DetectiveClue[] = [
  {
    id: 'clue-1',
    label: { uz: '1-dalil: Kuzatuv qaydi (10:20)', ru: 'Улика 1: Протокол наблюдения (10:20)', en: 'Clue 1: Observation Log (10:20)' },
    text: {
      uz: '2 yoshu 4 oylik Amir o‘yinchoq piramidasini terayotganda boshqa bola unga yaqinlashdi. Amir «Meniki!» deb baqirdi va tarbiyachi qo‘lidan ushlamoqchi bo‘lganda polga o‘tirib oldi.',
      ru: 'Амир (2 г. 4 мес.) собирал пирамидку, подошёл сверстник. Амир крикнул «Моё!», а когда воспитатель взяла его за руку — сел на пол с протестом.',
      en: 'Amir (2y 4m) stacked rings when a peer approached. Amir shouted "Mine!", and dropped to the floor when the teacher grabbed his hand.',
    },
  },
  {
    id: 'clue-2',
    label: { uz: '2-dalil: Ota-ona bilan suhbat', ru: 'Улика 2: Беседа с мамой', en: 'Clue 2: Parent Interview' },
    text: {
      uz: 'Onasi: «Uyda oxirgi 2 haftada hamma ishni “O‘zim qilaman!” deydi. Kechagi kiyimni kiydirmoqchi bo‘lsak yig‘laydi, lekin o‘zi tanlasa tinch kiyadi».',
      ru: 'Мама: «Последние 2 недели дома на всё отвечает “Я сам!”. Если торопимся и одеваем силой — плачет, если выбирает сам — спокоен».',
      en: 'Mom: "For two weeks he insists on ‘I do it!’ If we rush and dress him by force he cries, but if he chooses, he cooperates."',
    },
  },
  {
    id: 'clue-3',
    label: { uz: '3-dalil: Nutq va sensor holati', ru: 'Улика 3: Речь и сенсорика', en: 'Clue 3: Speech & Sensory Note' },
    text: {
      uz: 'Amir 250+ so‘z biladi, 2–3 so‘zli frazalar tuzadi, lekin afekt paytida «Nega xafa bo‘lding?» savoliga javob bera olmaydi.',
      ru: 'Амир знает 250+ слов, строит фразы из 2–3 слов, но в момент сильного аффекта не может объяснить причину словами.',
      en: 'Amir uses 250+ words in 2–3-word phrases, yet during peak frustration cannot verbally explain what upset him.',
    },
  },
];

const DETECTIVE_STEPS: {
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}[] = [
  {
    question: {
      uz: '1-bosqich: Uchala dalilni tahlil qilib, Amirning holatiga to‘g‘ri psixologik tashxis/izoh bering:',
      ru: 'Этап 1: Проанализировав все 3 улики, определите верную психологическую природу поведения Амира:',
      en: 'Stage 1: Based on all 3 clues, what is the accurate psychological diagnosis of Amir’s behavior?',
    },
    options: [
      {
        uz: '2–3 yosh avtonomiya inqirozi kurtaklari + shaxsiy chegara («Meniki!») va vaziyatli afekt',
        ru: 'Зачатки кризиса автономии 2–3 лет, формирование границ («Моё!») и ситуативный аффект',
        en: 'Emerging 2–3 year autonomy crisis, boundary assertion ("Mine!"), and situational affect',
      },
      {
        uz: 'Nutqning to‘liq yo‘qligi va aqliy orqada qolish',
        ru: 'Полная задержка речи и умственная отсталость',
        en: 'Severe speech absence and intellectual disability',
      },
      {
        uz: 'Jismoniy jazo talab qiluvchi xulq buzilishi',
        ru: 'Патология характера, требующая строгого наказания',
        en: 'Conduct disorder requiring strict punishment',
      },
    ],
    correctIndex: 0,
    explanation: {
      uz: '250+ so‘z, frazali nutq va uyda mustaqillik intilishi Eriksonning «Avtonomiya» bosqichi me’yorida kechayotganini ko‘rsatadi.',
      ru: 'Словарь 250+ слов и стремление к «Я сам» показывают нормальное становление автономии по Эриксону.',
      en: '250+ words, phrase speech, and "I do it" drive match normal Eriksonian autonomy development.',
    },
  },
  {
    question: {
      uz: '2-bosqich: Tarbiyachi hozirgi daqiqada qaysi ikki qadamli strategiyani qo‘llashi lozim?',
      ru: 'Этап 2: Какую двухшаговую стратегию должен выбрать воспитатель прямо сейчас?',
      en: 'Stage 2: Which two-step strategy should the educator apply right now?',
    },
    options: [
      {
        uz: 'Emotsional validatsiya + qum soati / ikkinchi piramida bilan muqobil taklif qilish',
        ru: 'Эмоциональная валидация чувств + песочные часы или предложение альтернативной пирамидки',
        en: 'Validate feelings calmly + offer a sand timer or parallel pyramid choice',
      },
      {
        uz: 'Piramidani olib qo‘yib, burchakka turg‘izish',
        ru: 'Забрать пирамидку и поставить в угол',
        en: 'Confiscate the toys and isolate in a corner',
      },
      {
        uz: 'Boshqa bolaga hammasini berib yuborish',
        ru: 'Отдать всё другому ребёнку',
        en: 'Give all toys to the peer without dialogue',
      },
    ],
    correctIndex: 0,
    explanation: {
      uz: 'Validatsiya afektni pasaytiradi, navbat/muqobil esa «Meniki» chegarasini hurmat qilgan holda hamkorlikka o‘rgatadi.',
      ru: 'Валидация снижает накал, а чёткая альтернатива учит взаимодействию без унижения.',
      en: 'Validation calms limbic arousal while structured alternatives teach turn-taking respectfully.',
    },
  },
];

export function DetectiveCaseGame() {
  const { lang, muted, saveGameScore, triggerConfetti } = useCourse();
  const [mode, setMode] = useState<PlayMode>('team');
  const [unlockedClues, setUnlockedClues] = useState<string[]>(['clue-1']);
  const [stepIdx, setStepIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState<MistakeRecord[]>([]);
  const [elapsed, setElapsed] = useState(0);

  const done = stepIdx >= DETECTIVE_STEPS.length;

  useEffect(() => {
    if (done) return;
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(t);
  }, [done]);

  const restart = () => {
    setUnlockedClues(['clue-1']);
    setStepIdx(0);
    setScore(0);
    setMistakes([]);
    setElapsed(0);
  };

  const inspectClue = (id: string) => {
    if (!unlockedClues.includes(id)) {
      playGameSound('pull', muted);
      setUnlockedClues((prev) => [...prev, id]);
    }
  };

  const chooseDecision = (optIdx: number) => {
    const step = DETECTIVE_STEPS[stepIdx];
    if (!step) return;
    const ok = optIdx === step.correctIndex;
    let nextScore = score;
    if (ok) {
      playGameSound('correct', muted);
      nextScore = score + 50 + (unlockedClues.length === 3 ? 10 : 0);
      setScore(nextScore);
    } else {
      playGameSound('wrong', muted);
      setMistakes((m) => [
        ...m,
        {
          question: step.question[lang],
          chosen: step.options[optIdx][lang],
          correct: step.options[step.correctIndex][lang],
          explanation: step.explanation[lang],
        },
      ]);
    }
    const nextStep = stepIdx + 1;
    setStepIdx(nextStep);
    if (nextStep >= DETECTIVE_STEPS.length) {
      playGameSound('win', muted);
      saveGameScore('detective_case', nextScore);
      triggerConfetti();
    }
  };

  return (
    <GameShell
      title={lang === 'uz' ? 'Detektiv Case: Bog‘cha sirini oching' : lang === 'ru' ? 'Детектив-кейс: Расследование в группе' : 'Detective Case: Classroom Investigation'}
      scenarioIntro={
        lang === 'uz'
          ? '3 ta dalilni o‘rganing (kuzatuv qaydi, ota-ona intervyusi, nutq tahlili) va to‘g‘ri pedagogik qaror chiqaring.'
          : lang === 'ru'
          ? 'Изучите 3 улики (наблюдение, интервью с мамой, речь) и примите верное решение.'
          : 'Inspect all 3 field clues (observation log, parent interview, speech note) before making your diagnosis.'
      }
      rules={[
        'Avval barcha 3 ta dalil kartasini ochib o‘qing (+10 bonus ball).',
        'So‘ngra 2 bosqichli qarorni qabul qiling.',
      ]}
      mode={mode}
      onModeChange={setMode}
      scoreDisplay={`${score} ball`}
      timerSeconds={elapsed}
      onRestart={restart}
    >
      {/* Evidence Clues Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {DETECTIVE_CLUES.map((clue) => {
          const opened = unlockedClues.includes(clue.id);
          return (
            <div
              key={clue.id}
              className={`rounded-xl border p-4 space-y-2 ${
                opened
                  ? 'border-teal-300 dark:border-teal-700 bg-teal-50/40 dark:bg-teal-950/20'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-teal-900 dark:text-teal-300">
                  {clue.label[lang]}
                </span>
                {!opened && (
                  <button
                    type="button"
                    onClick={() => inspectClue(clue.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-teal-800 text-white text-[11px] font-semibold cursor-pointer"
                  >
                    <Search className="w-3 h-3" />
                    <span>{lang === 'uz' ? 'Ochish' : lang === 'ru' ? 'Изучить' : 'Inspect'}</span>
                  </button>
                )}
              </div>
              {opened ? (
                <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                  {clue.text[lang]}
                </p>
              ) : (
                <p className="text-xs text-slate-400 italic">
                  {lang === 'uz' ? 'Dalilni ochish uchun bosing...' : lang === 'ru' ? 'Нажмите, чтобы изучить...' : 'Click Inspect to reveal...'}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {done ? (
        <div className="space-y-5">
          <div className="rounded-xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/30 p-6 text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
            <p className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              {score} ball
            </p>
          </div>
          <MistakeAnalysisPanel mistakes={mistakes} />
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-5 space-y-4">
          <p className="text-base font-semibold text-slate-900 dark:text-white">
            {DETECTIVE_STEPS[stepIdx].question[lang]}
          </p>
          <div className="space-y-2.5">
            {DETECTIVE_STEPS[stepIdx].options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => chooseDecision(idx)}
                className="w-full text-left p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-teal-700 text-sm cursor-pointer"
              >
                {opt[lang]}
              </button>
            ))}
          </div>
        </div>
      )}
    </GameShell>
  );
}
