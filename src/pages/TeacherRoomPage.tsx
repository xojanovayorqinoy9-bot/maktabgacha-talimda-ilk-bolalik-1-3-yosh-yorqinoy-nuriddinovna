import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import LZString from 'lz-string';
import { QRCodeSVG } from 'qrcode.react';
import {
  BookOpen,
  Check,
  Copy,
  Download,
  Edit3,
  Monitor,
  Pause,
  Play,
  Plus,
  QrCode,
  RotateCcw,
  Shuffle,
  Trash2,
  Upload,
  Users,
} from 'lucide-react';
import { useCourse } from '../context/CourseContext';
import { TOPIC_STATIONS } from '../data/curriculum';
import type { BloomLevel, QuizQuestion, SourceKind, SphereType } from '../types/course';

const ROSTER_STORAGE_KEY = 'mt_teacher_roster_v1';
const DEFAULT_ROSTER =
  'Aziza Karimova\nJavohir Tursunov\nMadina Sobirova\nSardor Alimov\nDilnoza Raximova\nBekzod Qodirov\nSevara Xasanova\nJasur Nematov';

export function TeacherRoomPage() {
  const {
    lang,
    t,
    projectorMode,
    toggleProjectorMode,
    progress,
    allQuestions,
    addCustomSource,
    addCustomQuestion,
    updateCustomQuestion,
    deleteCustomQuestion,
    importCustomQuestions,
  } = useCourse();

  /* ---------------- 1. Lecture Timer ---------------- */
  const [seconds, setSeconds] = useState(900);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');

  /* ---------------- 2. lz-string Compressed Share Link & QR Code ---------------- */
  const [copied, setCopied] = useState(false);
  const [showQr, setShowQr] = useState(true);

  const studentDirectUrl = useMemo(() => {
    const base =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}#/topic/ilk-bolalik-psixologiyasi`
        : '#/topic/ilk-bolalik-psixologiyasi';
    if (progress.customQuestions.length === 0) return base;
    const payload = LZString.compressToEncodedURIComponent(
      JSON.stringify({ questions: progress.customQuestions })
    );
    return `${base}?shared=${payload}`;
  }, [progress.customQuestions]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(studentDirectUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  /* ---------------- 3. Random Student Picker & Group Splitter ---------------- */
  const [rosterText, setRosterText] = useState<string>(() => {
    try {
      return localStorage.getItem(ROSTER_STORAGE_KEY) ?? DEFAULT_ROSTER;
    } catch {
      return DEFAULT_ROSTER;
    }
  });
  const [pickedStudent, setPickedStudent] = useState<string | null>(null);
  const [groupCount, setGroupCount] = useState(3);
  const [groups, setGroups] = useState<string[][]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(ROSTER_STORAGE_KEY, rosterText);
    } catch {
      // ignore
    }
  }, [rosterText]);

  const studentsList = useMemo(
    () =>
      rosterText
        .split(/[\n,;]+/)
        .map((s) => s.trim())
        .filter(Boolean),
    [rosterText]
  );

  const handlePickRandomStudent = () => {
    if (studentsList.length === 0) return;
    const chosen = studentsList[Math.floor(Math.random() * studentsList.length)];
    setPickedStudent(chosen);
  };

  const handleSplitGroups = () => {
    if (studentsList.length === 0) return;
    const shuffled = [...studentsList];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    const buckets: string[][] = Array.from({ length: Math.min(groupCount, shuffled.length) }, () => []);
    shuffled.forEach((student, idx) => {
      buckets[idx % buckets.length].push(student);
    });
    setGroups(buckets);
  };

  /* ---------------- 4. 50-Minute Lesson Plan ---------------- */
  const lessonPlanStages = [
    {
      min: '0–5 (5 min)',
      stage: {
        uz: '1. Hayotiy muammo (Hook) va Motivatsiya',
        ru: '1. Проблемная ситуация и мотивация',
        en: '1. Real-Life Hook & Activation',
      },
      method: 'Think-Pair-Share',
      activity: {
        uz: '1,5 yoshli bolaning «Men o‘zim!» va «Qoshiq bilan urish» videosi/stsenariysi muhokamasi',
        ru: 'Обсуждение кейса «Я сам!» и предметных действий ребёнка 1,5 лет',
        en: 'Paired brainstorm on a 20-month-old’s tool use and "I myself!" moment',
      },
    },
    {
      min: '5–20 (15 min)',
      stage: {
        uz: '2. Yangi nazariy material taqdimoti',
        ru: '2. Презентация новой теории',
        en: '2. Core Lecture & Animated Schema',
      },
      method: 'Insert + Proyektor Slaydlar',
      activity: {
        uz: 'Vigotskiy, Piaje, Elkonin va Erikson bo‘yicha 3 soha sxemasini proyektorda tahlil qilish',
        ru: 'Разбор трёх сфер развития и схем Выготского, Пиаже, Эльконина и Эриксона',
        en: 'Projector walkthrough of cognitive, personal, and emotional schemas',
      },
    },
    {
      min: '20–32 (12 min)',
      stage: {
        uz: '3. Kichik guruhlarda Case-tahlil va Taqriz',
        ru: '3. Кейс-анализ в малых группах',
        en: '3. Group Case Analysis & Bloom Tasks',
      },
      method: 'Jigsaw (Arra metodi)',
      activity: {
        uz: 'Guruhlar Blum 4–6 darajali case masalalarini yechadi va ilmiy tezislarni himoya qiladi',
        ru: 'Группы решают кейсы 4–6 уровней Блума и защищают аргументы',
        en: 'Jigsaw teams solve Bloom 4–6 scenarios and present evidence-based critiques',
      },
    },
    {
      min: '32–42 (10 min)',
      stage: {
        uz: '4. Interfaol o‘yin bilan mustahkamlash',
        ru: '4. Интерактивное закрепление в игре',
        en: '4. Gamified Arena Consolidation',
      },
      method: '«Arqon tortish» / «Bilimlar jangi»',
      activity: {
        uz: 'Ikki jamoa bitta ekranda (1–4 va 7–0) tezkor bellashadi, yakunda xatolar tahlil qilinadi',
        ru: 'Командный турнир на одном экране с итоговым разбором ошибок',
        en: 'Live 2-team Tug of War or Point Board followed by mistake review',
      },
    },
    {
      min: '42–47 (5 min)',
      stage: {
        uz: '5. Tezkor diagnostik nazorat',
        ru: '5. Экспресс-диагностика',
        en: '5. Rapid Diagnostic Checkpoint',
      },
      method: 'Fakt/Mif + 5 savollik mini-kviz',
      activity: {
        uz: 'Talabalar QR-kod orqali telefonidan testni yechib darhol izohni ko‘radi',
        ru: 'Студенты открывают тест по QR-коду со смартфонов',
        en: 'Students scan QR code to submit checkpoint quiz on phones',
      },
    },
    {
      min: '47–50 (3 min)',
      stage: {
        uz: '6. Refleksiya va Uyga vazifa',
        ru: '6. Рефлексия и домашнее задание',
        en: '6. Reflection & Scholarly Review Task',
      },
      method: 'BBB (Bilaman / Bilishni xohlayman / Bilib oldim)',
      activity: {
        uz: '1 ta ilmiy maqolaga Taqriz yozish va Psixologik test profilini yuklab olish',
        ru: 'Написание рецензии (тақриз) и сохранение психологического профиля',
        en: 'Assign 1 scholarly review (Taqriz) and export personal radar portfolio',
      },
    },
  ];

  /* ---------------- 5. 5 Pedagogical Methods Handbook ---------------- */
  const [activeMethodIdx, setActiveMethodIdx] = useState(0);
  const methodsHandbook = [
    {
      name: 'Think-Pair-Share',
      tag: { uz: 'Juftlikda fikrlash', ru: 'Думай–Обсуждай–Делись', en: 'Think-Pair-Share' },
      steps: {
        uz: '1 daqiqa yakka o‘ylash -> 2 daqiqa juftlikda muhokama -> 2 daqiqa auditoriyada taqdimot.',
        ru: '1 мин индивидуально -> 2 мин в паре -> 2 мин презентация группе.',
        en: '1m silent think -> 2m partner exchange -> 2m class synthesis.',
      },
      example: {
        uz: 'Misol (1–3 yosh): «Nima uchun 2 yoshli bola uxlashdan oldin aynan bitta ayiqchani talab qiladi?» Talabalar Boulbining «o‘tish ob’ekti / xavfsiz baza» tushunchasini bog‘lab javob beradi.',
        ru: 'Пример (1–3 года): «Почему двухлетка требует именно одного плюшевого мишку перед сном?» Студенты связывают это с привязанностью Боулби.',
        en: 'Example (1–3y): "Why does a 2-year-old insist on one specific blanket at naptime?" Students connect attachment security and object permanence.',
      },
    },
    {
      name: 'Jigsaw',
      tag: { uz: 'Arra metodi (Ekspert guruhlar)', ru: 'Метод «Пила» (Эксперты)', en: 'Jigsaw Expert Groups' },
      steps: {
        uz: 'Har bir guruh bitta nazariy bo‘limni (Piaje, Vigotskiy, Elkonin yoki Erikson) chuqur o‘rganib, so‘ng aralash guruhda boshqalarga tushuntiradi.',
        ru: 'Каждая группа изучает одного теоретика (Пиаже, Выготский, Эльконин, Эриксон), затем обучает участников других групп.',
        en: 'Each group masters one theorist (Piaget, Vygotsky, Elkonin, Erikson), then regroups to teach peers.',
      },
      example: {
        uz: 'Misol: 1-guruh — Sensoromotorika, 2-guruh — Qurolli harakatlar, 3-guruh — 3 yosh inqirozi. Yakunda har bir talaba barcha 3 sohani yaxlit bog‘laydi.',
        ru: 'Пример: 1 группа — Сенсомоторика, 2 — Орудийные действия, 3 — Кризис 3 лет. На выходе все видят целостную картину.',
        en: 'Example: Group A covers sensory standards, B covers tool actions, C covers Age 3 Crisis—merging into a complete case plan.',
      },
    },
    {
      name: 'Klaster',
      tag: { uz: 'Tarmoqli g‘oyalar xaritasi', ru: 'Кластер (Сеть понятий)', en: 'Concept Clustering' },
      steps: {
        uz: 'Markazga asosiy atama yoziladi («3 yosh inqirozi») va atrofidan sabablar, belgilar hamda tarbiyachi yordamlari shoxobcha qilib chiziladi.',
        ru: 'В центре — ключевое понятие («Кризис 3 лет»), вокруг — ветви симптомов, причин и стратегий воспитателя.',
        en: 'Place core concept at center ("Age 3 Crisis") and branch out symptoms, developmental roots, and ZPD scaffolding.',
      },
      example: {
        uz: 'Misol: Vigotskiyning 7 ta belgisi (negativizm, o‘jarlik, qaysarlik, o‘zboshimchalik, norozilik, qadrsizlantirish, despotizm) klaster shaklida chiziladi.',
        ru: 'Пример: 7 симптомов Выготского связываются с конкретными бытовыми ситуациями в яслях.',
        en: 'Example: Branch Vygotsky’s 7 crisis symptoms directly into practical daycare mealtime and dressing routines.',
      },
    },
    {
      name: 'Insert',
      tag: { uz: 'Belgilar bilan o‘qish (V / + / - / ?)', ru: 'Инсерт (Маркировка текста)', en: 'INSERT Active Reading' },
      steps: {
        uz: 'Ilmiy maqola yoki tezisni o‘qishda: [V] Bilardim, [+] Yangi ma’lumot, [-] Qarashimga zid, [?] Aniqlashtirish kerak.',
        ru: 'Чтение статьи с пометками: [V] Знаю, [+] Новое, [-] Спорю, [?] Непонятно.',
        en: 'Annotate scholarly texts with: [V] Known, [+] New insight, [-] Challenges myth, [?] Needs clarification.',
      },
      example: {
        uz: 'Misol: M. I. Lisinaning muloqot shakllari tezisini o‘qib, [-] belgisini «1–3 yoshda nutq o‘zi paydo bo‘ladi» degan mifga qo‘yish.',
        ru: 'Пример: читая тезисы М. И. Лисиной, поставить [-] к мифу о том, что речь развивается без делового общения.',
        en: 'Example: Mark [-] against the misconception that vocabulary grows passively from screens without joint adult action.',
      },
    },
    {
      name: 'BBB',
      tag: { uz: 'Bilaman / Bilishni xohlayman / Bilib oldim', ru: 'ЗХУ (Знаю / Хочу / Узнал)', en: 'KWL Chart' },
      steps: {
        uz: 'Dars boshida 1–2-ustunlar to‘ldiriladi; dars oxirida 3-ustun («Bilib oldim») yoziladi.',
        ru: 'До лекции заполняются графы «Знаю» и «Хочу узнать», после — «Узнал».',
        en: 'Fill Know & Want columns pre-lecture; complete Learned column after game and quiz.',
      },
      example: {
        uz: 'Misol: «Bilardim: bola 2 yoshda gapiradi» -> «Bilib oldim: 1,5 yoshda xolofrazadan 2 yoshda nutq va tafakkur kesishuviga o‘tiladi».',
        ru: 'Пример: «Знал: в 2 года говорит» -> «Узнал: переход от голофразы к пересечению мышления и речи».',
        en: 'Example: "Knew: toddlers talk at 2" -> "Learned: shift from holophrases to Vygotskian thought-speech intersection."',
      },
    },
  ];

  /* ---------------- 6. Custom Question Bank CRUD + Export/Import ---------------- */
  const [editingId, setEditingId] = useState<string | null>(null);
  const [qTopicId, setQTopicId] = useState<string>(TOPIC_STATIONS[0].id);
  const [qBloom, setQBloom] = useState<BloomLevel>('analyze');
  const [qSphere, setQSphere] = useState<SphereType>('cognitive');
  const [qText, setQText] = useState('');
  const [opt0, setOpt0] = useState('');
  const [opt1, setOpt1] = useState('');
  const [opt2, setOpt2] = useState('');
  const [opt3, setOpt3] = useState('');
  const [correctIdx, setCorrectIdx] = useState(0);
  const [qExpl, setQExpl] = useState('');
  const [qNotice, setQNotice] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const resetQForm = () => {
    setEditingId(null);
    setQText('');
    setOpt0('');
    setOpt1('');
    setOpt2('');
    setOpt3('');
    setCorrectIdx(0);
    setQExpl('');
  };

  const handleSaveQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qText.trim() || !opt0.trim() || !opt1.trim() || !opt2.trim() || !opt3.trim()) return;
    const mk = (val: string) => ({ uz: val.trim(), ru: val.trim(), en: val.trim() });
    const payload = {
      topicId: qTopicId,
      bloomLevel: qBloom,
      sphere: qSphere,
      question: mk(qText),
      options: [mk(opt0), mk(opt1), mk(opt2), mk(opt3)],
      correctIndex: correctIdx,
      explanation: mk(qExpl || qText),
    };
    if (editingId) {
      updateCustomQuestion(editingId, payload);
      setQNotice(lang === 'uz' ? 'Savol yangilandi!' : lang === 'ru' ? 'Вопрос обновлён!' : 'Question updated!');
    } else {
      addCustomQuestion(payload);
      setQNotice(lang === 'uz' ? 'Savol qo‘shildi!' : lang === 'ru' ? 'Вопрос добавлен!' : 'Question added!');
    }
    resetQForm();
    setTimeout(() => setQNotice(''), 2500);
  };

  const handleEditClick = (q: QuizQuestion) => {
    setEditingId(q.id);
    setQTopicId(q.topicId ?? TOPIC_STATIONS[0].id);
    setQBloom(q.bloomLevel);
    setQSphere(q.sphere === 'synthesis' ? 'cognitive' : q.sphere);
    setQText(q.question[lang]);
    setOpt0(q.options[0]?.[lang] ?? '');
    setOpt1(q.options[1]?.[lang] ?? '');
    setOpt2(q.options[2]?.[lang] ?? '');
    setOpt3(q.options[3]?.[lang] ?? '');
    setCorrectIdx(q.correctIndex);
    setQExpl(q.explanation[lang]);
  };

  const handleExportQuestions = () => {
    const dataToExport =
      progress.customQuestions.length > 0 ? progress.customQuestions : allQuestions;
    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `maktabgacha-savollar-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const list = Array.isArray(parsed)
          ? parsed
          : Array.isArray(parsed?.questions)
          ? parsed.questions
          : [];
        const count = importCustomQuestions(list);
        setQNotice(
          lang === 'uz'
            ? `${count} ta savol import qilindi!`
            : lang === 'ru'
            ? `Импортировано вопросов: ${count}`
            : `Imported ${count} questions!`
        );
        setTimeout(() => setQNotice(''), 3000);
      } catch {
        setQNotice('JSON format xato');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  /* ---------------- 7. Add Custom Scientific Source ---------------- */
  const [author, setAuthor] = useState('');
  const [year, setYear] = useState('2025');
  const [kind, setKind] = useState<SourceKind>('article');
  const [title, setTitle] = useState('');
  const [publisher, setPublisher] = useState('');
  const [thesis, setThesis] = useState('');
  const [addedFeedback, setAddedFeedback] = useState(false);

  const handleAddSource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !title.trim() || !thesis.trim()) return;
    addCustomSource({
      kind,
      author: author.trim(),
      year: year.trim(),
      title: { uz: title.trim(), ru: title.trim(), en: title.trim() },
      publisher: publisher.trim() || 'Academic Press',
      annotation: { uz: thesis.trim(), ru: thesis.trim(), en: thesis.trim() },
      keyThesis: { uz: thesis.trim(), ru: thesis.trim(), en: thesis.trim() },
      topicId: 'ilk-bolalik-psixologiyasi',
    });
    setAuthor('');
    setTitle('');
    setPublisher('');
    setThesis('');
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  const discussionPrompts =
    lang === 'uz'
      ? [
          '1. Nima uchun 2 yoshli bolaga bir vaqtning o‘zida 5 ta o‘yinchoq emas, 2 ta muqobil tanlov berish samarali?',
          '2. Vigotskiyning 7 ta inqiroz belgisidan qaysi biri bog‘cha guruhida ko‘proq uchraydi va nega?',
          '3. Predmetli faoliyatdan rolli o‘yinga o‘tish momentini tarbiyachi qanday payqashi mumkin?',
        ]
      : lang === 'ru'
      ? [
          '1. Почему ребёнку 2 лет эффективнее предлагать выбор из 2 вариантов, а не из 5?',
          '2. Какой из 7 симптомов кризиса 3 лет по Выготскому чаще всего проявляется в ясельной группе?',
          '3. По каким признакам воспитатель видит переход от предметной деятельности к сюжетно-ролевой игре?',
        ]
      : [
          '1. Why is offering a 2-year-old two bounded choices more effective than open-ended choice?',
          '2. Which of Vygotsky’s 7 crisis symptoms appears most often during nursery routines?',
          '3. How can an educator recognize the transition from object manipulation to symbolic role-play?',
        ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10"
    >
      <div className="max-w-3xl space-y-2">
        <p className="text-xs font-semibold text-teal-800 dark:text-teal-400">{t.teacher.kicker}</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          {t.teacher.title}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          {t.teacher.lead}
        </p>
      </div>

      {/* 1. Top Tools Grid: Projector + Timer + Compressed Share Link & QR */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 space-y-4">
          <div className="flex items-center gap-2 text-teal-800 dark:text-teal-400">
            <Monitor className="w-5 h-5" />
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {t.teacher.projectorCardTitle}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {t.teacher.projectorCardDesc}
          </p>
          <button
            type="button"
            onClick={toggleProjectorMode}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              projectorMode
                ? 'bg-amber-600 text-white'
                : 'bg-teal-800 text-white hover:bg-teal-900'
            }`}
          >
            {t.teacher.toggleProjector}
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            {t.teacher.timerLabel}
          </h2>
          <p className="font-mono-num text-4xl font-bold text-slate-900 dark:text-white">
            {mins}:{secs}
          </p>
          <div className="flex flex-wrap items-center gap-1.5">
            {[5, 10, 15, 50].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setRunning(false);
                  setSeconds(m * 60);
                }}
                className="px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 text-[11px] font-mono-num hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                {m}m
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal-800 text-white text-xs font-semibold hover:bg-teal-900 cursor-pointer"
            >
              {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{running ? t.teacher.pauseTimer : t.teacher.startTimer}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setSeconds(900);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.teacher.resetTimer}</span>
            </button>
          </div>
        </div>

        {/* Compressed lz-string Share Link & QR Code */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {t.teacher.shareCardTitle}
            </h2>
            <button
              type="button"
              onClick={() => setShowQr((s) => !s)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800 dark:text-teal-400 hover:underline cursor-pointer"
            >
              <QrCode className="w-4 h-4" />
              <span>QR</span>
            </button>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {progress.customQuestions.length > 0
              ? lang === 'uz'
                ? `Havola ichida ${progress.customQuestions.length} ta qo‘shilgan savolingiz ham siqilgan (lz-string) holda uzatiladi.`
                : lang === 'ru'
                ? `Ссылка включает ${progress.customQuestions.length} ваших вопросов в сжатом виде (lz-string).`
                : `Link includes ${progress.customQuestions.length} custom questions compressed via lz-string.`
              : t.teacher.shareCardDesc}
          </p>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={studentDirectUrl}
              className="flex-1 min-w-0 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs font-mono-num text-slate-700 dark:text-slate-300"
            />
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal-800 text-white text-xs font-semibold hover:bg-teal-900 shrink-0 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? t.teacher.copiedNotice : t.teacher.copyLinkBtn}</span>
            </button>
          </div>
          {showQr && (
            <div className="pt-2 flex justify-center">
              <div className="bg-white p-3 rounded-xl border border-slate-200">
                <QRCodeSVG value={studentDirectUrl} size={136} />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 2. 50-Minute Lesson Plan */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            {lang === 'uz'
              ? '50 daqiqalik namunaviy dars rejasi (1-kurs)'
              : lang === 'ru'
              ? 'План академического занятия (50 минут)'
              : '50-Minute Structured Lesson Plan'}
          </h2>
          <span className="font-mono-num text-xs font-semibold text-teal-800 dark:text-teal-400">
            50 min
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                <th className="py-2.5 pr-4 font-semibold">Vaqt</th>
                <th className="py-2.5 pr-4 font-semibold">Bosqich</th>
                <th className="py-2.5 pr-4 font-semibold">Metod / O‘yin</th>
                <th className="py-2.5 font-semibold">Amaliy mazmun</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-200">
              {lessonPlanStages.map((row, idx) => (
                <tr key={idx}>
                  <td className="py-3 pr-4 font-mono-num font-semibold text-teal-800 dark:text-teal-400 whitespace-nowrap">
                    {row.min}
                  </td>
                  <td className="py-3 pr-4 font-semibold">{row.stage[lang]}</td>
                  <td className="py-3 pr-4 font-medium text-amber-800 dark:text-amber-300 whitespace-nowrap">
                    {row.method}
                  </td>
                  <td className="py-3">{row.activity[lang]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Methods Handbook + Random Student Picker & Group Splitter */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 space-y-5">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-teal-800 dark:text-teal-400" />
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {lang === 'uz'
                ? 'Interfaol metodlar qo‘llanmasi (5 metod)'
                : lang === 'ru'
                ? 'Справочник интерактивных методов (5 методов)'
                : 'Active Teaching Methods Handbook'}
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {methodsHandbook.map((m, idx) => (
              <button
                key={m.name}
                type="button"
                onClick={() => setActiveMethodIdx(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  activeMethodIdx === idx
                    ? 'bg-teal-800 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {m.name}
              </button>
            ))}
          </div>

          {methodsHandbook[activeMethodIdx] && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/50 p-5 space-y-3 text-sm">
              <p className="font-bold text-teal-900 dark:text-teal-300">
                {methodsHandbook[activeMethodIdx].name} — {methodsHandbook[activeMethodIdx].tag[lang]}
              </p>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {methodsHandbook[activeMethodIdx].steps[lang]}
              </p>
              <p className="text-xs text-emerald-900 dark:text-emerald-300 pt-2 border-t border-slate-200 dark:border-slate-800 leading-relaxed">
                {methodsHandbook[activeMethodIdx].example[lang]}
              </p>
            </div>
          )}
        </section>

        {/* Random Student Picker & Group Splitter */}
        <section className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {lang === 'uz'
                ? 'Tasodifiy talaba va Guruhlarga bo‘lish'
                : lang === 'ru'
                ? 'Случайный выбор студента и группы'
                : 'Random Student & Group Splitter'}
            </h2>
          </div>

          <textarea
            rows={4}
            value={rosterText}
            onChange={(e) => setRosterText(e.target.value)}
            placeholder="Talabalar ro‘yxati (har bir satrda bitta ism)..."
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3 text-xs text-slate-900 dark:text-white"
          />

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePickRandomStudent}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal-800 hover:bg-teal-900 text-white text-xs font-semibold cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>{lang === 'uz' ? 'Tasodifiy talaba' : lang === 'ru' ? 'Выбрать студента' : 'Pick Student'}</span>
            </button>

            <div className="inline-flex items-center gap-1.5">
              <select
                value={groupCount}
                onChange={(e) => setGroupCount(Number(e.target.value))}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2 py-2 text-xs font-mono-num text-slate-900 dark:text-white"
              >
                {[2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n} guruh
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleSplitGroups}
                className="px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold cursor-pointer"
              >
                {lang === 'uz' ? 'Guruhlash' : lang === 'ru' ? 'Разделить' : 'Split Groups'}
              </button>
            </div>
          </div>

          {pickedStudent && (
            <div className="rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 p-3 text-center">
              <p className="text-[11px] text-amber-800 dark:text-amber-300 font-semibold">
                {lang === 'uz' ? 'Tanlangan talaba:' : lang === 'ru' ? 'Выбранный студент:' : 'Selected:'}
              </p>
              <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {pickedStudent}
              </p>
            </div>
          )}

          {groups.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {groups.map((grp, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 p-2.5 text-xs space-y-1"
                >
                  <p className="font-bold text-teal-800 dark:text-teal-400">#{i + 1}-Guruh</p>
                  <p className="text-slate-700 dark:text-slate-300">{grp.join(', ')}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* 4. Question Bank CRUD + JSON Export / Import */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {lang === 'uz'
                ? 'Savollar bazasi boshqaruvi (Qo‘shish / Tahrirlash / JSON)'
                : lang === 'ru'
                ? 'Управление базой вопросов (Добавить / Изменить / JSON)'
                : 'Question Bank Manager (Add / Edit / JSON)'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono-num mt-1">
              Jami savollar: {allQuestions.length} (Shaxsiy qo‘shilgan: {progress.customQuestions.length})
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportQuestions}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>JSON Export</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>JSON Import</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleImportJson}
              className="hidden"
            />
          </div>
        </div>

        <form onSubmit={handleSaveQuestion} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Mavzu</label>
            <select
              value={qTopicId}
              onChange={(e) => setQTopicId(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-white"
            >
              {TOPIC_STATIONS.map((st) => (
                <option key={st.id} value={st.id}>
                  {st.number}. {st.title[lang]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Blum darajasi</label>
            <select
              value={qBloom}
              onChange={(e) => setQBloom(e.target.value as BloomLevel)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-white"
            >
              <option value="analyze">{t.topic.practice.bloomBadge.analyze}</option>
              <option value="evaluate">{t.topic.practice.bloomBadge.evaluate}</option>
              <option value="create">{t.topic.practice.bloomBadge.create}</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Soha</label>
            <select
              value={qSphere}
              onChange={(e) => setQSphere(e.target.value as SphereType)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-white"
            >
              <option value="cognitive">{t.home.spheres.cognitiveTitle}</option>
              <option value="personal">{t.home.spheres.personalTitle}</option>
              <option value="emotional">{t.home.spheres.emotionalTitle}</option>
            </select>
          </div>

          <div className="sm:col-span-3">
            <label className="block text-xs font-semibold mb-1">Savol matni</label>
            <input
              type="text"
              required
              value={qText}
              onChange={(e) => setQText(e.target.value)}
              placeholder="Masalan: L. S. Vigotskiy bo‘yicha 3 yosh inqirozida..."
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white"
            />
          </div>

          {[
            { val: opt0, set: setOpt0, idx: 0 },
            { val: opt1, set: setOpt1, idx: 1 },
            { val: opt2, set: setOpt2, idx: 2 },
            { val: opt3, set: setOpt3, idx: 3 },
          ].map((item) => (
            <div key={item.idx} className="sm:col-span-1">
              <label className="flex items-center justify-between text-xs font-semibold mb-1">
                <span>Variant {item.idx + 1}</span>
                <label className="inline-flex items-center gap-1 cursor-pointer text-teal-800 dark:text-teal-400">
                  <input
                    type="radio"
                    name="correctIdx"
                    checked={correctIdx === item.idx}
                    onChange={() => setCorrectIdx(item.idx)}
                    className="accent-teal-700"
                  />
                  <span>To‘g‘ri</span>
                </label>
              </label>
              <input
                type="text"
                required
                value={item.val}
                onChange={(e) => item.set(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-white"
              />
            </div>
          ))}

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold mb-1">Metodik izoh (tushuntirish)</label>
            <input
              type="text"
              value={qExpl}
              onChange={(e) => setQExpl(e.target.value)}
              placeholder="Javobdan keyin ko‘rinadigan ilmiy izoh..."
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div className="sm:col-span-3 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-teal-800 hover:bg-teal-900 text-white text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>
                {editingId
                  ? lang === 'uz'
                    ? 'Saqlash (Tahrir)'
                    : 'Save Changes'
                  : lang === 'uz'
                  ? 'Savolni bazaga qo‘shish'
                  : 'Add Question'}
              </span>
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetQForm}
                className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
              >
                Bekor qilish
              </button>
            )}
            {qNotice && (
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                {qNotice}
              </span>
            )}
          </div>
        </form>

        {progress.customQuestions.length > 0 && (
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Qo‘shilgan shaxsiy savollar ({progress.customQuestions.length})
            </h3>
            <div className="space-y-2">
              {progress.customQuestions.map((cq) => (
                <div
                  key={cq.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 p-3.5 flex items-center justify-between gap-4 text-xs"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-900 dark:text-white truncate">
                      {cq.question[lang]}
                    </p>
                    <p className="text-slate-500 dark:text-slate-400 font-mono-num">
                      {cq.topicId} · {cq.options[cq.correctIndex]?.[lang]}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleEditClick(cq)}
                      className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                      aria-label="Edit"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCustomQuestion(cq.id)}
                      className="p-2 rounded-lg border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/30 cursor-pointer"
                      aria-label="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 5. Discussion Prompts & Bloom Rubric */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            {t.teacher.discussionTitle}
          </h2>
          <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
            {discussionPrompts.map((p, i) => (
              <li
                key={i}
                className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200/60 dark:border-slate-800"
              >
                {p}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            {t.teacher.rubricTitle}
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                  <th className="py-2 pr-3 font-semibold">Blum</th>
                  <th className="py-2 pr-3 font-semibold">Mezon</th>
                  <th className="py-2 font-semibold font-mono-num">Ball</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                <tr>
                  <td className="py-2.5 pr-3 font-semibold">Tahlil (4)</td>
                  <td className="py-2.5 pr-3">Vigotskiy va Elkonin tushunchalari bilan sabab-oqibatni ajratish</td>
                  <td className="py-2.5 font-mono-num">0–30</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-3 font-semibold">Baholash (5)</td>
                  <td className="py-2.5 pr-3">Pedagogik qarorni dalillar va xavfsizlik etikasi bilan asoslash</td>
                  <td className="py-2.5 font-mono-num">0–35</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-3 font-semibold">Yaratish (6)</td>
                  <td className="py-2.5 pr-3">1–3 yosh guruhi uchun yangi rivojlantiruvchi ssenariy tuzish</td>
                  <td className="py-2.5 font-mono-num">0–35</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* 6. Add Custom Scientific Source Form */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111922] p-6 sm:p-8 space-y-5">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          {t.teacher.addSourceTitle}
        </h2>
        <form onSubmit={handleAddSource} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">{t.teacher.authorLabel}</label>
            <input
              type="text"
              required
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">{t.teacher.yearLabel}</label>
            <input
              type="text"
              required
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm font-mono-num text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">{t.teacher.kindLabel}</label>
            <select
              value={kind}
              onChange={(e) => setKind(e.target.value as SourceKind)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white"
            >
              <option value="book">{t.topic.lesson.filterBook}</option>
              <option value="article">{t.topic.lesson.filterArticle}</option>
              <option value="thesis">{t.topic.lesson.filterThesis}</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold mb-1">{t.teacher.sourceTitleLabel}</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">{t.teacher.publisherLabel}</label>
            <input
              type="text"
              value={publisher}
              onChange={(e) => setPublisher(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white"
            />
          </div>
          <div className="sm:col-span-2 lg:col-span-3">
            <label className="block text-xs font-semibold mb-1">{t.teacher.thesisLabel}</label>
            <textarea
              required
              rows={2}
              value={thesis}
              onChange={(e) => setThesis(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3 text-sm text-slate-900 dark:text-white"
            />
          </div>
          <div className="sm:col-span-2 lg:col-span-3 flex items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-teal-800 hover:bg-teal-900 text-white text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{t.teacher.addSourceBtn}</span>
            </button>
            {addedFeedback && (
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                {t.topic.practice.savedNotice}
              </span>
            )}
          </div>
        </form>
      </section>
    </motion.div>
  );
}
