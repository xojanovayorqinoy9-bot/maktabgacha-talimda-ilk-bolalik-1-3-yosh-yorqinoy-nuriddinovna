import type { Language } from '../types/course';

export const UI_TRANSLATIONS: Record<Language, {
  brand: string;
  nav: {
    home: string;
    map: string;
    arena: string;
    teacher: string;
    results: string;
    startCta: string;
  };
  toolbar: {
    language: string;
    lightMode: string;
    darkMode: string;
    projectorOn: string;
    projectorOff: string;
    xpLabel: string;
    directAccess: string;
  };
  home: {
    kicker: string;
    heroTitle: string;
    heroLead: string;
    primaryBtn: string;
    secondaryBtn: string;
    triadTitle: string;
    triadCaption: string;
    kpi: {
      topicsValue: string;
      topicsLabel: string;
      spheresValue: string;
      spheresLabel: string;
      bloomValue: string;
      bloomLabel: string;
      sourcesValue: string;
      sourcesLabel: string;
    };
    spheresSectionTitle: string;
    spheresSectionLead: string;
    spheres: {
      cognitiveTitle: string;
      cognitiveMeta: string;
      cognitiveDesc: string;
      personalTitle: string;
      personalMeta: string;
      personalDesc: string;
      emotionalTitle: string;
      emotionalMeta: string;
      emotionalDesc: string;
    };
    architectureTitle: string;
    architectureLead: string;
    modules: {
      lectureTitle: string;
      lectureDesc: string;
      caseTitle: string;
      caseDesc: string;
      gameTitle: string;
      gameDesc: string;
      psychTitle: string;
      psychDesc: string;
    };
    libraryPreviewTitle: string;
    libraryPreviewAction: string;
  };
  map: {
    kicker: string;
    title: string;
    lead: string;
    filterAll: string;
    filterInProgress: string;
    filterCompleted: string;
    stationLabel: string;
    starsLabel: string;
    xpLabel: string;
    slidesProgress: string;
    quizBest: string;
    notStarted: string;
    enterStation: string;
    quickTabs: {
      lesson: string;
      practice: string;
      game: string;
      test: string;
    };
    summaryTotalXp: string;
    summaryStars: string;
    summaryCompleted: string;
  };
  topic: {
    backToMap: string;
    tabs: {
      lesson: string;
      practice: string;
      game: string;
      test: string;
    };
    lesson: {
      slideDeckTitle: string;
      slideCounter: string;
      prevSlide: string;
      nextSlide: string;
      markComplete: string;
      completedMark: string;
      projectorTip: string;
      outcomesTitle: string;
      libraryTitle: string;
      searchPlaceholder: string;
      filterAll: string;
      filterBook: string;
      filterArticle: string;
      filterThesis: string;
      keyThesisLabel: string;
    };
    practice: {
      casesTitle: string;
      bloomBadge: Record<'analyze' | 'evaluate' | 'create', string>;
      questionsHeading: string;
      yourAnalysisLabel: string;
      yourAnalysisPlaceholder: string;
      saveAnalysisBtn: string;
      savedNotice: string;
      revealGuideline: string;
      hideGuideline: string;
      reviewTitle: string;
      reviewLead: string;
      selectSource: string;
      relevanceLabel: string;
      methodologyLabel: string;
      critiqueLabel: string;
      conclusionLabel: string;
      saveReviewBtn: string;
      savedReviewsHeading: string;
    };
    test: {
      psychTab: string;
      quizTab: string;
      psychTitle: string;
      psychLead: string;
      psychSubmit: string;
      psychRetake: string;
      psychAxes: {
        scaffolding: string;
        attunement: string;
        autonomy: string;
        crisis: string;
      };
      quizTitle: string;
      quizLead: string;
      checkAnswer: string;
      nextQuestion: string;
      finishQuiz: string;
      restartQuiz: string;
      correctLabel: string;
      incorrectLabel: string;
      resultHeadline: string;
      starsEarned: string;
    };
  };
  arena: {
    kicker: string;
    title: string;
    lead: string;
    games: {
      memoryTitle: string;
      memoryDesc: string;
      sorterTitle: string;
      sorterDesc: string;
      crisisTitle: string;
      crisisDesc: string;
      bloomTitle: string;
      bloomDesc: string;
    };
    bestScore: string;
    playBtn: string;
    backToList: string;
    scoreLabel: string;
    movesLabel: string;
    resetGame: string;
  };
  teacher: {
    kicker: string;
    title: string;
    lead: string;
    projectorCardTitle: string;
    projectorCardDesc: string;
    toggleProjector: string;
    timerLabel: string;
    startTimer: string;
    pauseTimer: string;
    resetTimer: string;
    shareCardTitle: string;
    shareCardDesc: string;
    copyLinkBtn: string;
    copiedNotice: string;
    addSourceTitle: string;
    authorLabel: string;
    yearLabel: string;
    kindLabel: string;
    sourceTitleLabel: string;
    publisherLabel: string;
    thesisLabel: string;
    addSourceBtn: string;
    rubricTitle: string;
    discussionTitle: string;
  };
  results: {
    kicker: string;
    title: string;
    lead: string;
    totalXp: string;
    totalStars: string;
    stationsDone: string;
    reviewsWritten: string;
    psychSectionTitle: string;
    psychEmpty: string;
    quizHistoryTitle: string;
    quizEmpty: string;
    reviewsSectionTitle: string;
    reviewsEmpty: string;
    printBtn: string;
    exportBtn: string;
    resetBtn: string;
    resetConfirm: string;
    confirmYes: string;
    confirmNo: string;
  };
  footer: {
    copyright: string;
    audience: string;
    storageNote: string;
  };
}> = {
  uz: {
    brand: 'Ilk Bolalik 1–3',
    nav: {
      home: 'Bosh sahifa',
      map: 'Mavzular xaritasi',
      arena: "O'yinlar arenasi",
      teacher: "O'qituvchi xonasi",
      results: 'Natijalarim',
      startCta: 'Darsni boshlash',
    },
    toolbar: {
      language: 'Til',
      lightMode: 'Yorug‘ rejim',
      darkMode: 'Qorong‘i rejim',
      projectorOn: 'Proyektor: Yoqilgan',
      projectorOff: 'Proyektor rejimi',
      xpLabel: 'XP',
      directAccess: "Ro'yxatdan o'tishsiz · LocalStorage",
    },
    home: {
      kicker: "Oliy ta'lim · 1-kurs · Maktabgacha ta'lim metodikasi",
      heroTitle: "Ilk bolalik davri (1–3 yosh) rivojlanishining psixologik xususiyatlari",
      heroLead: "Bilish, shaxsiy va emotsional sohalarni Vigotskiy, Piaje, Elkonin va Erikson nazariyalari asosida chuqur tahlil qilish, case-topshiriqlar, ilmiy manbalar bazasi, psixologik diagnostika va interfaol o'yinlar platformasi.",
      primaryBtn: "1-mavzuni boshlash",
      secondaryBtn: "Mavzular xaritasini ochish",
      triadTitle: "Rivojlanishning uch sohasi integratsiyasi",
      triadCaption: "1–3 yosh davrida predmetli faoliyat markazida bilish, shaxsiy avtonomiya va emotsional bog'lanish o'zaro kesishadi.",
      kpi: {
        topicsValue: "04 Bekat",
        topicsLabel: "Tizimli o'quv moduli",
        spheresValue: "03 Soha",
        spheresLabel: "Bilish · Shaxsiy · Emotsional",
        bloomValue: "Blum 4–6",
        bloomLabel: "Tahlil, Baholash, Yaratish",
        sourcesValue: "08+ Manba",
        sourcesLabel: "Monografiya, maqola va tezislar",
      },
      spheresSectionTitle: "Ilk bolalik (1–3 yosh) psixologiyasining uch tayanch ustuni",
      spheresSectionLead: "Ma'ruza, amaliy mashg'ulot va diagnostika shu uch sohaning uzviy bog'liqligi asosida qurilgan.",
      spheres: {
        cognitiveTitle: "Bilish sohasi",
        cognitiveMeta: "Sensoromotorika · Ko'rgazmali-harakatli tafakkur · Nutq",
        cognitiveDesc: "Predmetli-qurolli faoliyat orqali idrok etalonlari shakllanadi, passiv lug'atdan faol frazali nutqqa keskin sakrash yuz beradi.",
        personalTitle: "Shaxsiy soha",
        personalMeta: "Men-konsepsiya kurtaklari · Avtonomiya · 3 yosh inqirozi",
        personalDesc: "Erikson bo'yicha «Avtonomiya va uyat/shubha» bosqichi. «Men o'zim!» formulasi mustaqillik va irodaviy xulqni boshlab beradi.",
        emotionalTitle: "Emotsional soha",
        emotionalMeta: "Bog'lanish nazariyasi · Affektiv reaksiya · Empatiya asosi",
        emotionalDesc: "Kattalar bilan vaziyatli-ishbilarmonlik muloqoti (Lisina) orqali emotsional regulyatsiya, bazaviy ishonch va empatiya rivojlanadi.",
      },
      architectureTitle: "Bir mavzu — to'rt akademik bosqich",
      architectureLead: "Har bir bekat ma'ruza taqdimotidan tortib psixologik test va taqriz yozishgacha bo'lgan to'liq metodik siklni qamrab oladi.",
      modules: {
        lectureTitle: "01. Ma'ruza taqdimoti va Manbalar bazasi",
        lectureDesc: "Proyektorga mos slaydlar, nazariy sxemalar hamda kitoblar, ilmiy maqolalar va tezislarning izohli katalogi.",
        caseTitle: "02. Case-tahlil va Ilmiy taqriz (Blum)",
        caseDesc: "Blum taksonomiyasining yuqori darajalari (Tahlil, Baholash, Yaratish) bo'yicha vaziyatli masalalar va taqriz yozish oynasi.",
        gameTitle: "03. Interfaol o'yinlar va Metodlar",
        gameDesc: "3D flip-kartalar, yosh davri konstruktori va «Men o'zim!» inqiroz simulyatori orqali nazariyani amaliyotga ko'chirish.",
        psychTitle: "04. Psixologik test va Yakuniy nazorat",
        psychDesc: "Talabaning pedagogik empatiyasi va diagnostik fikrlashini o'lchovchi psixologik test hamda balli mustahkamlovchi kviz.",
      },
      libraryPreviewTitle: "Tanlangan ilmiy manbalar va darsliklar",
      libraryPreviewAction: "To'liq bazani mavzuda ochish",
    },
    map: {
      kicker: "O'quv trayektoriyasi · 1-kurs",
      title: "Mavzular xaritasi",
      lead: "Har bir mavzu alohida akademik bekat sifatida tashkil etilgan. Ma'ruzani yakunlang, o'yinda mashq qiling va testda yulduzlar to'plang.",
      filterAll: "Barcha bekatlar",
      filterInProgress: "Jarayonda",
      filterCompleted: "Yakunlangan",
      stationLabel: "Bekat",
      starsLabel: "Yulduzlar",
      xpLabel: "XP mukofot",
      slidesProgress: "Slaydlar",
      quizBest: "Test natijasi",
      notStarted: "Boshlanmagan",
      enterStation: "Bekatga kirish",
      quickTabs: {
        lesson: "Dars",
        practice: "Mashq",
        game: "O'yin",
        test: "Test",
      },
      summaryTotalXp: "Jami to'plangan XP",
      summaryStars: "Olingan yulduzlar",
      summaryCompleted: "Yakunlangan bekatlar",
    },
    topic: {
      backToMap: "Mavzular xaritasiga qaytish",
      tabs: {
        lesson: "Dars",
        practice: "Mashq",
        game: "O'yin",
        test: "Test",
      },
      lesson: {
        slideDeckTitle: "Ma'ruza matni va taqdimoti",
        slideCounter: "Slayd",
        prevSlide: "Oldingi slayd",
        nextSlide: "Keyingi slayd",
        markComplete: "Slaydni o'zlashtirdim (+15 XP)",
        completedMark: "O'zlashtirilgan",
        projectorTip: "Proyektor eslatmasi",
        outcomesTitle: "O'quv maqsadlari (Blum bo'yicha)",
        libraryTitle: "Ilmiy kitoblar, maqolalar va tezislar bazasi",
        searchPlaceholder: "Muallif, sarlavha yoki tezis bo'yicha qidirish...",
        filterAll: "Barchasi",
        filterBook: "Kitoblar",
        filterArticle: "Maqolalar",
        filterThesis: "Tezislar",
        keyThesisLabel: "Asosiy ilmiy tezis",
      },
      practice: {
        casesTitle: "Akademik Case-tahlillar (Blum taksonomiyasi)",
        bloomBadge: {
          analyze: "Blum 4 · Tahlil",
          evaluate: "Blum 5 · Baholash",
          create: "Blum 6 · Yaratish",
        },
        questionsHeading: "Tahliliy savollar",
        yourAnalysisLabel: "Talabaning yozma tahlili va yechimi",
        yourAnalysisPlaceholder: "Nazariy asoslarni (Vigotskiy, Elkonin, Erikson) keltirib, pedagogik yechimingizni yozing...",
        saveAnalysisBtn: "Tahlilni saqlash (+25 XP)",
        savedNotice: "Saqlandi",
        revealGuideline: "Metodik mezonni ko'rish",
        hideGuideline: "Mezonni yashirish",
        reviewTitle: "Ilmiy manbaga Taqriz yozish ustaxonasi",
        reviewLead: "Tanlangan ilmiy maqola yoki monografiya bo'yicha tizimli akademik taqriz tayyorlang.",
        selectSource: "Manbani tanlang",
        relevanceLabel: "1. Mavzuning dolzarbligi",
        methodologyLabel: "2. Nazariy va metodologik asos",
        critiqueLabel: "3. Tanqidiy mulohaza va cheklovlar",
        conclusionLabel: "4. Amaliy xulosa (Maktabgacha ta'lim uchun)",
        saveReviewBtn: "Taqrizni saqlash (+40 XP)",
        savedReviewsHeading: "Saqlangan taqrizlarim",
      },
      test: {
        psychTab: "Psixologik diagnostik test",
        quizTab: "Mustahkamlovchi yakuniy test",
        psychTitle: "Pedagogik-psixologik vaziyatlar testi",
        psychLead: "1–3 yoshli bola bilan ishlashda Sizning kasbiy-psixologik yo'nalganligingizni aniqlovchi diagnostik metodika.",
        psychSubmit: "Diagnostik profilni hisoblash",
        psychRetake: "Qaytadan topshirish",
        psychAxes: {
          scaffolding: "Kognitiv yo'naltirish (ZBR)",
          attunement: "Emotsional hamohanglik",
          autonomy: "Avtonomiyani qo'llab-quvvatlash",
          crisis: "Inqirozni boshqarish",
        },
        quizTitle: "Mavzuni mustahkamlovchi yakuniy test",
        quizLead: "Har bir savol ilmiy tushuncha va amaliy vaziyatni bog'laydi. Javobdan so'ng metodik izoh beriladi.",
        checkAnswer: "Javobni tekshirish",
        nextQuestion: "Keyingi savol",
        finishQuiz: "Natijani yakunlash",
        restartQuiz: "Testni qayta boshlash",
        correctLabel: "To'g'ri javob",
        incorrectLabel: "Aniqlashtirish kerak",
        resultHeadline: "Yakuniy natija",
        starsEarned: "Olingan yulduzlar",
      },
    },
    arena: {
      kicker: "Interfaol metodlar · Amaliy laboratoriya",
      title: "O'yinlar arenasi",
      lead: "Nazariy bilimlarni mustahkamlash uchun qiziqarli shartlar, 3D kartalar, inqiroz simulyatori va Blum taksonomiyasi sprintlari.",
      games: {
        memoryTitle: "3D Pedagogik Karta Dueti",
        memoryDesc: "Olimlar va ularning asosiy psixologik tushunchalarini 3D kartalarni ochib juftlang.",
        sorterTitle: "1–3 Yosh Bosqichlar Konstruktori",
        sorterDesc: "Rivojlanish ko'rsatkichlarini to'g'ri yosh oralig'i va psixologik sohaga joylashtiring.",
        crisisTitle: "3 Yosh Inqirozi («Men o'zim!») Simulyatori",
        crisisDesc: "Murakkab tarbiyaviy vaziyatlarda optimal pedagogik strategiyani tanlang va natijani ko'ring.",
        bloomTitle: "Blum Taksonomiyasi Tezkor Sprinti",
        bloomDesc: "Berilgan savol Blumning qaysi yuqori darajasiga (Tahlil, Baholash, Yaratish) mansubligini aniqlang.",
      },
      bestScore: "Eng yaxshi ball",
      playBtn: "O'yinni ochish",
      backToList: "Barcha o'yinlarga qaytish",
      scoreLabel: "Ball",
      movesLabel: "Urinishlar",
      resetGame: "Qayta boshlash",
    },
    teacher: {
      kicker: "Metodik boshqaruv · Auditoriya vositalari",
      title: "O'qituvchi xonasi",
      lead: "Proyektorda dars o'tish sozlamalari, talabalar uchun ro'yxatdan o'tishsiz havola, ilmiy adabiyot qo'shish va baholash rubrikasi.",
      projectorCardTitle: "Auditoriya va Proyektor rejimi",
      projectorCardDesc: "Katta ekranda matn va jadvallar yirik, kontrastli ko'rinishi uchun proyektor rejimini yoqing.",
      toggleProjector: "Proyektor rejimini almashtirish",
      timerLabel: "Ma'ruza / Case taymeri",
      startTimer: "Boshlash",
      pauseTimer: "To'xtatish",
      resetTimer: "Nolga tushirish",
      shareCardTitle: "Talabalar uchun tezkor kirish havolasi",
      shareCardDesc: "Talabalar ushbu havola orqali ro'yxatdan o'tmasdan to'g'ridan-to'g'ri 1-mavzuga kirishlari mumkin.",
      copyLinkBtn: "Havolani nusxalash",
      copiedNotice: "Nusxalandi!",
      addSourceTitle: "Ilmiy adabiyotlar bazasiga yangi manba qo'shish",
      authorLabel: "Muallif(lar)",
      yearLabel: "Yil",
      kindLabel: "Manba turi",
      sourceTitleLabel: "Asar yoki maqola nomi",
      publisherLabel: "Nashriyot / Jurnal",
      thesisLabel: "Asosiy ilmiy tezis",
      addSourceBtn: "Bazaga qo'shish",
      rubricTitle: "Blum taksonomiyasi asosida baholash rubrikasi",
      discussionTitle: "Auditoriya muhokamasi uchun savollar (Qiziqarli shartlar)",
    },
    results: {
      kicker: "Shaxsiy akademik portfolio · LocalStorage",
      title: "Natijalarim",
      lead: "Barcha test natijalari, psixologik diagnostika profili, saqlangan case tahlillar va ilmiy taqrizlar shu yerda jamlanadi.",
      totalXp: "Umumiy XP",
      totalStars: "Yulduzlar",
      stationsDone: "Yakunlangan bekatlar",
      reviewsWritten: "Yozilgan taqrizlar",
      psychSectionTitle: "Psixologik-pedagogik profil (Radar diagramma)",
      psychEmpty: "Profilni ko'rish uchun avval 1-mavzudagi Psixologik testni topshiring.",
      quizHistoryTitle: "Test natijalari tarixi",
      quizEmpty: "Hali yakuniy testlar topshirilmagan.",
      reviewsSectionTitle: "Yozilgan ilmiy taqrizlar va Case yechimlari",
      reviewsEmpty: "Hali taqriz yoki case tahlil saqlanmagan.",
      printBtn: "Chop etish / PDF",
      exportBtn: "JSON yuklab olish",
      resetBtn: "Natijalarni tozalash",
      resetConfirm: "Barcha saqlangan natijalarni o'chirishni tasdiqlaysizmi?",
      confirmYes: "Ha, tozalash",
      confirmNo: "Bekor qilish",
    },
    footer: {
      copyright: "Maktabgacha ta'lim kafedrasi · 1-kurs akademik kursi",
      audience: "Oliy ta'lim talabalari va metodistlar uchun",
      storageNote: "Ma'lumotlar qurilmangizda saqlanadi",
    },
  },
  ru: {
    brand: 'Раннее детство 1–3',
    nav: {
      home: 'Главная',
      map: 'Карта тем',
      arena: 'Игровая арена',
      teacher: 'Кабинет педагога',
      results: 'Мои результаты',
      startCta: 'Начать занятие',
    },
    toolbar: {
      language: 'Язык',
      lightMode: 'Светлая тема',
      darkMode: 'Тёмная тема',
      projectorOn: 'Проектор: Вкл',
      projectorOff: 'Режим проектора',
      xpLabel: 'XP',
      directAccess: 'Без регистрации · LocalStorage',
    },
    home: {
      kicker: 'Высшее образование · 1 курс · Дошкольная педагогика',
      heroTitle: 'Психологические особенности развития в раннем детстве (1–3 года)',
      heroLead: 'Углублённый анализ познавательной, личностной и эмоциональной сфер по Выготскому, Пиаже, Эльконину и Эриксону: кейсы, база научных источников, психологическая диагностика и интерактивные игры.',
      primaryBtn: 'Открыть тему 1',
      secondaryBtn: 'Открыть карту тем',
      triadTitle: 'Интеграция трёх сфер развития',
      triadCaption: 'В возрасте 1–3 лет вокруг предметной деятельности пересекаются познание, автономия личности и эмоциональная привязанность.',
      kpi: {
        topicsValue: '04 Станции',
        topicsLabel: 'Системных учебных модуля',
        spheresValue: '03 Сферы',
        spheresLabel: 'Когнитивная · Личностная · Эмоциональная',
        bloomValue: 'Блум 4–6',
        bloomLabel: 'Анализ, Оценка, Создание',
        sourcesValue: '08+ Трудов',
        sourcesLabel: 'Монографии, статьи и тезисы',
      },
      spheresSectionTitle: 'Три опоры психологии раннего возраста (1–3 года)',
      spheresSectionLead: 'Лекции, практикумы и диагностика выстроены вокруг целостного взаимодействия этих трёх сфер.',
      spheres: {
        cognitiveTitle: 'Познавательная сфера',
        cognitiveMeta: 'Сенсомоторика · Наглядно-действенное мышление · Речь',
        cognitiveDesc: 'Через предметно-орудийную деятельность формируются перцептивные эталоны и происходит скачок к активной фразовой речи.',
        personalTitle: 'Личностная сфера',
        personalMeta: 'Зачатки Я-концепции · Автономия · Кризис 3 лет',
        personalDesc: 'По Эриксону — стадия «Автономия против стыда и сомнения». Формула «Я сам!» запускает самостоятельность и волю.',
        emotionalTitle: 'Эмоциональная сфера',
        emotionalMeta: 'Теория привязанности · Аффект · Основы эмпатии',
        emotionalDesc: 'Через ситуативно-деловое общение со взрослым (Лисина) развивается эмоциональная регуляция и базовое доверие.',
      },
      architectureTitle: 'Одна тема — четыре академических этапа',
      architectureLead: 'Каждая станция охватывает полный методический цикл: от презентации лекции до психологического теста и рецензии.',
      modules: {
        lectureTitle: '01. Презентация лекции и База источников',
        lectureDesc: 'Слайды для проектора, теоретические схемы и аннотированный каталог научных книг, статей и тезисов.',
        caseTitle: '02. Кейс-анализ и Научная рецензия (Блум)',
        caseDesc: 'Ситуационные задачи высших уровней таксономии Блума и мастерская написания академической рецензии.',
        gameTitle: '03. Интерактивные игры и Методы',
        gameDesc: '3D флип-карты, конструктор возрастных этапов и симулятор кризиса «Я сам!» для закрепления теории.',
        psychTitle: '04. Психологический тест и Итоговый контроль',
        psychDesc: 'Психодиагностика педагогической направленности студента и итоговый квиз с мгновенным разбором.',
      },
      libraryPreviewTitle: 'Избранные научные труды и учебники',
      libraryPreviewAction: 'Открыть всю базу в теме',
    },
    map: {
      kicker: 'Учебная траектория · 1 курс',
      title: 'Карта тем',
      lead: 'Каждая тема оформлена как отдельная академическая станция. Изучите лекцию, пройдите игру и заработайте звёзды в тесте.',
      filterAll: 'Все станции',
      filterInProgress: 'В процессе',
      filterCompleted: 'Завершённые',
      stationLabel: 'Станция',
      starsLabel: 'Звёзды',
      xpLabel: 'Награда XP',
      slidesProgress: 'Слайды',
      quizBest: 'Лучший тест',
      notStarted: 'Не начато',
      enterStation: 'Перейти к станции',
      quickTabs: {
        lesson: 'Урок',
        practice: 'Практика',
        game: 'Игра',
        test: 'Тест',
      },
      summaryTotalXp: 'Всего накоплено XP',
      summaryStars: 'Получено звёзд',
      summaryCompleted: 'Завершено станций',
    },
    topic: {
      backToMap: 'Вернуться к карте тем',
      tabs: {
        lesson: 'Урок',
        practice: 'Практика',
        game: 'Игра',
        test: 'Тест',
      },
      lesson: {
        slideDeckTitle: 'Текст лекции и презентация',
        slideCounter: 'Слайд',
        prevSlide: 'Предыдущий слайд',
        nextSlide: 'Следующий слайд',
        markComplete: 'Слайд изучен (+15 XP)',
        completedMark: 'Изучено',
        projectorTip: 'Заметка для проектора',
        outcomesTitle: 'Результаты обучения (по Блуму)',
        libraryTitle: 'База научных книг, статей и тезисов',
        searchPlaceholder: 'Поиск по автору, названию или тезису...',
        filterAll: 'Все',
        filterBook: 'Книги',
        filterArticle: 'Статьи',
        filterThesis: 'Тезисы',
        keyThesisLabel: 'Ключевой научный тезис',
      },
      practice: {
        casesTitle: 'Академические кейсы (Таксономия Блума)',
        bloomBadge: {
          analyze: 'Блум 4 · Анализ',
          evaluate: 'Блум 5 · Оценка',
          create: 'Блум 6 · Создание',
        },
        questionsHeading: 'Аналитические вопросы',
        yourAnalysisLabel: 'Письменный анализ и решение студента',
        yourAnalysisPlaceholder: 'Опираясь на теории Выготского, Эльконина и Эриксона, изложите педагогическое решение...',
        saveAnalysisBtn: 'Сохранить анализ (+25 XP)',
        savedNotice: 'Сохранено',
        revealGuideline: 'Показать методический критерий',
        hideGuideline: 'Скрыть критерий',
        reviewTitle: 'Мастерская научной рецензии (Тақриз)',
        reviewLead: 'Подготовьте структурированную академическую рецензию на выбранную монографию или статью.',
        selectSource: 'Выберите источник',
        relevanceLabel: '1. Актуальность проблемы',
        methodologyLabel: '2. Теоретико-методологическая база',
        critiqueLabel: '3. Критические замечания и ограничения',
        conclusionLabel: '4. Вывод для дошкольной практики',
        saveReviewBtn: 'Сохранить рецензию (+40 XP)',
        savedReviewsHeading: 'Мои сохранённые рецензии',
      },
      test: {
        psychTab: 'Психологический тест',
        quizTab: 'Закрепляющий итоговый тест',
        psychTitle: 'Диагностика психолого-педагогической позиции',
        psychLead: 'Методика определяет ваш профессиональный профиль при взаимодействии с ребёнком 1–3 лет.',
        psychSubmit: 'Рассчитать профиль',
        psychRetake: 'Пройти заново',
        psychAxes: {
          scaffolding: 'Когнитивный скаффолдинг (ЗБР)',
          attunement: 'Эмоциональная сонастройка',
          autonomy: 'Поддержка автономии',
          crisis: 'Управление кризисом',
        },
        quizTitle: 'Итоговый тест закрепления',
        quizLead: 'Каждый вопрос связывает научную концепцию с практикой. После ответа доступно объяснение.',
        checkAnswer: 'Проверить ответ',
        nextQuestion: 'Следующий вопрос',
        finishQuiz: 'Завершить тест',
        restartQuiz: 'Начать заново',
        correctLabel: 'Верный ответ',
        incorrectLabel: 'Требует уточнения',
        resultHeadline: 'Итоговый результат',
        starsEarned: 'Получено звёзд',
      },
    },
    arena: {
      kicker: 'Интерактивные методы · Практическая лаборатория',
      title: 'Игровая арена',
      lead: 'Увлекательные задания, 3D карты, симулятор кризиса 3 лет и спринты по таксономии Блума для закрепления материала.',
      games: {
        memoryTitle: '3D Дуэт педагогических понятий',
        memoryDesc: 'Сопоставьте учёных и их ключевые психологические концепции, переворачивая 3D карточки.',
        sorterTitle: 'Конструктор этапов 1–3 лет',
        sorterDesc: 'Распределите показатели развития по верным возрастным диапазонам и сферам.',
        crisisTitle: 'Симулятор кризиса 3 лет («Я сам!»)',
        crisisDesc: 'Выберите оптимальную педагогическую реакцию в сложных ситуациях и оцените эффект.',
        bloomTitle: 'Спринт по таксономии Блума',
        bloomDesc: 'Определите, к какому высшему уровню Блума (Анализ, Оценка, Создание) относится вопрос.',
      },
      bestScore: 'Лучший счёт',
      playBtn: 'Открыть игру',
      backToList: 'Ко всем играм',
      scoreLabel: 'Счёт',
      movesLabel: 'Ходы',
      resetGame: 'Начать заново',
    },
    teacher: {
      kicker: 'Методическое управление · Инструменты аудитории',
      title: 'Кабинет педагога',
      lead: 'Настройки показа на проекторе, прямая ссылка для студентов без входа, добавление литературы и рубрика оценивания.',
      projectorCardTitle: 'Режим аудитории и проектора',
      projectorCardDesc: 'Включите увеличенный высококонтрастный масштаб текста для демонстрации на большом экране.',
      toggleProjector: 'Переключить режим проектора',
      timerLabel: 'Таймер лекции / кейса',
      startTimer: 'Старт',
      pauseTimer: 'Пауза',
      resetTimer: 'Сброс',
      shareCardTitle: 'Прямая ссылка для студентов',
      shareCardDesc: 'Студенты переходят по этой ссылке сразу к первому модулю без регистрации и пароля.',
      copyLinkBtn: 'Скопировать ссылку',
      copiedNotice: 'Скопировано!',
      addSourceTitle: 'Добавить источник в научную базу',
      authorLabel: 'Автор(ы)',
      yearLabel: 'Год',
      kindLabel: 'Тип источника',
      sourceTitleLabel: 'Название труда или статьи',
      publisherLabel: 'Издательство / Журнал',
      thesisLabel: 'Ключевой научный тезис',
      addSourceBtn: 'Добавить в базу',
      rubricTitle: 'Рубрика оценивания по таксономии Блума',
      discussionTitle: 'Вопросы для аудиторной дискуссии',
    },
    results: {
      kicker: 'Личное академическое портфолио · LocalStorage',
      title: 'Мои результаты',
      lead: 'Все результаты тестов, психологический профиль, сохранённые разборы кейсов и научные рецензии собраны здесь.',
      totalXp: 'Всего XP',
      totalStars: 'Звёзды',
      stationsDone: 'Завершено станций',
      reviewsWritten: 'Написано рецензий',
      psychSectionTitle: 'Психолого-педагогический профиль (Радар)',
      psychEmpty: 'Чтобы увидеть профиль, пройдите психологический тест в Теме 1.',
      quizHistoryTitle: 'История итоговых тестов',
      quizEmpty: 'Итоговые тесты пока не пройдены.',
      reviewsSectionTitle: 'Научные рецензии и решения кейсов',
      reviewsEmpty: 'Сохранённых рецензий и кейсов пока нет.',
      printBtn: 'Печать / PDF',
      exportBtn: 'Скачать JSON',
      resetBtn: 'Сбросить прогресс',
      resetConfirm: 'Вы уверены, что хотите удалить все сохранённые результаты?',
      confirmYes: 'Да, очистить',
      confirmNo: 'Отмена',
    },
    footer: {
      copyright: 'Кафедра дошкольного образования · Академический курс 1 курса',
      audience: 'Для студентов вузов и методистов',
      storageNote: 'Данные сохраняются локально на вашем устройстве',
    },
  },
  en: {
    brand: 'Early Childhood 1–3',
    nav: {
      home: 'Home',
      map: 'Topics Map',
      arena: 'Games Arena',
      teacher: 'Teacher Room',
      results: 'My Results',
      startCta: 'Start Lesson',
    },
    toolbar: {
      language: 'Language',
      lightMode: 'Light Mode',
      darkMode: 'Dark Mode',
      projectorOn: 'Projector: On',
      projectorOff: 'Projector Mode',
      xpLabel: 'XP',
      directAccess: 'No Login Required · LocalStorage',
    },
    home: {
      kicker: 'Higher Education · Year 1 · Preschool Pedagogy',
      heroTitle: 'Psychological Features of Early Childhood Development (Ages 1–3)',
      heroLead: 'An academic platform exploring cognitive, personal, and emotional domains via Vygotsky, Piaget, Elkonin, and Erikson—featuring lecture slides, scientific literature, Bloom-level case studies, psychological diagnostics, and interactive games.',
      primaryBtn: 'Start Topic 1',
      secondaryBtn: 'Open Topics Map',
      triadTitle: 'Integration of Three Developmental Spheres',
      triadCaption: 'Between ages 1 and 3, object-centered activity bridges cognition, emerging autonomy, and emotional attachment.',
      kpi: {
        topicsValue: '04 Stations',
        topicsLabel: 'Structured Academic Modules',
        spheresValue: '03 Spheres',
        spheresLabel: 'Cognitive · Personal · Emotional',
        bloomValue: 'Bloom 4–6',
        bloomLabel: 'Analyze, Evaluate, Create',
        sourcesValue: '08+ Works',
        sourcesLabel: 'Monographs, Articles & Theses',
      },
      spheresSectionTitle: 'Three Pillars of Early Childhood Psychology (1–3 Years)',
      spheresSectionLead: 'Lectures, seminars, and diagnostics are structured around the tight interplay of these developmental domains.',
      spheres: {
        cognitiveTitle: 'Cognitive Sphere',
        cognitiveMeta: 'Sensorimotor · Visual-Action Thinking · Speech',
        cognitiveDesc: 'Through tool-mediated object play, perceptual standards emerge alongside a rapid leap from passive vocabulary to phrase speech.',
        personalTitle: 'Personal Sphere',
        personalMeta: 'Self-Concept Roots · Autonomy · Crisis of Age 3',
        personalDesc: 'Erikson’s "Autonomy vs. Shame and Doubt" stage. The "I myself!" declaration initiates self-efficacy and volitional behavior.',
        emotionalTitle: 'Emotional Sphere',
        emotionalMeta: 'Attachment Theory · Affective Shifts · Empathy Base',
        emotionalDesc: 'Situational-practical communication with adults (Lisina) nurtures emotional regulation, basic trust, and early empathy.',
      },
      architectureTitle: 'One Topic — Four Academic Stages',
      architectureLead: 'Each station covers a complete methodological cycle from projector lecture slides to psychological assessment and scholarly review.',
      modules: {
        lectureTitle: '01. Lecture Presentation & Literature Base',
        lectureDesc: 'Projector-ready slides, theoretical schemas, and a searchable catalog of books, articles, and theses.',
        caseTitle: '02. Case Analysis & Scholarly Review (Bloom)',
        caseDesc: 'Higher-order Bloom taxonomy cases (Analyze, Evaluate, Create) plus a structured academic review builder.',
        gameTitle: '03. Interactive Games & Methods',
        gameDesc: '3D flip-cards, developmental stage builder, and "I Myself!" crisis simulator connecting theory to practice.',
        psychTitle: '04. Psychological Test & Final Assessment',
        psychDesc: 'Psychometric teaching orientation test and reinforcing quiz with immediate methodological feedback.',
      },
      libraryPreviewTitle: 'Featured Scientific Books & Articles',
      libraryPreviewAction: 'Open full database in topic',
    },
    map: {
      kicker: 'Curriculum Path · Year 1',
      title: 'Topics Map',
      lead: 'Each topic is designed as an academic station. Complete the lecture deck, practice in games, and earn stars in the final assessment.',
      filterAll: 'All Stations',
      filterInProgress: 'In Progress',
      filterCompleted: 'Completed',
      stationLabel: 'Station',
      starsLabel: 'Stars',
      xpLabel: 'XP Reward',
      slidesProgress: 'Slides',
      quizBest: 'Best Quiz',
      notStarted: 'Not Started',
      enterStation: 'Open Station',
      quickTabs: {
        lesson: 'Lesson',
        practice: 'Practice',
        game: 'Game',
        test: 'Test',
      },
      summaryTotalXp: 'Total Earned XP',
      summaryStars: 'Stars Earned',
      summaryCompleted: 'Completed Stations',
    },
    topic: {
      backToMap: 'Back to Topics Map',
      tabs: {
        lesson: 'Lesson',
        practice: 'Practice',
        game: 'Game',
        test: 'Test',
      },
      lesson: {
        slideDeckTitle: 'Lecture Text & Presentation',
        slideCounter: 'Slide',
        prevSlide: 'Previous Slide',
        nextSlide: 'Next Slide',
        markComplete: 'Mark Slide Mastered (+15 XP)',
        completedMark: 'Mastered',
        projectorTip: 'Projector Note',
        outcomesTitle: 'Learning Outcomes (Bloom)',
        libraryTitle: 'Scientific Books, Articles & Theses Database',
        searchPlaceholder: 'Search by author, title, or thesis...',
        filterAll: 'All',
        filterBook: 'Books',
        filterArticle: 'Articles',
        filterThesis: 'Theses',
        keyThesisLabel: 'Key Scientific Thesis',
      },
      practice: {
        casesTitle: 'Academic Case Studies (Bloom’s Taxonomy)',
        bloomBadge: {
          analyze: 'Bloom 4 · Analyze',
          evaluate: 'Bloom 5 · Evaluate',
          create: 'Bloom 6 · Create',
        },
        questionsHeading: 'Analytical Questions',
        yourAnalysisLabel: 'Student Written Analysis & Solution',
        yourAnalysisPlaceholder: 'Cite theoretical frameworks (Vygotsky, Elkonin, Erikson) to articulate your pedagogical solution...',
        saveAnalysisBtn: 'Save Analysis (+25 XP)',
        savedNotice: 'Saved',
        revealGuideline: 'View Methodological Rubric',
        hideGuideline: 'Hide Rubric',
        reviewTitle: 'Scholarly Review (Taqriz) Workshop',
        reviewLead: 'Compose a structured academic review of a selected monograph, article, or thesis.',
        selectSource: 'Select Source',
        relevanceLabel: '1. Relevance of Topic',
        methodologyLabel: '2. Theoretical & Methodological Basis',
        critiqueLabel: '3. Critical Remarks & Limitations',
        conclusionLabel: '4. Practical Implication for Preschool Education',
        saveReviewBtn: 'Save Review (+40 XP)',
        savedReviewsHeading: 'My Saved Reviews',
      },
      test: {
        psychTab: 'Psychological Diagnostic Test',
        quizTab: 'Reinforcing Final Quiz',
        psychTitle: 'Pedagogical-Psychological Orientation Test',
        psychLead: 'Diagnostic instrument measuring your professional orientation when guiding children aged 1–3.',
        psychSubmit: 'Calculate Diagnostic Profile',
        psychRetake: 'Retake Test',
        psychAxes: {
          scaffolding: 'Cognitive Scaffolding (ZPD)',
          attunement: 'Emotional Attunement',
          autonomy: 'Autonomy Support',
          crisis: 'Crisis Management',
        },
        quizTitle: 'Reinforcing Final Quiz',
        quizLead: 'Each question links developmental theory to practice. Immediate methodological explanations follow every answer.',
        checkAnswer: 'Check Answer',
        nextQuestion: 'Next Question',
        finishQuiz: 'Finish Assessment',
        restartQuiz: 'Restart Quiz',
        correctLabel: 'Correct Answer',
        incorrectLabel: 'Needs Review',
        resultHeadline: 'Final Score',
        starsEarned: 'Stars Earned',
      },
    },
    arena: {
      kicker: 'Interactive Methods · Practice Lab',
      title: 'Games Arena',
      lead: 'Engaging challenges, 3D concept cards, 3-year crisis simulator, and Bloom’s taxonomy sprints to reinforce mastery.',
      games: {
        memoryTitle: '3D Pedagogical Card Duet',
        memoryDesc: 'Flip 3D cards to match developmental theorists with their core psychological concepts.',
        sorterTitle: 'Ages 1–3 Milestone Constructor',
        sorterDesc: 'Sort developmental indicators into the correct age bracket and psychological sphere.',
        crisisTitle: 'Age 3 Crisis ("I Myself!") Simulator',
        crisisDesc: 'Choose optimal pedagogical strategies in challenging scenarios and observe child outcomes.',
        bloomTitle: 'Bloom’s Taxonomy Sprint',
        bloomDesc: 'Classify analytical prompts into higher-order Bloom levels (Analyze, Evaluate, Create).',
      },
      bestScore: 'Best Score',
      playBtn: 'Launch Game',
      backToList: 'Back to All Games',
      scoreLabel: 'Score',
      movesLabel: 'Attempts',
      resetGame: 'Restart',
    },
    teacher: {
      kicker: 'Methodological Console · Classroom Tools',
      title: 'Teacher Room',
      lead: 'Projector display controls, direct no-login student links, custom literature manager, and Bloom’s grading rubric.',
      projectorCardTitle: 'Classroom & Projector Mode',
      projectorCardDesc: 'Enable enlarged, high-contrast typography optimized for lecture hall projection.',
      toggleProjector: 'Toggle Projector Mode',
      timerLabel: 'Lecture / Case Timer',
      startTimer: 'Start',
      pauseTimer: 'Pause',
      resetTimer: 'Reset',
      shareCardTitle: 'Direct Student Entry Link',
      shareCardDesc: 'Students can join Topic 1 directly via this link without creating an account.',
      copyLinkBtn: 'Copy Direct Link',
      copiedNotice: 'Copied!',
      addSourceTitle: 'Add Source to Scientific Database',
      authorLabel: 'Author(s)',
      yearLabel: 'Year',
      kindLabel: 'Source Type',
      sourceTitleLabel: 'Book or Article Title',
      publisherLabel: 'Publisher / Journal',
      thesisLabel: 'Key Scientific Thesis',
      addSourceBtn: 'Add to Database',
      rubricTitle: 'Bloom’s Taxonomy Grading Rubric',
      discussionTitle: 'Seminar Discussion Prompts',
    },
    results: {
      kicker: 'Personal Academic Portfolio · LocalStorage',
      title: 'My Results',
      lead: 'All quiz attempts, psychological diagnostic radar, saved case analyses, and scholarly reviews are stored here.',
      totalXp: 'Total XP',
      totalStars: 'Stars',
      stationsDone: 'Completed Stations',
      reviewsWritten: 'Reviews Written',
      psychSectionTitle: 'Psychological-Pedagogical Profile (Radar)',
      psychEmpty: 'Complete the Psychological Test inside Topic 1 to generate your profile.',
      quizHistoryTitle: 'Assessment History',
      quizEmpty: 'No final quizzes completed yet.',
      reviewsSectionTitle: 'Scholarly Reviews & Case Analyses',
      reviewsEmpty: 'No reviews or case analyses saved yet.',
      printBtn: 'Print / PDF',
      exportBtn: 'Download JSON',
      resetBtn: 'Reset All Progress',
      resetConfirm: 'Confirm deleting all locally saved results and reviews?',
      confirmYes: 'Yes, Clear All',
      confirmNo: 'Cancel',
    },
    footer: {
      copyright: 'Department of Preschool Education · Year 1 Academic Course',
      audience: 'For University Students & Methodologists',
      storageNote: 'Progress is stored locally on your device',
    },
  },
};
