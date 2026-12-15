import React, { useCallback, useEffect, useState } from 'react';
import { Bot, Flame, Snowflake, Trophy, Users } from 'lucide-react';
import { useCourse } from '../context/CourseContext';
import { TOPIC_STATIONS } from '../data/curriculum';
import type { MistakeRecord, QuizQuestion } from '../types/course';
import { GameShell, MistakeAnalysisPanel } from './GameShell';
import { playGameSound } from '../utils/sound';

function pickRandomQuestions(pool: QuizQuestion[], count: number): QuizQuestion[] {
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}

export function TugOfWarGame() {
  const { lang, allQuestions, getTopicQuestions, muted, saveGameScore, triggerConfetti } = useCourse();

  /* Setup State */
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [questionLimit, setQuestionLimit] = useState<number>(10);
  const [vsCpu, setVsCpu] = useState<boolean>(false);
  const [started, setStarted] = useState<boolean>(false);

  /* Match State */
  const [leftPool, setLeftPool] = useState<QuizQuestion[]>([]);
  const [rightPool, setRightPool] = useState<QuizQuestion[]>([]);
  const [leftIdx, setLeftIdx] = useState(0);
  const [rightIdx, setRightIdx] = useState(0);
  const [ropePos, setRopePos] = useState(0); // -5 (Left wins) to +5 (Right wins)
  const [leftStreak, setLeftStreak] = useState(0);
  const [rightStreak, setRightStreak] = useState(0);
  const [leftFreeze, setLeftFreeze] = useState(0);
  const [rightFreeze, setRightFreeze] = useState(0);
  const [leftScore, setLeftScore] = useState(0);
  const [rightScore, setRightScore] = useState(0);
  const [mistakes, setMistakes] = useState<MistakeRecord[]>([]);
  const [winner, setWinner] = useState<'left' | 'right' | 'draw' | null>(null);
  const [elapsed, setElapsed] = useState(0);

  const labels = {
    uz: {
      title: '«Arqon tortish» akademik jangi',
      intro: 'Ikki jamoa bir ekranda! To‘g‘ri javob arqonni tortadi, 3 ketma-ket javob kuchli tortish beradi, xato esa 2 soniya muzlatadi.',
      topicLabel: 'Mavzu',
      allTopics: 'Barcha mavzular aralash',
      countLabel: 'Savollar soni',
      modePvP: '2 Jamoa (1 ekranda)',
      modeCpu: 'Kompyuterga qarshi',
      startBtn: 'Bellashuvni boshlash',
      teamLeft: '1-Jamoa (Klaviatura: 1–4)',
      teamRight: vsCpu ? 'Kompyuter AI' : '2-Jamoa (Klaviatura: 7–0)',
      frozen: 'Muzlatildi: 2s',
      streak3: '3x Kuchli tortish!',
      leftWins: '1-Jamoa g‘olib bo‘ldi!',
      rightWins: vsCpu ? 'Kompyuter g‘olib bo‘ldi!' : '2-Jamoa g‘olib bo‘ldi!',
      drawWins: 'Durang natija!',
      playAgain: 'Yana o‘ynash',
    },
    ru: {
      title: 'Академическое «Перетягивание каната»',
      intro: 'Две команды на одном экране! Верный ответ тянет канат, серия из 3 даёт супер-рывок, ошибка замораживает на 2 сек.',
      topicLabel: 'Тема',
      allTopics: 'Все темы (смешанно)',
      countLabel: 'Количество вопросов',
      modePvP: '2 Команды (на 1 экране)',
      modeCpu: 'Против компьютера',
      startBtn: 'Начать поединок',
      teamLeft: 'Команда 1 (Клавиши: 1–4)',
      teamRight: vsCpu ? 'Компьютер AI' : 'Команда 2 (Клавиши: 7–0)',
      frozen: 'Заморозка: 2с',
      streak3: '3x Мощный рывок!',
      leftWins: 'Победила Команда 1!',
      rightWins: vsCpu ? 'Победил Компьютер!' : 'Победила Команда 2!',
      drawWins: 'Ничья!',
      playAgain: 'Сыграть ещё',
    },
    en: {
      title: 'Academic Tug of War',
      intro: 'Two teams on one screen! Correct answers pull the rope, 3-in-a-row grants a power pull, errors freeze for 2 seconds.',
      topicLabel: 'Topic',
      allTopics: 'All Topics Mixed',
      countLabel: 'Questions per side',
      modePvP: '2 Teams (Same Screen)',
      modeCpu: 'Vs. Computer AI',
      startBtn: 'Start Match',
      teamLeft: 'Team 1 (Keys: 1–4)',
      teamRight: vsCpu ? 'Computer AI' : 'Team 2 (Keys: 7–0)',
      frozen: 'Frozen: 2s',
      streak3: '3x Power Pull!',
      leftWins: 'Team 1 Wins!',
      rightWins: vsCpu ? 'Computer Wins!' : 'Team 2 Wins!',
      drawWins: 'Match Draw!',
      playAgain: 'Play Again',
    },
  }[lang];

  const startMatch = useCallback(() => {
    const pool = topicFilter === 'all' ? allQuestions : getTopicQuestions(topicFilter);
    setLeftPool(pickRandomQuestions(pool, questionLimit));
    setRightPool(pickRandomQuestions(pool, questionLimit));
    setLeftIdx(0);
    setRightIdx(0);
    setRopePos(0);
    setLeftStreak(0);
    setRightStreak(0);
    setLeftFreeze(0);
    setRightFreeze(0);
    setLeftScore(0);
    setRightScore(0);
    setMistakes([]);
    setWinner(null);
    setElapsed(0);
    setStarted(true);
  }, [allQuestions, getTopicQuestions, questionLimit, topicFilter]);

  /* Timer & Freeze countdowns */
  useEffect(() => {
    if (!started || winner) return;
    const id = setInterval(() => {
      setElapsed((e) => e + 1);
      setLeftFreeze((f) => (f > 0 ? f - 1 : 0));
      setRightFreeze((f) => (f > 0 ? f - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [started, winner]);

  const finishWithWinner = useCallback(
    (w: 'left' | 'right' | 'draw', lScore: number, rScore: number) => {
      setWinner(w);
      playGameSound('win', muted);
      saveGameScore('tug_of_war', Math.max(lScore, rScore));
      if (w === 'left' || !vsCpu) triggerConfetti();
    },
    [muted, saveGameScore, triggerConfetti, vsCpu]
  );

  const handleAnswer = useCallback(
    (side: 'left' | 'right', optionIndex: number) => {
      if (!started || winner) return;
      if (side === 'left' && leftFreeze > 0) return;
      if (side === 'right' && rightFreeze > 0) return;

      const q = side === 'left' ? leftPool[leftIdx] : rightPool[rightIdx];
      if (!q || optionIndex >= q.options.length) return;

      const isCorrect = optionIndex === q.correctIndex;

      if (isCorrect) {
        playGameSound('pull', muted);
        const nextStreak = (side === 'left' ? leftStreak : rightStreak) + 1;
        const pullPower = nextStreak >= 3 ? 2 : 1;
        const nextPos = side === 'left' ? ropePos - pullPower : ropePos + pullPower;
        const clampedPos = Math.max(-5, Math.min(5, nextPos));

        if (side === 'left') {
          setLeftStreak(nextStreak >= 3 ? 0 : nextStreak);
          setLeftScore((s) => s + pullPower * 25);
        } else {
          setRightStreak(nextStreak >= 3 ? 0 : nextStreak);
          setRightScore((s) => s + pullPower * 25);
        }
        setRopePos(clampedPos);

        if (clampedPos <= -5) {
          finishWithWinner('left', leftScore + pullPower * 25, rightScore);
          return;
        }
        if (clampedPos >= 5) {
          finishWithWinner('right', leftScore, rightScore + pullPower * 25);
          return;
        }
      } else {
        playGameSound('wrong', muted);
        if (side === 'left') {
          setLeftStreak(0);
          setLeftFreeze(2);
        } else {
          setRightStreak(0);
          setRightFreeze(2);
        }
        setMistakes((prev) => [
          ...prev,
          {
            actor: side === 'left' ? labels.teamLeft : labels.teamRight,
            question: q.question[lang],
            chosen: q.options[optionIndex]?.[lang] ?? '—',
            correct: q.options[q.correctIndex]?.[lang] ?? '—',
            explanation: q.explanation[lang],
          },
        ]);
      }

      if (side === 'left') {
        const nextIdx = leftIdx + 1;
        setLeftIdx(nextIdx);
        if (nextIdx >= leftPool.length && rightIdx >= rightPool.length) {
          finishWithWinner(ropePos < 0 ? 'left' : ropePos > 0 ? 'right' : 'draw', leftScore, rightScore);
        }
      } else {
        const nextIdx = rightIdx + 1;
        setRightIdx(nextIdx);
        if (nextIdx >= rightPool.length && leftIdx >= leftPool.length) {
          finishWithWinner(ropePos < 0 ? 'left' : ropePos > 0 ? 'right' : 'draw', leftScore, rightScore);
        }
      }
    },
    [
      finishWithWinner,
      labels.teamLeft,
      labels.teamRight,
      lang,
      leftFreeze,
      leftIdx,
      leftPool,
      leftScore,
      leftStreak,
      muted,
      rightFreeze,
      rightIdx,
      rightPool,
      rightScore,
      rightStreak,
      ropePos,
      started,
      winner,
    ]
  );

  /* Keyboard shortcuts: 1-4 (Left), 7-0 (Right) */
  useEffect(() => {
    if (!started || winner) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)) return;
      if (['1', '2', '3', '4'].includes(e.key)) {
        handleAnswer('left', Number(e.key) - 1);
      } else if (!vsCpu && ['7', '8', '9', '0'].includes(e.key)) {
        const map: Record<string, number> = { '7': 0, '8': 1, '9': 2, '0': 3 };
        handleAnswer('right', map[e.key]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleAnswer, started, vsCpu, winner]);

  /* Computer AI Opponent */
  useEffect(() => {
    if (!started || winner || !vsCpu || rightIdx >= rightPool.length) return;
    const delay = rightFreeze > 0 ? 4600 : 3400;
    const timer = setTimeout(() => {
      const q = rightPool[rightIdx];
      if (!q) return;
      const aiCorrect = Math.random() < 0.72;
      const pick = aiCorrect
        ? q.correctIndex
        : (q.correctIndex + 1) % q.options.length;
      handleAnswer('right', pick);
    }, delay);
    return () => clearTimeout(timer);
  }, [handleAnswer, rightFreeze, rightIdx, rightPool, started, vsCpu, winner]);

  const leftQ = leftPool[leftIdx];
  const rightQ = rightPool[rightIdx];

  return (
    <GameShell
      title={labels.title}
      scenarioIntro={labels.intro}
      rules={[
        labels.intro,
        '1-Jamoa klaviaturada 1, 2, 3, 4 tugmalaridan foydalanadi; 2-Jamoa — 7, 8, 9, 0 tugmalaridan.',
        'Sensorli telefon va planshetlarda to‘g‘ridan-to‘g‘ri variantlarga bosing.',
      ]}
      mode={vsCpu ? 'solo' : 'team'}
      onModeChange={(m) => {
        setVsCpu(m === 'solo');
        setStarted(false);
      }}
      hideModeSwitch
      scoreDisplay={`${leftScore} : ${rightScore}`}
      timerSeconds={elapsed}
      onRestart={() => setStarted(false)}
    >
      {!started ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/50 p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">{labels.topicLabel}</label>
              <select
                value={topicFilter}
                onChange={(e) => setTopicFilter(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs sm:text-sm"
              >
                <option value="all">{labels.allTopics}</option>
                {TOPIC_STATIONS.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.number}. {st.title[lang].slice(0, 48)}...
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5">{labels.countLabel}</label>
              <select
                value={questionLimit}
                onChange={(e) => setQuestionLimit(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs sm:text-sm font-mono-num"
              >
                {[5, 10, 15, 20].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5">Rejim</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setVsCpu(false)}
                  className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                    !vsCpu
                      ? 'bg-teal-800 text-white border-teal-800'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>{labels.modePvP}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setVsCpu(true)}
                  className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                    vsCpu
                      ? 'bg-teal-800 text-white border-teal-800'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <Bot className="w-3.5 h-3.5" />
                  <span>{labels.modeCpu}</span>
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={startMatch}
            className="px-6 py-3 rounded-lg bg-teal-800 hover:bg-teal-900 text-white text-sm font-semibold cursor-pointer"
          >
            {labels.startBtn}
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Animated SVG Tug of War Stage */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0D151D] p-4 overflow-hidden">
            <svg viewBox="0 0 720 130" className="w-full h-auto" role="img" aria-label="Tug of War Arena">
              {/* Center Line */}
              <line x1="360" y1="15" x2="360" y2="115" strokeDasharray="4 4" strokeWidth="2" className="stroke-slate-300 dark:stroke-slate-700" />
              <rect x="70" y="102" width="580" height="8" rx="4" className="fill-slate-200 dark:fill-slate-800" />

              {/* Moving Rope & Characters */}
              <g
                style={{
                  transform: `translateX(${ropePos * 34}px)`,
                  transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                {/* Rope */}
                <line x1="150" y1="72" x2="570" y2="72" strokeWidth="6" strokeLinecap="round" className="stroke-amber-600 dark:stroke-amber-500" />
                {/* Center Ribbon */}
                <polygon points="360,55 370,72 360,89 350,72" className="fill-teal-700 dark:fill-teal-400" />

                {/* Left Character Duo */}
                <circle cx="170" cy="48" r="14" className="fill-teal-800 dark:fill-teal-500" />
                <path d="M158 92 L170 64 L188 72" fill="none" strokeWidth="6" strokeLinecap="round" className="stroke-teal-800 dark:stroke-teal-500" />
                <circle cx="220" cy="48" r="14" className="fill-teal-700 dark:fill-teal-400" />
                <path d="M208 92 L220 64 L238 72" fill="none" strokeWidth="6" strokeLinecap="round" className="stroke-teal-700 dark:stroke-teal-400" />

                {/* Right Character Duo */}
                <circle cx="500" cy="48" r="14" className="fill-emerald-700 dark:fill-emerald-500" />
                <path d="M512 92 L500 64 L482 72" fill="none" strokeWidth="6" strokeLinecap="round" className="stroke-emerald-700 dark:stroke-emerald-500" />
                <circle cx="550" cy="48" r="14" className="fill-emerald-800 dark:fill-emerald-400" />
                <path d="M562 92 L550 64 L532 72" fill="none" strokeWidth="6" strokeLinecap="round" className="stroke-emerald-800 dark:stroke-emerald-400" />
              </g>
            </svg>
          </div>

          {winner ? (
            <div className="space-y-5">
              <div className="rounded-xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 p-6 text-center space-y-3">
                <Trophy className="w-8 h-8 text-amber-500 mx-auto" />
                <h4 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {winner === 'left'
                    ? labels.leftWins
                    : winner === 'right'
                    ? labels.rightWins
                    : labels.drawWins}
                </h4>
                <p className="font-mono-num text-sm text-slate-700 dark:text-slate-300">
                  {leftScore} : {rightScore}
                </p>
                <button
                  type="button"
                  onClick={startMatch}
                  className="px-5 py-2.5 rounded-lg bg-teal-800 text-white text-xs font-semibold hover:bg-teal-900 cursor-pointer"
                >
                  {labels.playAgain}
                </button>
              </div>
              <MistakeAnalysisPanel mistakes={mistakes} />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* LEFT TEAM PANEL */}
              <div
                className={`rounded-xl border p-5 space-y-4 transition-opacity ${
                  leftFreeze > 0
                    ? 'border-sky-400 bg-sky-50/50 dark:bg-sky-950/30 opacity-75'
                    : 'border-teal-200 dark:border-teal-800 bg-slate-50/50 dark:bg-slate-900/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-teal-900 dark:text-teal-300">{labels.teamLeft}</span>
                  <div className="flex items-center gap-2 font-mono-num">
                    {leftStreak >= 2 && (
                      <span className="inline-flex items-center gap-1 text-amber-600 font-bold">
                        <Flame className="w-3.5 h-3.5" /> {leftStreak}/3
                      </span>
                    )}
                    {leftFreeze > 0 && (
                      <span className="inline-flex items-center gap-1 text-sky-700 dark:text-sky-300 font-bold">
                        <Snowflake className="w-3.5 h-3.5" /> {labels.frozen}
                      </span>
                    )}
                    <span>
                      {Math.min(leftIdx + 1, leftPool.length)}/{leftPool.length}
                    </span>
                  </div>
                </div>

                {leftQ ? (
                  <>
                    <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white leading-snug min-h-[3rem]">
                      {leftQ.question[lang]}
                    </p>
                    <div className="space-y-2">
                      {leftQ.options.map((opt, idx) => (
                        <button
                          key={idx}
                          type="button"
                          disabled={leftFreeze > 0}
                          onClick={() => handleAnswer('left', idx)}
                          className="w-full text-left px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111922] hover:border-teal-700 text-xs sm:text-sm font-medium flex items-start gap-2.5 min-h-[44px] cursor-pointer"
                        >
                          <span className="font-mono-num font-bold text-teal-800 dark:text-teal-400">
                            {idx + 1}.
                          </span>
                          <span>{opt[lang]}</span>
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <p className="text-xs text-slate-500">Completed</p>
                )}
              </div>

              {/* RIGHT TEAM PANEL */}
              <div
                className={`rounded-xl border p-5 space-y-4 transition-opacity ${
                  rightFreeze > 0
                    ? 'border-sky-400 bg-sky-50/50 dark:bg-sky-950/30 opacity-75'
                    : 'border-emerald-200 dark:border-emerald-800 bg-slate-50/50 dark:bg-slate-900/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-emerald-900 dark:text-emerald-300">
                    {labels.teamRight}
                  </span>
                  <div className="flex items-center gap-2 font-mono-num">
                    {rightStreak >= 2 && (
                      <span className="inline-flex items-center gap-1 text-amber-600 font-bold">
                        <Flame className="w-3.5 h-3.5" /> {rightStreak}/3
                      </span>
                    )}
                    {rightFreeze > 0 && (
                      <span className="inline-flex items-center gap-1 text-sky-700 dark:text-sky-300 font-bold">
                        <Snowflake className="w-3.5 h-3.5" /> {labels.frozen}
                      </span>
                    )}
                    <span>
                      {Math.min(rightIdx + 1, rightPool.length)}/{rightPool.length}
                    </span>
                  </div>
                </div>

                {rightQ ? (
                  <>
                    <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white leading-snug min-h-[3rem]">
                      {rightQ.question[lang]}
                    </p>
                    <div className="space-y-2">
                      {rightQ.options.map((opt, idx) => {
                        const keyLabels = ['7', '8', '9', '0'];
                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={vsCpu || rightFreeze > 0}
                            onClick={() => handleAnswer('right', idx)}
                            className="w-full text-left px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111922] hover:border-emerald-700 disabled:opacity-80 text-xs sm:text-sm font-medium flex items-start gap-2.5 min-h-[44px] cursor-pointer"
                          >
                            <span className="font-mono-num font-bold text-emerald-800 dark:text-emerald-400">
                              {keyLabels[idx] ?? idx + 1}.
                            </span>
                            <span>{opt[lang]}</span>
                          </button>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <p className="text-xs text-slate-500">Completed</p>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </GameShell>
  );
}
