import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpDown,
  Compass,
  Disc,
  Flag,
  Grid,
  Layers,
  Link2,
  Search,
  Sparkles,
  Swords,
  Users,
  Zap,
} from 'lucide-react';
import { useCourse } from '../context/CourseContext';
import {
  BloomSprintGame,
  CrisisSimulatorGame,
  MemoryMatchGame,
  MilestoneSorterGame,
} from '../components/GamesSuite';
import { TugOfWarGame } from '../components/TugOfWarGame';
import {
  BossBattleGame,
  DetectiveCaseGame,
  KnowledgeBoardGame,
  SequenceBuilderGame,
  TeamRaceGame,
  TermMatchPairsGame,
  WheelOfFortuneGame,
} from '../components/ArenaExtraGames';

type ArenaGameId =
  | 'tug_of_war'
  | 'boss_battle'
  | 'wheel'
  | 'term_match'
  | 'sequence'
  | 'knowledge_board'
  | 'team_race'
  | 'detective_case'
  | 'memory'
  | 'sorter'
  | 'crisis'
  | 'bloom';

export function GamesArenaPage() {
  const { lang, t, progress } = useCourse();
  const [activeGame, setActiveGame] = useState<ArenaGameId | null>(null);

  const games: {
    id: ArenaGameId;
    category: 'battle' | 'thematic' | 'lab';
    title: string;
    desc: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'tug_of_war',
      category: 'battle',
      title:
        lang === 'uz'
          ? 'Arqon tortish (2 jamoa / Kompyuter)'
          : lang === 'ru'
          ? 'Перетягивание каната (2 команды / AI)'
          : 'Academic Tug of War (2 Teams / AI)',
      desc:
        lang === 'uz'
          ? 'Ikki jamoa bitta ekranda (1–4 va 7–0 klaviatura yoki sensor): 3 ketma-ket javob kuchli tortish beradi, xato 2 soniya muzlatadi.'
          : lang === 'ru'
          ? 'Две команды на одном экране (клавиши 1–4 и 7–0 или касание): серия из 3 ответов даёт рывок, ошибка замораживает на 2с.'
          : 'Two teams on one screen (1–4 & 7–0 keys or touch): 3-streak grants a power pull; errors freeze for 2 seconds.',
      icon: <Users className="w-5 h-5 text-teal-800 dark:text-teal-400" />,
    },
    {
      id: 'boss_battle',
      category: 'thematic',
      title:
        lang === 'uz'
          ? 'Boss jangi: Ilk bolalik miflari'
          : lang === 'ru'
          ? 'Битва с боссом: Король мифов'
          : 'Boss Battle: Toddlerhood Myths',
      desc:
        lang === 'uz'
          ? 'Barcha 4 mavzudan aralash savollar orqali jamoa yoki yakka holda «Miflar bossi»ni mag‘lub eting.'
          : lang === 'ru'
          ? 'Победите босса мифов, отвечая на вопросы из всех 4 тем в командном или соло режиме.'
          : 'Defeat the Myths Boss using mixed questions from all 4 modules in team or solo mode.',
      icon: <Swords className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
    },
    {
      id: 'wheel',
      category: 'thematic',
      title:
        lang === 'uz'
          ? 'Omad g‘ildiragi'
          : lang === 'ru'
          ? 'Колесо удачи'
          : 'Wheel of Fortune',
      desc:
        lang === 'uz'
          ? 'G‘ildirakni aylantiring, ball koeffitsientini qo‘lga kiriting va savolga javob bering.'
          : lang === 'ru'
          ? 'Вращайте колесо, получайте бонусы и отвечайте на вопросы по психологии детства.'
          : 'Spin the wheel for point bonuses, then answer developmental psychology questions.',
      icon: <Disc className="w-5 h-5 text-teal-700 dark:text-teal-400" />,
    },
    {
      id: 'term_match',
      category: 'thematic',
      title:
        lang === 'uz'
          ? 'Juftini top: Atama va Ta’rif'
          : lang === 'ru'
          ? 'Найди пару: Термин и определение'
          : 'Match Pairs: Terms & Definitions',
      desc:
        lang === 'uz'
          ? '60 soniya ichida ZBR, negativizm, xolofraza, qurolli harakat va xavfsiz baza tushunchalarini juftlang.'
          : lang === 'ru'
          ? 'За 60 секунд соедините ключевые термины (ЗБР, голофраза, негативизм) с их определениями.'
          : 'Pair key concepts (ZPD, holophrase, negativism, secure base) with definitions under 60s.',
      icon: <Link2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />,
    },
    {
      id: 'sequence',
      category: 'thematic',
      title:
        lang === 'uz'
          ? 'Ketma-ketlikni tuz (1–3 yosh)'
          : lang === 'ru'
          ? 'Собери последовательность (1–3 года)'
          : 'Sequence Builder (Ages 1–3)',
      desc:
        lang === 'uz'
          ? '12 oydan 3 yoshgacha rivojlanish bosqichlarini sudrab yoki strelkalar bilan xronologik tartibga keltiring.'
          : lang === 'ru'
          ? 'Расставьте этапы от 12 месяцев до 3 лет в верной хронологии перетаскиванием или кнопками.'
          : 'Order developmental milestones from 12 to 36 months using drag-and-drop or arrow controls.',
      icon: <ArrowUpDown className="w-5 h-5 text-teal-700 dark:text-teal-400" />,
    },
    {
      id: 'knowledge_board',
      category: 'thematic',
      title:
        lang === 'uz'
          ? 'Bilimlar jangi (100–500 taxta)'
          : lang === 'ru'
          ? 'Битва знаний (Табло 100–500)'
          : 'Knowledge Battle (100–500 Board)',
      desc:
        lang === 'uz'
          ? '4 kategoriya va 100 dan 500 ballgacha bo‘lgan katakchalarni tanlab auditoriya viktorinasi o‘tkazing.'
          : lang === 'ru'
          ? 'Командная викторина с 4 категориями и ячейками от 100 до 500 баллов.'
          : 'Classroom jeopardy-style board with 4 categories and 100–500 point questions.',
      icon: <Grid className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
    },
    {
      id: 'team_race',
      category: 'thematic',
      title:
        lang === 'uz'
          ? 'Jamoalar poygasi: Marraga qadam'
          : lang === 'ru'
          ? 'Гонка команд к финишу'
          : 'Team Race to Mastery',
      desc:
        lang === 'uz'
          ? 'To‘g‘ri javoblar jamoa qahramonini marra bayrog‘iga yaqinlashtiradi (5 qadam — g‘alaba!).'
          : lang === 'ru'
          ? 'Каждый верный ответ продвигает команду к финишу — побеждает первый, кто сделает 5 шагов.'
          : 'Correct answers advance runners step by step toward the finish flag (first to 5 wins).',
      icon: <Flag className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />,
    },
    {
      id: 'detective_case',
      category: 'thematic',
      title:
        lang === 'uz'
          ? 'Detektiv Case: Bog‘cha sirini ochish'
          : lang === 'ru'
          ? 'Детектив-кейс: Расследование'
          : 'Detective Case: Classroom Clues',
      desc:
        lang === 'uz'
          ? '3 ta dalilni (kuzatuv, ota-ona intervyusi, nutq tahlili) ochib, 2 bosqichli pedagogik qaror chiqaring.'
          : lang === 'ru'
          ? 'Изучите 3 улики (наблюдение, интервью, речь) и примите верное диагностическое решение.'
          : 'Inspect 3 field clues (observation, parent interview, speech) and solve a 2-step case.',
      icon: <Search className="w-5 h-5 text-teal-800 dark:text-teal-400" />,
    },
    {
      id: 'memory',
      category: 'lab',
      title: t.arena.games.memoryTitle,
      desc: t.arena.games.memoryDesc,
      icon: <Layers className="w-5 h-5 text-teal-700 dark:text-teal-400" />,
    },
    {
      id: 'sorter',
      category: 'lab',
      title: t.arena.games.sorterTitle,
      desc: t.arena.games.sorterDesc,
      icon: <Compass className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />,
    },
    {
      id: 'crisis',
      category: 'lab',
      title: t.arena.games.crisisTitle,
      desc: t.arena.games.crisisDesc,
      icon: <Sparkles className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
    },
    {
      id: 'bloom',
      category: 'lab',
      title: t.arena.games.bloomTitle,
      desc: t.arena.games.bloomDesc,
      icon: <Zap className="w-5 h-5 text-teal-700 dark:text-teal-400" />,
    },
  ];

  const [filterCat, setFilterCat] = useState<'all' | 'battle' | 'thematic' | 'lab'>('all');
  const visibleGames =
    filterCat === 'all' ? games : games.filter((g) => g.category === filterCat);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold text-teal-800 dark:text-teal-400">{t.arena.kicker}</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            {t.arena.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {t.arena.lead}
          </p>
        </div>

        {!activeGame && (
          <div className="inline-flex flex-wrap p-1 rounded-xl bg-slate-200/80 dark:bg-slate-800/80 gap-1 self-start">
            {(
              [
                {
                  k: 'all',
                  l: lang === 'uz' ? 'Barchasi (12)' : lang === 'ru' ? 'Все (12)' : 'All (12)',
                },
                {
                  k: 'battle',
                  l: lang === 'uz' ? 'Arqon tortish' : lang === 'ru' ? 'Канат' : 'Tug of War',
                },
                {
                  k: 'thematic',
                  l: lang === 'uz' ? 'Tematik arena (7)' : lang === 'ru' ? 'Тематические (7)' : 'Thematic (7)',
                },
                {
                  k: 'lab',
                  l: lang === 'uz' ? 'Laboratoriya (4)' : lang === 'ru' ? 'Лаборатория (4)' : 'Lab (4)',
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.k}
                type="button"
                onClick={() => setFilterCat(tab.k)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  filterCat === tab.k
                    ? 'bg-white dark:bg-slate-900 text-teal-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {tab.l}
              </button>
            ))}
          </div>
        )}
      </div>

      {activeGame ? (
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <button
              type="button"
              onClick={() => setActiveGame(null)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-teal-800 dark:text-teal-400 hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.arena.backToList}</span>
            </button>
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white truncate">
              {games.find((g) => g.id === activeGame)?.title}
            </h2>
          </div>

          {activeGame === 'tug_of_war' && <TugOfWarGame />}
          {activeGame === 'boss_battle' && <BossBattleGame />}
          {activeGame === 'wheel' && <WheelOfFortuneGame />}
          {activeGame === 'term_match' && <TermMatchPairsGame />}
          {activeGame === 'sequence' && <SequenceBuilderGame />}
          {activeGame === 'knowledge_board' && <KnowledgeBoardGame />}
          {activeGame === 'team_race' && <TeamRaceGame />}
          {activeGame === 'detective_case' && <DetectiveCaseGame />}
          {activeGame === 'memory' && <MemoryMatchGame />}
          {activeGame === 'sorter' && <MilestoneSorterGame />}
          {activeGame === 'crisis' && <CrisisSimulatorGame />}
          {activeGame === 'bloom' && <BloomSprintGame />}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleGames.map((game) => {
            const record = progress.gameScores[game.id];
            return (
              <div
                key={game.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    {game.icon}
                    <span className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                      {t.arena.bestScore}: {record ? record.bestScore : 0}
                    </span>
                  </div>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                    {game.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {game.desc}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveGame(game.id)}
                  className="self-start px-5 py-2.5 rounded-lg bg-teal-800 hover:bg-teal-900 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  {t.arena.playBtn}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
