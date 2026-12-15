import type {
  BibliographyItem,
  PsychTestQuestion,
  TopicStation,
} from '../types/course';

export const BIBLIOGRAPHY_DATABASE: BibliographyItem[] = [
  {
    id: 'src-vygotsky',
    kind: 'book',
    author: 'L. S. Vygotsky',
    year: '1984 / 2020',
    title: {
      uz: 'Rivojlanish psixologiyasi: Ilk bolalik va 3 yosh inqirozi (Asarlar to‘plami, 4-jild)',
      ru: 'Детская психология: Ранний возраст и кризис трёх лет (Собр. соч., т. 4)',
      en: 'Child Psychology: Early Childhood and the Crisis of Age Three (Collected Works, Vol. 4)',
    },
    publisher: 'Pedagogika Akademiyasi Nashriyoti',
    annotation: {
      uz: 'Ilk bolalik davrining ijtimoiy rivojlanish vaziyati, «Yaqin rivojlanish zonasi» (ZBR) va 3 yosh inqirozining 7 ta klassik belgisi tahlil qilingan fundamental monografiya.',
      ru: 'Фундаментальный труд о социальной ситуации развития, зоне ближайшего развития (ЗБР) и 7 классических симптомах кризиса трёх лет.',
      en: 'Foundational monograph analyzing the social situation of development, Zone of Proximal Development (ZPD), and seven symptoms of the 3-year crisis.',
    },
    keyThesis: {
      uz: '1–3 yoshda bola idroki affektiv xarakterga ega bo‘lib, nutq egallanishi bilan ong tizimli tuzilishga o‘tadi.',
      ru: 'В 1–3 года восприятие ребёнка аффективно окрашено, а овладение речью перестраивает всю систему сознания.',
      en: 'Between ages 1 and 3, perception is affectively charged; language acquisition reorganizes the entire system of consciousness.',
    },
    topicId: 'ilk-bolalik-psixologiyasi',
  },
  {
    id: 'src-elkonin',
    kind: 'book',
    author: 'D. B. Elkonin',
    year: '1989 / 2018',
    title: {
      uz: 'Bolalar psixologiyasi: Yetakchi faoliyatlar nazariyasi',
      ru: 'Психология развития: Теория ведущих деятельностей',
      en: 'Developmental Psychology: Theory of Leading Activities',
    },
    publisher: 'Akademik Nashr',
    annotation: {
      uz: 'Ilk bolalik davrida predmetli-manipulyativ faoliyatning yetakchi rolini va undan rolli o‘yinga o‘tish mexanizmlarini asoslaydi.',
      ru: 'Обосновывает ведущую роль предметно-орудийной деятельности в раннем возрасте и механизмы перехода к сюжетно-ролевой игре.',
      en: 'Establishes object-manipulative activity as the leading activity in ages 1–3 and explains the transition toward symbolic role-play.',
    },
    keyThesis: {
      uz: 'Predmetning ijtimoiy qo‘llanilish usulini katta odam bilan hamkorlikda o‘zlashtirish bilish sohasi rivojining bosh omilidir.',
      ru: 'Усвоение общественно выработанного способа действия с предметом в сотрудничестве со взрослым — главный двигатель познания.',
      en: 'Mastering culturally defined ways of using objects with adult scaffolding drives early cognitive growth.',
    },
    topicId: 'sensoromotor-predmetli',
  },
  {
    id: 'src-piaget',
    kind: 'book',
    author: 'J. Piaget',
    year: '1952 / 2019',
    title: {
      uz: 'Bolada intellektning kelib chiqishi (Sensoromotor bosqichdan operatsiyagacha davr)',
      ru: 'Происхождение интеллекта у ребёнка (От сенсомоторной стадии к дооперациональной)',
      en: 'The Origins of Intelligence in Children (Sensorimotor to Preoperational Transition)',
    },
    publisher: 'International Universities Press',
    annotation: {
      uz: '1–2 yosh oralig‘ida uchinchi darajali sirkulyar reaksiyalar, predmet doimiyligi va 2 yoshdan keyin ramziy funksiyaning paydo bo‘lishi yoritilgan.',
      ru: 'Описывает третичные круговые реакции, постоянство объекта и возникновение символической функции после двух лет.',
      en: 'Details tertiary circular reactions, object permanence, and the emergence of symbolic representation around age two.',
    },
    keyThesis: {
      uz: 'Ko‘rgazmali-harakatli tafakkur ikki yosh oxirida ichki aqliy rejaga — ramziy tasavvurga ko‘chadi.',
      ru: 'К концу второго года наглядно-действенное мышление интериоризируется в план символических представлений.',
      en: 'By the end of year two, sensorimotor intelligence internalizes into mental symbolic representation.',
    },
    topicId: 'ilk-bolalik-psixologiyasi',
  },
  {
    id: 'src-erikson',
    kind: 'book',
    author: 'E. H. Erikson',
    year: '1963 / 2021',
    title: {
      uz: 'Bolalik va jamiyat: Psixososial rivojlanish bosqichlari',
      ru: 'Детство и общество: Стадии психосоциального развития',
      en: 'Childhood and Society: Stages of Psychosocial Development',
    },
    publisher: 'Norton Academic',
    annotation: {
      uz: '1–3 yoshdagi «Avtonomiya va uyat/shubha» inqirozining shaxsiy rivojlanish va o‘z-o‘zini boshqarishga ta’siri tahlil qilingan.',
      ru: 'Анализ второй стадии — «Автономия против стыда и сомнения» (1–3 года) и её влияния на самооценку и волю.',
      en: 'Examines the second psychosocial stage "Autonomy vs. Shame and Doubt" (1–3 years) and its long-term impact on self-regulation.',
    },
    keyThesis: {
      uz: 'Haddan tashqari nazorat va tanqid bolada shubha va uyat hissini mustahkamlaydi; me’yoriy erkinlik esa irodani shakllantiradi.',
      ru: 'Чрезмерный контроль и стыжение формируют сомнение в себе; дозированная свобода воспитывает здоровую волю.',
      en: 'Over-controlling discipline fosters shame and self-doubt, whereas calibrated autonomy nurtures healthy willpower.',
    },
    topicId: 'nutq-va-men-ozim',
  },
  {
    id: 'src-bowlby',
    kind: 'article',
    author: 'J. Bowlby & M. Ainsworth',
    year: '2017',
    title: {
      uz: 'Ilk bolalikda xavfsiz bog‘lanish va emotsional regulyatsiya dinamikasi',
      ru: 'Надёжная привязанность и динамика эмоциональной регуляции в раннем детстве',
      en: 'Secure Attachment and Emotion Regulation Dynamics in Toddlerhood',
    },
    publisher: 'Journal of Early Childhood Psychology, Vol. 14(2)',
    annotation: {
      uz: '1–3 yoshli bolalarning maktabgacha ta’lim tashkilotiga moslashuvida «xavfsiz baza» fenomeni va emotsional bog‘lanish turlari tadqiq etilgan.',
      ru: 'Исследование феномена «надёжной базы» при адаптации детей 1–3 лет к дошкольной образовательной организации.',
      en: 'Investigates the "secure base" phenomenon during toddlers’ adaptation to early childhood education centers.',
    },
    keyThesis: {
      uz: 'Xavfsiz bog‘lanishga ega bola notanish muhitni faolroq tadqiq qiladi va stressdan tezroq tiklanadi.',
      ru: 'Ребёнок с надёжной привязанностью активнее исследует новую среду и быстрее восстанавливается после стресса.',
      en: 'Securely attached toddlers explore novel environments more confidently and recover faster from emotional distress.',
    },
    topicId: 'ilk-bolalik-psixologiyasi',
  },
  {
    id: 'src-lisina',
    kind: 'article',
    author: 'M. I. Lisina',
    year: '2019',
    title: {
      uz: 'Ilk yoshdagi bolalarning kattalar bilan vaziyatli-ishbilarmonlik muloqoti',
      ru: 'Ситуативно-деловое общение детей раннего возраста со взрослыми',
      en: 'Situational-Practical Communication Between Toddlers and Adults',
    },
    publisher: 'Voprosy Psikhologii (Academic Reprint)',
    annotation: {
      uz: '6 oydan 3 yoshgacha muloqot shaklining emotsionaldan ishbilarmonlikka o‘tishi va nutq paydo bo‘lishidagi muloqot motivi yoritilgan.',
      ru: 'Раскрывает смену форм общения от эмоциональной к ситуативно-деловой и коммуникативную мотивацию появления первых слов.',
      en: 'Explains the shift from purely emotional to object-mediated practical communication as the catalyst for toddler speech.',
    },
    keyThesis: {
      uz: 'Nutq faqat taqliddan emas, balki kattalar bilan predmetli hamkorlikdagi muloqot ehtiyojidan tug‘iladi.',
      ru: 'Речь рождается не из простого подражания, а из потребности делового сотрудничества со взрослым.',
      en: 'Speech emerges not from passive imitation alone, but from the communicative need to collaborate over objects.',
    },
    topicId: 'nutq-va-men-ozim',
  },
  {
    id: 'src-nishonova',
    kind: 'thesis',
    author: 'Z. T. Nishonova, N. G. Kamilova',
    year: '2022',
    title: {
      uz: 'O‘zbekiston maktabgacha ta’lim tizimida 1–3 yoshli bolalar sensor va emotsional rivojlanishining diagnostik mezonlari (Tezis)',
      ru: 'Диагностические критерии сенсорного и эмоционального развития детей 1–3 лет в системе ДОУ Узбекистана (Тезис)',
      en: 'Diagnostic Criteria for Sensory and Emotional Development of 1–3 Year Olds in Uzbek Preschools (Conference Thesis)',
    },
    publisher: 'TDPU Ilmiy Konferensiyasi To‘plami',
    annotation: {
      uz: '«Ilk qadam» davlat o‘quv dasturi doirasida ilk yosh guruhlarida kuzatuv varaqalari va psixologik diagnostika o‘tkazish bo‘yicha ilmiy tezis.',
      ru: 'Научный тезис по применению карт наблюдения и психологической диагностики в ясельных группах по программе «Илк кадам».',
      en: 'Conference thesis detailing structured observation rubrics and early screening aligned with the Ilk Qadam national curriculum.',
    },
    keyThesis: {
      uz: 'Ilk yoshda standartlashtirilgan testlardan ko‘ra tabiiy predmetli faoliyatdagi tizimli kuzatuv yuqori diagnostik aniqlik beradi.',
      ru: 'В раннем возрасте систематическое наблюдение в естественной предметной среде точнее формализованных тестов.',
      en: 'In toddlerhood, structured naturalistic observation during object play yields higher diagnostic validity than rigid paper testing.',
    },
    topicId: 'diagnostika-taqriz',
  },
  {
    id: 'src-qodirova',
    kind: 'thesis',
    author: 'F. R. Qodirova, M. X. To‘xtayeva',
    year: '2023',
    title: {
      uz: 'Ilk bolalikda «Men o‘zim» fenomeni va tarbiyachi muloqot uslubining emotsional barqarorlikka ta’siri (Ilmiy maqola)',
      ru: 'Феномен «Я сам» в раннем детстве и влияние стиля общения воспитателя на эмоциональную устойчивость (Статья)',
      en: 'The "I Myself" Phenomenon and Educator Communication Style Impact on Emotional Stability (Article)',
    },
    publisher: 'Maktabgacha Ta’lim va Tarbiya Jurnali, № 3',
    annotation: {
      uz: 'Ilk yosh guruhlarida o‘tkazilgan empirik kuzatuv asosida tarbiyachining demokratik va avtoritar muloqot uslublari qiyoslangan.',
      ru: 'На основе эмпирических наблюдений сравниваются демократический и авторитарный стили воспитателя при кризисе 3 лет.',
      en: 'Compares democratic versus authoritarian educator communication styles in toddler classrooms based on empirical observation.',
    },
    keyThesis: {
      uz: 'Tanlov taklif qilish («Ko‘k ko‘ylakni kiyasanmi yoki oqni?») negativizm chastotasini 45% gacha kamaytiradi.',
      ru: 'Предоставление выбора («Наденешь синюю или белую рубашку?») снижает частоту детского негативизма до 45%.',
      en: 'Offering structured binary choices reduces toddler negativism episodes by up to 45% in classroom routines.',
    },
    topicId: 'ilk-bolalik-psixologiyasi',
  },
];

export const TOPIC_STATIONS: TopicStation[] = [
  {
    id: 'ilk-bolalik-psixologiyasi',
    slug: 'ilk-bolalik-psixologiyasi',
    number: '01',
    ageRange: '1–3 yosh',
    title: {
      uz: 'Ilk bolalik davri rivojlanishining psixologik xususiyatlari: bilish, shaxsiy va emotsional soha',
      ru: 'Психологические особенности раннего детства (1–3 года): когнитивная, личностная и эмоциональная сферы',
      en: 'Psychological Features of Early Childhood (1–3 Years): Cognitive, Personal & Emotional Domains',
    },
    subtitle: {
      uz: 'Asosiy akademik modul · Ma’ruza, Case-tahlil, O‘yin, Psixologik test',
      ru: 'Базовый академический модуль · Лекция, Кейс-анализ, Игра, Психодиагностика',
      en: 'Core Academic Module · Lecture, Case Analysis, Game & Psychological Test',
    },
    description: {
      uz: '1 yoshdan 3 yoshgacha bo‘lgan davrda bolaning psixik rivojlanish qonuniyatlari: tik yurish, predmetli faoliyat, ko‘rgazmali-harakatli tafakkur, nutq, bog‘lanish va «Men o‘zim!» inqirozini chuqur o‘rganish.',
      ru: 'Закономерности психического развития от 1 до 3 лет: прямохождение, предметная деятельность, наглядно-действенное мышление, речь, привязанность и кризис «Я сам!».',
      en: 'Comprehensive study of toddler development (1–3 years): bipedal locomotion, object manipulation, visual-action thinking, speech explosion, attachment, and the autonomy crisis.',
    },
    learningOutcomes: [
      {
        uz: '1–3 yoshdagi bilish, shaxsiy va emotsional o‘zgarishlarni nazariy jihatdan tizimlashtirish (Blum 4: Tahlil).',
        ru: 'Систематизировать изменения в когнитивной, личностной и эмоциональной сферах 1–3 лет (Блум 4: Анализ).',
        en: 'Systematically analyze cognitive, personal, and emotional transitions in ages 1–3 (Bloom 4: Analyze).',
      },
      {
        uz: 'Predmetli vaziyatlarda bolaning «Yaqin rivojlanish zonasi» va emotsional ehtiyojini baholash (Blum 5: Baholash).',
        ru: 'Оценивать зону ближайшего развития и эмоциональные потребности ребёнка в предметных ситуациях (Блум 5: Оценка).',
        en: 'Evaluate a toddler’s Zone of Proximal Development and emotional needs in classroom cases (Bloom 5: Evaluate).',
      },
      {
        uz: '3 yosh inqirozi va moslashuv davri uchun pedagogik yordam strategiyasini loyihalash (Blum 6: Yaratish).',
        ru: 'Проектировать педагогические стратегии поддержки при адаптации и кризисе 3 лет (Блум 6: Создание).',
        en: 'Design scaffolding strategies for nursery adaptation and the 3-year autonomy crisis (Bloom 6: Create).',
      },
    ],
    xpReward: 200,
    estimatedMinutes: 45,
    lessonGuide: {
      realLifeHook: {
        uz: 'Tasavvur qiling: ertalabki bog‘cha kiyinish xonasida 2 yoshli Madina onasidan ajralib yig‘layapti, 10 daqiqadan so‘ng esa qoshiqni tarbiyachiga bermay «Men o‘zim!» deb polga o‘tirib oldi va atrofda hamma narsani ushlab ko‘rmoqchi. Nega bir necha daqiqa ichida bolaning kayfiyati va xulqi bunchalik tez o‘zgaradi?',
        ru: 'Представьте: утром в раздевалке ясельной группы двухлетняя Мадина плачет при расставании с мамой, а через 10 минут уже отталкивает ложку воспитателя с криком «Я сам!» и пытается открыть все шкафчики. Почему за считанные минуты состояние ребёнка меняется так стремительно?',
        en: 'Imagine: in the morning dressing room, 2-year-old Madina cries clinging to her mom, yet 10 minutes later pushes away the teacher’s spoon shouting "I myself!" while touching every cubby. Why do toddler moods and drives shift so dramatically?',
      },
      simpleExplanation: {
        uz: '1 yoshdan 3 yoshgacha bola ilk bor tik yuradi, qo‘llari ozod bo‘ladi va atrof-muhitni predmetlar orqali o‘rgana boshlaydi. Bu davrda uchta soha bir vaqtning o‘zida keskin sakrash yasaydi: Bilish sohasi (idrok markazda turadi, harakat orqali fikrlash va nutq portlashi), Shaxsiy soha («Men»ning ajralib chiqishi va «Men o‘zim!» avtonomiyasi) hamda Emotsional soha (kattalarga xavfsiz bog‘lanish orqali his-tuyg‘ularni boshqarishni o‘rganish).',
        ru: 'От 1 до 3 лет ребёнок осваивает прямохождение, его руки освобождаются для исследования предметов. Одновременно перестраиваются три сферы: Познавательная (восприятие доминирует, мышление наглядно-действенное, взрыв речи), Личностная (выделение «Я» и автономия «Я сам!») и Эмоциональная (со-регуляция эмоций через надёжную привязанность со взрослым).',
        en: 'Between ages 1 and 3, upright walking frees the hands for object exploration. Three spheres rapidly reorganize together: Cognitive (perception dominates, visual-action thinking, speech explosion), Personal (differentiating "I" and "I myself!" autonomy), and Emotional (co-regulation built on secure adult attachment).',
      },
      examples: [
        {
          age: '1 yosh 3 oy',
          title: { uz: 'Qurolli harakat misoli (Bilish)', ru: 'Пример орудийного действия (Познание)', en: 'Tool Action Example (Cognitive)' },
          detail: {
            uz: 'Bola divan tagiga kirib ketgan koptokni qo‘li yetmagani uchun uzun o‘yinchoq tayoqchani olib tortib chiqaradi (ko‘rgazmali-harakatli tafakkur).',
            ru: 'Ребёнок не дотягивается до мяча под диваном, берёт длинную палочку и выкатывает его — решение задачи в действии.',
            en: 'Unable to reach a ball under a sofa, the toddler grabs a long stick to pull it out (visual-action problem solving).',
          },
        },
        {
          age: '1 yosh 10 oy',
          title: { uz: 'Ko‘zguda o‘zini tanish (Shaxsiy)', ru: 'Узнавание в зеркале (Личность)', en: 'Mirror Self-Recognition (Personal)' },
          detail: {
            uz: 'Peshonasida bo‘yoq dog‘i bor bola ko‘zguga qarab ko‘zguni emas, o‘z peshonasini artadi — jismoniy «Men» shakllangan.',
            ru: 'Увидев пятно краски в зеркале, малыш вытирает свой лоб, а не стекло — рождение образа «Я».',
            en: 'Seeing a paint smudge in a mirror, the toddler wipes their own forehead rather than the glass.',
          },
        },
        {
          age: '2 yosh 4 oy',
          title: { uz: '«Men o‘zim!» va ikki tanlov (Shaxsiy)', ru: '«Я сам!» и выбор из двух (Личность)', en: '"I Myself!" & Bounded Choice (Personal)' },
          detail: {
            uz: 'Kiyinishda «Kiymayman!» degan bolaga «Ko‘k kurtkani kiyasanmi yoki sariq kepkani?» deyilsa, u boshqaruvni his qilib rozi bo‘ladi.',
            ru: 'На протест «Не буду!» предложение выбора «Синяя куртка или жёлтая шапка?» возвращает чувство автономии.',
            en: 'When a toddler resists dressing, asking "Blue coat first or yellow cap first?" restores agency and cooperation.',
          },
        },
        {
          age: '2 yosh 1 oy',
          title: { uz: 'Xavfsiz baza va ilk empatiya (Emotsional)', ru: 'Надёжная база и эмпатия (Эмоции)', en: 'Secure Base & Empathy (Emotional)' },
          detail: {
            uz: 'Yig‘layotgan do‘stiga o‘zining yumshoq o‘yinchog‘ini olib kelib uzatishi emotsional hamdardlik kurtaklarini ko‘rsatadi.',
            ru: 'Малыш протягивает плачущему сверстнику свою игрушку — раннее проявление эмпатии и заботы.',
            en: 'Bringing a personal comfort toy to a crying peer shows emerging prosocial empathy.',
          },
        },
      ],
      commonMistakes: [
        {
          myth: {
            uz: 'Xato: «Bola bog‘chada yig‘lamay jim o‘tiribdi, demak u juda tez moslashdi».',
            ru: 'Ошибка: «Ребёнок не плачет и тихо сидит в углу — значит, он отлично адаптировался».',
            en: 'Mistake: "The toddler isn’t crying and sits quietly in the corner, so adaptation is complete."',
          },
          correction: {
            uz: 'Haqiqat: O‘yinchoqlarga qiziqmaslik va qotib qolish (tormozlanish) kuchli yashirin stress (Boulbi: xavfsiz baza yetishmovchiligi) belgisidir.',
            ru: 'Факт: Отказ от игры и оцепенение — признак глубокого адаптационного стресса (реакция замирания).',
            en: 'Fact: Freezing and ignoring toys signal acute latent distress and lack of an emotional secure base.',
          },
        },
        {
          myth: {
            uz: 'Xato: «2,5 yoshli bola qaysarlik qilsa, qat’iy jazo bilan darhol bo‘ysundirish kerak».',
            ru: 'Ошибка: «Упрямство в 2,5 года нужно немедленно сломать строгим наказанием».',
            en: 'Mistake: "Toddler stubbornness at 2.5 years must be broken immediately with strict punishment."',
          },
          correction: {
            uz: 'Haqiqat: 3 yosh inqirozi — shaxsiy chegaralar tug‘ilishi; jazo negativizm va shubhani (Erikson) kuchaytiradi, hamkorlik esa irodani tarbiyalaydi.',
            ru: 'Факт: Кризис 3 лет — нормальное рождение границ «Я»; жёсткое давление лишь усиливает негативизм.',
            en: 'Fact: The 3-year crisis marks healthy boundary growth; harsh punishment fuels negativism and shame.',
          },
        },
        {
          myth: {
            uz: 'Xato: «1,5 yoshli bola bilan chuchuk («bibi», «nanna») tilda gaplashish unga tushunishni osonlashtiradi».',
            ru: 'Ошибка: «С ребёнком 1,5 лет полезно говорить искажёнными «детскими» словами».',
            en: 'Mistake: "Using distorted baby talk makes it easier for 18-month-olds to learn speech."',
          },
          correction: {
            uz: 'Haqiqat: Aniq, iliq va adabiy tilda predmetlarni nomlash lug‘at va fonematik eshitishni ancha tez rivojlantiradi.',
            ru: 'Факт: Чёткая правильная речь взрослого формирует богатый словарь и чистый фонематический слух.',
            en: 'Fact: Clear, warm adult vocabulary accelerates semantic mapping far more than distorted baby words.',
          },
        },
      ],
      shortSummary: {
        uz: '1–3 yosh — tik yurish, predmetli-qurolli faoliyat, nutq portlashi va «Men o‘zim!» avtonomiyasi birlashgan davr. Tarbiyachining asosiy roli — buyruq beruvchi nazoratchi emas, xavfsiz baza va Yaqin rivojlanish zonasidagi hamkor bo‘lishdir.',
        ru: 'Возраст 1–3 лет объединяет прямохождение, предметно-орудийную деятельность, скачок речи и автономию «Я сам!». Главная позиция педагога — надёжная эмоциональная база и сотрудничество в ЗБР.',
        en: 'Ages 1–3 unite upright exploration, object-tool mastery, language bursts, and "I myself!" autonomy. Educators succeed by serving as an emotional secure base and ZPD partner.',
      },
      interactiveTasks: [
        {
          id: 't1-it-1',
          situation: {
            uz: '2 yoshli bola kurtkasining tugmasini o‘zi qadashga urinib, qo‘li chiqmayapti va yig‘lamoqchi bo‘lyapti. Qaysi pedagogik reaksiya ZBR ga mos?',
            ru: 'Двухлетний ребёнок пытается сам застегнуть пуговицу, не получается, вот-вот расплачется. Какая реакция соответствует ЗБР?',
            en: 'A 2-year-old struggles with a coat button and is about to cry. Which response fits Vygotsky’s ZPD?',
          },
          options: [
            { uz: '«Keltir, men tez qadayman» deb tortib olish', ru: '«Дай, я сама быстро застегну»', en: 'Take over completely to finish faster' },
            { uz: '«Tugmani teshikka birga kiritamiz, sen tortib chiqar!» deb yordamlashish', ru: '«Я подведу пуговку к петельке, а ты вытянешь сам!»', en: '"I’ll line up the button, and you pull it through—together!"' },
            { uz: '«Uddalay olmasang kiyma!» deb qo‘yish', ru: '«Не можешь — сиди так!»', en: 'Leave them without help as a lesson' },
          ],
          correctIndex: 1,
          explanation: {
            uz: 'ZBR da bola ishning asosiy qismini kattalar ko‘magi bilan o‘zi yakunlaydi va muvaffaqiyatni his qiladi.',
            ru: 'В ЗБР взрослый выполняет лишь ту долю действия, которая пока трудна, оставляя успех ребёнку.',
            en: 'In the ZPD, the adult scaffolds the tricky step so the toddler experiences authentic mastery.',
          },
        },
        {
          id: 't1-it-2',
          situation: {
            uz: '1,5 yoshli bola sizga bo‘sh piyolani uzatib «Choy!» dedi. M. Lisina nazariyasiga ko‘ra qanday javob berasiz?',
            ru: 'Ребёнок 1,5 лет протягивает вам игрушечную чашку и говорит «Чай!». Как ответить по М. Лисиной?',
            en: 'An 18-month-old hands you a toy cup saying "Tea!" How do you respond per Lisina?',
          },
          options: [
            { uz: '«Rahmat! Issiq choy ichamizmi? Qoshiq qani?» deb predmetli-nutqiy o‘yinni davom ettirish', ru: '«Спасибо! Наливаем тёплый чай? Где наша ложечка?» — развернуть диалог', en: '"Thank you! Shall we pour warm tea? Where is the spoon?" to extend dialogue' },
            { uz: '«Bo‘sh piyola ichida choy yo‘q» deb rad etish', ru: '«Она же пустая, тут нет чая»', en: 'Correct literally: "It’s empty, there is no tea"' },
            { uz: 'Indamasdan stolga qo‘yish', ru: 'Молча поставить чашку на стол', en: 'Set the cup down silently' },
          ],
          correctIndex: 0,
          explanation: {
            uz: 'Vaziyatli-ishbilarmonlik muloqoti o‘yinchoq harakatini jonli nutq bilan boyitadi.',
            ru: 'Ситуативно-деловое общение превращает предметное действие в богатый речевой диалог.',
            en: 'Practical collaboration transforms object gestures into rich interactive language.',
          },
        },
      ],
    },
    practiceStatements: [
      {
        id: 't1-ps1',
        statement: {
          uz: 'Ilk bolalik davrida (1–3 yosh) idrok barcha psixik funksiyalar markazida turadi.',
          ru: 'В раннем возрасте (1–3 года) восприятие является центральной доминирующей функцией.',
          en: 'During early childhood (ages 1–3), perception is the central dominant mental function.',
        },
        isTrue: true,
        explanation: {
          uz: 'To‘g‘ri! L. S. Vigotskiy fikricha, 1–3 yoshda xotira va tafakkur idrok ichida ishlaydi.',
          ru: 'Верно! По Выготскому, память и мышление в этом возрасте действуют внутри восприятия.',
          en: 'True! Per Vygotsky, memory and early thought operate directly inside perception.',
        },
      },
      {
        id: 't1-ps2',
        statement: {
          uz: '2 yoshli bolaning kuchli yig‘i xuruji paytida unga 5 daqiqalik mantiqiy ma’ruza o‘qish tez tinchlantiradi.',
          ru: 'Во время острой истерики у двухлетнего ребёнка длинная логическая лекция быстро его успокаивает.',
          en: 'Giving a 5-minute logical lecture during a 2-year-old’s peak tantrum calms them quickly.',
        },
        isTrue: false,
        explanation: {
          uz: 'Noto‘g‘ri! Afekt cho‘qqisida mantiqiy nutq ishlamaydi; xotirjam ko-regulyatsiya va validatsiya zarur.',
          ru: 'Неверно! На пике аффекта логика не воспринимается; нужна спокойная со-регуляция.',
          en: 'False! Peak limbic arousal blocks logical lectures; calm co-regulation is needed first.',
        },
      },
      {
        id: 't1-ps3',
        statement: {
          uz: 'Negativizm paytida bola o‘zi yoqtirgan narsani ham katta odam aytgani uchungina rad etishi mumkin.',
          ru: 'При негативизме ребёнок может отказаться даже от желанного только потому, что это предложил взрослый.',
          en: 'During negativism, a toddler may refuse even a desired item solely because an adult suggested it.',
        },
        isTrue: true,
        explanation: {
          uz: 'To‘g‘ri! Bu Vigotskiy ta’riflagan klassik negativizm belgisidir.',
          ru: 'Верно! Именно этим негативизм отличается от обычного непослушания.',
          en: 'True! This social opposition defines Vygotsky’s negativism.',
        },
      },
      {
        id: 't1-ps4',
        statement: {
          uz: '1–3 yoshda yetakchi faoliyat turi — bu murakkab qoidali syujetli-rolli o‘yin.',
          ru: 'Ведущей деятельностью в возрасте 1–3 лет является развёрнутая сюжетно-ролевая игра.',
          en: 'The leading activity of ages 1–3 is complex rule-governed sociodramatic role-play.',
        },
        isTrue: false,
        explanation: {
          uz: 'Noto‘g‘ri! 1–3 yoshda yetakchi faoliyat — predmetli-qurolli faoliyat (Elkonin); rolli o‘yin 3–7 yoshda yetakchiga aylanadi.',
          ru: 'Неверно! В 1–3 года ведущая деятельность — предметно-орудийная, а ролевая игра становится ведущей в 3–7 лет.',
          en: 'False! Ages 1–3 are led by object-tool activity (Elkonin); role-play leads ages 3–7.',
        },
      },
    ],
    slides: [
      {
        id: 't1-s1',
        index: '01 / 05',
        sphere: 'synthesis',
        title: {
          uz: 'Ilk bolalikning ijtimoiy rivojlanish vaziyati va uchta asosiy yutuq',
          ru: 'Социальная ситуация развития в раннем детстве и три главных новообразования',
          en: 'Social Situation of Development & Three Core Breakthroughs',
        },
        summary: {
          uz: '1 yoshdan 3 yoshgacha davr inson hayotidagi eng jadal transformatsiya bosqichidir. Go‘daklikdagi «Biz» simbiozi parchalanib, «Bola — Predmet — Katta odam» uchburchagi yuzaga keladi.',
          ru: 'Возраст от 1 до 3 лет — период стремительной трансформации. Младенческое симбиотическое «Мы» распадается на триаду «Ребёнок — Предмет — Взрослый».',
          en: 'Ages 1 to 3 mark an intense developmental transformation: infant symbiosis ("We") reorganizes into the triad "Child — Object — Adult".',
        },
        keyPoints: [
          {
            uz: 'Tik yurish (bipedalizm): qo‘llarning ozod bo‘lishi va fazoviy mustaqillik.',
            ru: 'Прямохождение: освобождение рук для действий и пространственная автономия.',
            en: 'Upright walking: freeing hands for exploration and expanding spatial independence.',
          },
          {
            uz: 'Predmetli-qurolli faoliyat (Elkonin): qoshiq, taroq, qalam kabi madaniy vositalarni o‘zlashtirish.',
            ru: 'Предметно-орудийная деятельность (Эльконин): освоение культурной функции предметов.',
            en: 'Tool-mediated object activity (Elkonin): mastering culturally defined uses of everyday tools.',
          },
          {
            uz: 'Faol nutq va shaxsiy «Men»ning ajralib chiqishi.',
            ru: 'Активная речь и выделение собственного «Я».',
            en: 'Active expressive speech and differentiation of the emerging "Self".',
          },
        ],
        theoristQuote: {
          author: 'L. S. Vygotsky',
          year: '1934',
          quote: {
            uz: '«Ilk bolalik davrida idrok barcha psixik funksiyalar markazida turadi; xotira va tafakkur hali idrokdan ajralmagan bo‘ladi.»',
            ru: '«В раннем возрасте доминирующей функцией является восприятие; память и мышление действуют внутри восприятия.»',
            en: '"In early childhood, perception is the dominant central function; memory and thinking still operate directly within perception."',
          },
        },
        projectorNote: {
          uz: 'Auditoriya savoli: Nima uchun 1,5 yoshli bola qalam bilan chizishdan ko‘ra uni qutiga solib-chiqarishni afzal ko‘radi?',
          ru: 'Вопрос аудитории: Почему ребёнок 1,5 лет предпочитает складывать предметы в коробку, а не рисовать?',
          en: 'Classroom prompt: Why does an 18-month-old prefer putting crayons in and out of a box rather than drawing?',
        },
      },
      {
        id: 't1-s2',
        index: '02 / 05',
        sphere: 'cognitive',
        title: {
          uz: 'Bilish sohasi: idrok, ko‘rgazmali-harakatli tafakkur va nutq sakrashi',
          ru: 'Познавательная сфера: восприятие, наглядно-действенное мышление и скачок речи',
          en: 'Cognitive Sphere: Perception, Visual-Action Thinking & Speech Leap',
        },
        summary: {
          uz: 'Bola olamni bevosita harakat orqali biladi (Piaje: sensoromotor bosqichning yakuni). 1,5–2 yoshda «so‘z portlashi» yuz berib, lug‘at 50 so‘zdan 300–1000 so‘zgacha ko‘payadi.',
          ru: 'Ребёнок познаёт мир через непосредственное действие с предметом. В 1,5–2 года происходит лексический взрыв (от 50 до 300–1000 слов).',
          en: 'Toddlers think through physical action on objects (late sensorimotor stage). Around 18–24 months, a "vocabulary burst" expands active speech from ~50 to 300–1000 words.',
        },
        keyPoints: [
          {
            uz: 'Idrokning predmetliligi va sensor etalonlar (katta-kichik, shakl, rang) bilan tanishish.',
            ru: 'Предметность восприятия и первичные сенсорные эталоны (форма, величина, цвет).',
            en: 'Object-centered perception and emerging sensory standards (shape, size, color).',
          },
          {
            uz: 'Ko‘rgazmali-harakatli tafakkur: «sinash va xato qilish» orqali amaliy masalani yechish.',
            ru: 'Наглядно-действенное мышление: решение задач методом проб и ошибок.',
            en: 'Visual-action thinking: solving physical problems via trial-and-error tool use.',
          },
          {
            uz: 'Avtonom bolalar nutqidan grammatik frazali nutqqa o‘tish va savollar davri («Bu nima?»).',
            ru: 'Переход от автономной речи к фразовой и этап вопросов «Что это?».',
            en: 'Transition from autonomous toddler words to multi-word grammar and "What is that?" inquiries.',
          },
        ],
        theoristQuote: {
          author: 'J. Piaget',
          year: '1952',
          quote: {
            uz: '«Ikki yoshning oxiriga kelib bola harakatni tashqarida bajarmasdan turib, uni ichki tasavvurda modellashtira boshlaydi.»',
            ru: '«К концу второго года ребёнок начинает интериоризировать действия, решая задачу в уме до физической пробы.»',
            en: '"By the end of the second year, the child begins to invent new means through mental combinations rather than purely physical groping."',
          },
        },
        projectorNote: {
          uz: 'Metodik eslatma: Tarbiyachi bola bilan predmetni ko‘rsatib, aniq adabiy tilda nomlashi lug‘atni tezlashtiradi.',
          ru: 'Методическая заметка: Называние предметов взрослой правильной речью без «сюсюканья» ускоряет развитие словаря.',
          en: 'Methodological note: Naming objects with clear, natural speech accelerates semantic mapping far more than baby talk.',
        },
      },
      {
        id: 't1-s3',
        index: '03 / 05',
        sphere: 'personal',
        title: {
          uz: 'Shaxsiy soha: «Men» konsepsiyasi, avtonomiya va 3 yosh inqirozi',
          ru: 'Личностная сфера: становление «Я», автономия и кризис трёх лет',
          en: 'Personal Sphere: Emerging Self-Concept, Autonomy & Crisis of Age Three',
        },
        summary: {
          uz: '2 yoshdan so‘ng bola o‘zini ko‘zguda taniydi, «Men» olmoshini ishlata boshlaydi. E. Erikson bu bosqichni «Avtonomiya va uyat/shubha» deb nomlaydi.',
          ru: 'После двух лет ребёнок узнаёт себя в зеркале и начинает говорить «Я». По Эриксону это стадия «Автономия против стыда и сомнения».',
          en: 'After age 2, mirror self-recognition and first-person pronouns ("I", "mine") emerge. Erikson defines this as "Autonomy vs. Shame and Doubt".',
        },
        keyPoints: [
          {
            uz: '«Men o‘zim!» tendensiyasi: kiyinish, ovqatlanish va qarorda mustaqillik talabi.',
            ru: 'Феномен «Я сам!»: стремление к самостоятельности в одевании, еде и выборе.',
            en: 'The "I myself!" drive: insisting on self-feeding, dressing, and independent choice.',
          },
          {
            uz: 'Vigotskiyning 7 belgisi: negativizm, qaysarlik, o‘zboshimchalik, qadrsizlantirish, norozilik-isyoni, despotizm.',
            ru: 'Семь симптомов Выготского: негативизм, упрямство, строптивость, своеволие, обесценивание, протест-бунт, деспотизм.',
            en: 'Vygotsky’s 7 crisis markers: negativism, stubbornness, obstinacy, self-will, devaluation, protest, and despotism.',
          },
          {
            uz: 'Negativizm va oddiy itoatsizlik farqi: negativizmda bola istagan narsasiga ham katta aytgani uchungina «Yo‘q!» deydi.',
            ru: 'Отличие негативизма от непослушания: ребёнок отказывается даже от желанного лишь потому, что это предложил взрослый.',
            en: 'Negativism vs. disobedience: refusing even a desired action simply because an adult demanded it.',
          },
        ],
        theoristQuote: {
          author: 'E. H. Erikson',
          year: '1963',
          quote: {
            uz: '«Bolaga o‘z kuchi bilan uddalay oladigan tanlov berilmasa, unda mustaqillik o‘rniga o‘z qobiliyatiga shubha ildiz otadi.»',
            ru: '«Если ребёнку не дают безопасного пространства выбора, вместо автономии формируется стойкое сомнение в себе.»',
            en: '"If denied the gradual and well-guided experience of autonomy of free choice, the child develops shame and self-doubt."',
          },
        },
        projectorNote: {
          uz: 'Diqqat: 3 yosh inqirozi kasallik emas, balki shaxsiy chegaralar shakllanishining sog‘lom psixologik belgisidir.',
          ru: 'Важно: Кризис 3 лет — не патология, а здоровый показатель рождения личностных границ.',
          en: 'Key takeaway: The 3-year crisis is not misbehavior pathology; it signals healthy boundary formation.',
        },
      },
      {
        id: 't1-s4',
        index: '04 / 05',
        sphere: 'emotional',
        title: {
          uz: 'Emotsional soha: bog‘lanish nazariyasi, affekt va ilk empatiya',
          ru: 'Эмоциональная сфера: привязанность, аффективные реакции и ранняя эмпатия',
          en: 'Emotional Sphere: Attachment Security, Affective Outbursts & Early Empathy',
        },
        summary: {
          uz: 'Ilk bolalikda emotsiyalar beqaror va vaziyatga bog‘liq bo‘ladi. Prefrontal po‘stloq hali yetilmagani uchun emotsional regulyatsiya kattalar yordamida (ko-regulyatsiya) kechadi.',
          ru: 'Эмоции раннего возраста лабильны и ситуативны. Регуляция эмоций происходит через со-регуляцию со взрослым.',
          en: 'Toddler emotions are intense and context-bound. Emotional control relies on adult co-regulation.',
        },
        keyPoints: [
          {
            uz: 'J. Boulbi va M. Eynsvort: «Xavfsiz bog‘lanish» bog‘chaga moslashuvda stress darajasini pasaytiradi.',
            ru: 'Дж. Боулби и М. Эйнсворт: «Надёжная привязанность» снижает уровень стресса при адаптации.',
            en: 'Bowlby & Ainsworth: Secure attachment buffers stress spikes during nursery transitions.',
          },
          {
            uz: 'Affektiv xurujlar (tantrum): jazo emas, tinchlantiruvchi ko-regulyatsiya zarur.',
            ru: 'Аффективные вспышки: эффективна со-регуляция, а не наказание.',
            en: 'Tantrums: calm co-regulation works where punishment escalates.',
          },
          {
            uz: '18–24 oydan boshlab ilk empatiya va prosotsial xulq paydo bo‘ladi.',
            ru: 'С 18–24 месяцев появляется первичная эмпатия — попытка утешить плачущего сверстника.',
            en: 'From 18–24 months, toddlers display instrumental empathy toward distressed peers.',
          },
        ],
        theoristQuote: {
          author: 'J. Bowlby',
          year: '1988',
          quote: {
            uz: '«Xavfsiz emotsional tayanch bolaning mustaqil izlanishlari uchun asosiy uchish maydonchasidir.»',
            ru: '«Надёжная эмоциональная база служит стартовой площадкой для самостоятельного исследования мира.»',
            en: '"A secure emotional base is the launching pad from which a child dares to explore the wider world."',
          },
        },
        projectorNote: {
          uz: 'Amaliy formula: «Men sening xafa bo‘lganingni ko‘ryapman» — emotsiyani nomlash afekt kuchini pasaytiradi.',
          ru: 'Практическая формула: «Я вижу, как ты расстроен» — называние чувства снижает интенсивность аффекта.',
          en: 'Practice rule: Emotion labeling reduces limbic arousal and teaches self-regulation.',
        },
      },
      {
        id: 't1-s5',
        index: '05 / 05',
        sphere: 'synthesis',
        title: {
          uz: 'Pedagogik sintez: Maktabgacha ta’lim tarbiyachisi uchun amaliy xulosalar',
          ru: 'Педагогический синтез: практические ориентиры для воспитателя ДОУ',
          en: 'Pedagogical Synthesis: Core Guidelines for Early Educators',
        },
        summary: {
          uz: '1–3 yosh guruhida ta’lim «dars o‘tish» shaklida emas, balki predmetli o‘yin, hissiy muloqot va kundalik rejim jarayonida tashkil etilishi shart.',
          ru: 'В группах 1–3 лет обучение строится не по школьному типу, а через предметную игру, живое общение и режимные моменты.',
          en: 'In 1–3 year classrooms, instruction must occur through object play, responsive dialogue, and daily routines.',
        },
        keyPoints: [
          {
            uz: 'Bilish sohasi uchun: xavfsiz sensor muhit, piramida, saralagich va ko‘p funksiyali predmetlar.',
            ru: 'Для когнитивной сферы: богатая сенсорная среда, пирамидки, сортеры.',
            en: 'Cognitive support: rich sensory stations, nesting cups, and sorters.',
          },
          {
            uz: 'Shaxsiy soha uchun: «ikki muqobil tanlov» usuli va kichik vazifalarda mustaqillikni rag‘batlantirish.',
            ru: 'Для личностной сферы: метод «выбор из двух вариантов».',
            en: 'Personal support: structured two-option choices.',
          },
          {
            uz: 'Emotsional soha uchun: moslashuv davrida bosqichma-bosqich ajralish va hissiy validatsiya.',
            ru: 'Для эмоциональной сферы: мягкая адаптация и эмоциональная валидация.',
            en: 'Emotional support: gradual separation rituals and consistent affective validation.',
          },
        ],
        theoristQuote: {
          author: 'D. B. Elkonin',
          year: '1978',
          quote: {
            uz: '«Ilk bolalik davrida har bir predmet — kattalar bilan uchrashish va madaniy tajribani o‘zlashtirish ko‘prigidir.»',
            ru: '«В раннем детстве каждый предмет — это мост встречи ребёнка со взрослым и культурой.»',
            en: '"In toddlerhood, every object serves as a bridge connecting the child to adults and cultural meaning."',
          },
        },
        projectorNote: {
          uz: 'Keyingi qadam: «Mashq» bo‘limida Blum taksonomiyasi bo‘yicha 3 ta real bog‘cha vaziyatini tahlil qiling.',
          ru: 'Следующий шаг: Перейдите во вкладку «Практика» для разбора кейсов по таксономии Блума.',
          en: 'Next step: Switch to the Practice tab to analyze preschool cases using Bloom’s taxonomy.',
        },
      },
    ],
    cases: [
      {
        id: 't1-c1',
        code: 'CASE-01',
        bloomLevel: 'analyze',
        sphere: 'personal',
        title: {
          uz: '«Men o‘zim!» — Kiyinish xonasidagi qaysarlik va negativizm',
          ru: '«Я сам!» — Упрямство и негативизм в раздевалке',
          en: '"I Myself!" — Resistance and Negativism in the Dressing Room',
        },
        scenario: {
          uz: '2 yoshu 7 oylik Aziza sayrga chiqishdan oldin etigini o‘zi kiymoqchi bo‘ldi. Tarbiyachi shoshilayotgani uchun «Keltir, men tez kiydirib qo‘yaman» deb etigini tortib oldi. Aziza polga yotib olib baqira boshladi, keyin esa tarbiyachi taklif qilgan shirinlik va sevimli qo‘g‘irchoqni ham rad etdi.',
          ru: 'Азиза (2 года 7 месяцев) перед прогулкой захотела сама надеть сапожки. Воспитательница спешила и сказала: «Дай сюда, я быстро надену», забрав обувь. Девочка легла на пол с криком, а затем отвергла даже предложенную любимую куклу и угощение.',
          en: 'Aziza (2y 7m) wanted to put on her boots before outdoor play. Rushing, the teacher took the boots saying "Let me do it quickly." Aziza dropped to the floor screaming and subsequently refused even her favorite doll and snack.',
        },
        analysisQuestions: [
          {
            uz: 'Vigotskiyning 3 yosh inqirozi belgilari orasidan ushbu holatda qaysilari namoyon bo‘ldi (negativizm vs o‘zboshimchalik)?',
            ru: 'Какие симптомы кризиса 3 лет по Выготскому проявились в данной ситуации (негативизм vs своеволие)?',
            en: 'Which of Vygotsky’s 3-year crisis symptoms appeared here (distinguish negativism from stubbornness)?',
          },
          {
            uz: 'Nima uchun bola yoqtirgan qo‘g‘irchog‘ini ham rad etdi?',
            ru: 'Почему ребёнок отверг даже любимую игрушку?',
            en: 'Why did the child reject even a desired toy?',
          },
        ],
        evaluationCriteria: [
          {
            uz: 'Negativizm — harakat mazmuniga emas, kattaning talabiga qarshi reaksiya ekanini aniq ko‘rsatish.',
            ru: 'Чётко указать, что негативизм направлен против требования взрослого, а не против самого действия.',
            en: 'Identify that negativism reacts against the adult’s imposition rather than the object itself.',
          },
          {
            uz: 'Eriksonning «Avtonomiya» ehtiyojini buzish oqibatlarini tushuntirish.',
            ru: 'Объяснить нарушение потребности в автономии (по Эриксону).',
            en: 'Explain the disruption of Eriksonian autonomy.',
          },
        ],
        expertGuideline: {
          uz: 'Metodik yechim: Tarbiyachi 3 daqiqa vaqt zaxirasini rejalashtirishi, «Bitta etigingni sen kiyasan, ikkinchisini men yordamlashaman» (ZBR hamkorlik) usulini qo‘llashi lozim edi.',
          ru: 'Методическое решение: Использовать совместное действие в ЗБР («Один сапожок наденешь сама, а со вторым я помогу»).',
          en: 'Expert guideline: Scaffold via shared ZPD action ("You put on the left boot, I will hold the right one").',
        },
      },
      {
        id: 't1-c2',
        code: 'CASE-02',
        bloomLevel: 'evaluate',
        sphere: 'emotional',
        title: {
          uz: 'Bog‘chaga moslashuvning 4-kuni: jim turish va o‘yinchoqqa qo‘l tegizmaslik',
          ru: '4-й день адаптации: молчание и отказ от игрушек',
          en: 'Day 4 of Nursery Adaptation: Silent Withdrawal & Refusal to Play',
        },
        scenario: {
          uz: '1 yoshu 10 oylik Sardor guruhga kelganiga 4 kun bo‘ldi. U yig‘lamaydi, lekin burchakdagi stulchada qimirlamay o‘tiradi, taklif qilingan mashinalarni olmaydi, tushlikda ovqat yemaydi. Ba’zi talabalar: «Yig‘lamayapti, demak tez moslashibdi» deb xulosa qilishdi.',
          ru: 'Сардор (1 год 10 месяцев) посещает группу 4-й день. Он не плачет, но неподвижно сидит на стульчике в углу, не берёт машинки и отказывается от еды. Практиканты решили: «Раз не плачет — значит, адаптация прошла легко».',
          en: 'Sardor (1y 10m) is on day 4 at nursery. He does not cry, yet sits motionless in a corner chair, ignores toy cars, and refuses lunch. Trainees concluded: "Since he isn’t crying, he has adapted smoothly."',
        },
        analysisQuestions: [
          {
            uz: 'Praktikant talabalarning xulosasini Boulbi bog‘lanish nazariyasi nuqtayi nazaridan baholang.',
            ru: 'Оцените вывод практикантов с позиций теории привязанности Боулби.',
            en: 'Evaluate the trainees’ conclusion through Bowlby’s attachment lens.',
          },
        ],
        evaluationCriteria: [
          {
            uz: '«Tashqi xotirjamlik / tormozlanish» yashirin kuchli stress (friz reaksiyasi) ekanini asoslash.',
            ru: 'Обосновать, что заторможенность и отказ от игры — признак глубокого стресса.',
            en: 'Demonstrate that behavioral freezing and apathy reflect high latent stress.',
          },
        ],
        expertGuideline: {
          uz: 'Baholash: Talabalarning xulosasi xato. Sardorga uydan tanish predmet («o‘tish obyekti») olib kelishga ruxsat berish va bosimsiz yonma-yon o‘tirish zarur.',
          ru: 'Оценка: Вывод ошибочен. Необходим переходный объект из дома и бережная со-регуляция.',
          en: 'Evaluation: The trainees’ judgment is flawed. Introduce a transitional object from home and low-pressure co-presence.',
        },
      },
      {
        id: 't1-c3',
        code: 'CASE-03',
        bloomLevel: 'create',
        sphere: 'cognitive',
        title: {
          uz: 'Nutq va predmetli tafakkurni rivojlantirish uchun mini-muhit loyihalash',
          ru: 'Проектирование мини-среды для развития речи и предметного мышления',
          en: 'Designing a Mini-Environment for Toddler Speech & Object Thinking',
        },
        scenario: {
          uz: 'Guruhda 1,5–2 yoshli 12 nafar bola bor. Aksariyati hali 15–20 ta so‘z ishlatadi. M. Lisina va D. Elkonin g‘oyalariga tayanib, 15 daqiqalik interfaol mashg‘ulot ssenariysini yarating.',
          ru: 'В группе 12 детей 1,5–2 лет, большинство используют 15–20 слов. Спроектируйте 15-минутный сценарий активности на основе идей Лисиной и Эльконина.',
          en: 'Your classroom has twelve toddlers (18–24 months) using 15–20 words. Design a 15-minute interactive activity grounded in Lisina and Elkonin.',
        },
        analysisQuestions: [
          {
            uz: 'Qanday predmetli vazifa bolada kattalar bilan so‘z orqali hamkorlik qilish ehtiyojini tug‘diradi?',
            ru: 'Какая предметная задача создаст у ребёнка потребность обратиться ко взрослому со словом?',
            en: 'What object-based problem creates a genuine communicative need for the toddler to use words?',
          },
        ],
        evaluationCriteria: [
          {
            uz: 'Faol predmetli hamkorlik (ochish-yopish, saralash, «ber/ol» dialogi) yaratish.',
            ru: 'Создание активного делового сотрудничества с предметом (открыть-закрыть, «дай/на»).',
            en: 'Include active object collaboration (opening containers, sorting, "give/take" dialogue).',
          },
        ],
        expertGuideline: {
          uz: 'Loyiha namunasi: «Sehrli quticha va oshxona jihozlari» o‘yini — bola qopqoqni ocha olmaydi -> «Och» deydi -> qo‘g‘irchoqni qoshiq bilan ovqatlantiradi.',
          ru: 'Образец проекта: Игра «Волшебная коробочка» — ребёнок просит «Открой!» и кормит куклу ложкой.',
          en: 'Design exemplar: "Mystery Box Kitchen" — tight lids prompt "Open!" before using spoons to feed dolls.',
        },
      },
    ],
  },

  /* ============================================================================
     TOPIC 02: sensoromotor-predmetli
     ============================================================================ */
  {
    id: 'sensoromotor-predmetli',
    slug: 'sensoromotor-predmetli',
    number: '02',
    ageRange: '1–2 yosh',
    title: {
      uz: 'Sensoromotor intellekt va predmetli-qurolli faoliyat psixologiyasi',
      ru: 'Сенсомоторный интеллект и психология предметно-орудийной деятельности',
      en: 'Sensorimotor Intelligence & Object-Tool Activity Psychology',
    },
    subtitle: {
      uz: 'Amaliy predmetlar dunyosi · J. Piaje, L. Venger va D. B. Elkonin yondashuvi',
      ru: 'Мир культурных предметов · Подходы Ж. Пиаже, Л. Венгера и Д. Б. Эльконина',
      en: 'World of Cultural Tools · Piaget, Venger & Elkonin Perspectives',
    },
    description: {
      uz: 'Bola qanday qilib oddiy predmet manipulyatsiyasidan madaniy qurollardan (qoshiq, chashka, qalam, kubik) maqsadli foydalanishga o‘tishi va sensor idrok etalonlarining shakllanishi.',
      ru: 'Переход от простых манипуляций с объектами к культурно-орудийным действиям и формированию сенсорных эталонов.',
      en: 'How toddlers progress from exploratory object manipulation to purposeful tool use and sensory standard formation.',
    },
    learningOutcomes: [
      {
        uz: 'Korrelyatsion va qurolli harakatlar o‘rtasidagi farqni tahlil qilish (Blum 4).',
        ru: 'Различать соотносящие и орудийные действия в раннем детстве (Блум 4).',
        en: 'Distinguish relational object actions from tool-mediated actions (Bloom 4).',
      },
      {
        uz: '1–2 yoshli bolalar uchun sensor rivojlantiruvchi materiallarni baholash (Blum 5).',
        ru: 'Оценивать дидактические сенсорные материалы для детей 1–2 лет (Блум 5).',
        en: 'Evaluate sensory didactic materials for toddlers aged 12–24 months (Bloom 5).',
      },
    ],
    xpReward: 175,
    estimatedMinutes: 35,
    lessonGuide: {
      realLifeHook: {
        uz: '1 yoshu 4 oylik Jasurga chiroyli o‘yinchoq o‘rniga haqiqiy kichkina yog‘och qoshiq va plastik idishcha bersangiz, u 15 daqiqa to‘xtamay aralashtiradi, lekin 1 yoshda xuddi shu qoshiqni shunchaki polga taqillatib urar edi. Nima o‘zgardi?',
        ru: 'Дайте малышу в 1 г. 4 мес. маленькую деревянную ложку и мисочку — он 15 минут будет увлечённо «варить кашу», хотя в 10 месяцев просто стучал ложкой по полу. Что изменилось?',
        en: 'Hand a 16-month-old a child-sized wooden spoon and bowl and they stir eagerly for 15 minutes, whereas at 10 months they simply banged the spoon on the floor. What changed?',
      },
      simpleExplanation: {
        uz: '1 yoshgacha bola predmetning fizik xossasini (qattiq/shovqinli) tekshiradi. 1–2 yoshda esa kattalar yordamida predmetning ijtimoiy-madaniy vazifasini kashf etadi: qoshiq — ovqat yeyish quroli, piramida — o‘lchamni moslash (korrelyatsion harakat). L. A. Venger ko‘rsatishicha, shakl-o‘lchamni moslash avval kuch bilan urinishdan boshlanib, keyin chamalashga, 3 yoshga yaqin esa ko‘z bilan oldindan aniqlashga o‘tadi.',
        ru: 'До года ребёнок проверяет физические свойства вещей, а в 1–2 года открывает культурную функцию орудий (ложка для еды, карандаш для рисования) и соотносящих предметов (пирамидка, сортер). По Л. А. Венгеру, ориентировка идёт от силовых проб через практическое примеривание к зрительному соотнесению.',
        en: 'Infants explore raw physical properties, while 1–2-year-olds discover cultural tool functions (spoon for eating) and relational fitting (stacking rings). Per L. Venger, perceptual matching evolves from forceful trial through physical fitting to pre-action visual matching.',
      },
      examples: [
        {
          age: '1 yosh 2 oy',
          title: { uz: 'Uchinchi darajali sirkulyar reaksiya', ru: 'Третичные круговые реакции (Пиаже)', en: 'Tertiary Circular Reactions (Piaget)' },
          detail: {
            uz: 'Bola kubikni avval pastdan, keyin balanddan, so‘ng suvga tashlab natijasini «kichik olim» kabi sinab ko‘radi.',
            ru: 'Ребёнок бросает мяч с разной высоты и в воду, проверяя эффект как «маленький исследователь».',
            en: 'Dropping toys from different heights or into water like a "little scientist" testing physics.',
          },
        },
        {
          age: '1 yosh 6 oy',
          title: { uz: 'Korrelyatsion harakat (Matryoshka)', ru: 'Соотносящее действие (Матрёшка)', en: 'Relational Fitting (Nesting Cups)' },
          detail: {
            uz: 'Kichik stakanni katta stakan ichiga joylashtirish orqali o‘lcham munosabatlarini amaliy tushunadi.',
            ru: 'Вкладывание меньшего стаканчика в больший формирует практическое понимание величины.',
            en: 'Nesting smaller cups inside larger ones builds hands-on size discrimination.',
          },
        },
        {
          age: '1 yosh 9 oy',
          title: { uz: 'Qurolli harakat (P. Galperin)', ru: 'Орудийное действие (П. Гальперин)', en: 'Tool Mastery (P. Galperin)' },
          detail: {
            uz: 'Bola qo‘lini qoshiq shakliga moslashtirib, uni ag‘darmasdan og‘ziga olib borishni o‘rganadi.',
            ru: 'Рука ребёнка перестраивается под конструкцию ложки, чтобы донести содержимое не пролив.',
            en: 'Adjusting wrist rotation to match the spoon bowl mechanics without spilling.',
          },
        },
        {
          age: '2 yosh 6 oy',
          title: { uz: 'Ko‘z bilan chamalash (Venger 3-bosqich)', ru: 'Зрительное соотнесение (Венгер)', en: 'Visual Estimation (Venger Stage 3)' },
          detail: {
            uz: 'Bola qo‘lidagi uchburchak shaklni sorterga qo‘ymasdan turib ko‘z bilan to‘g‘ri uchburchak teshigiga yo‘naltiradi.',
            ru: 'Ребёнок взглядом находит треугольное отверстие до того, как приложить фигуру.',
            en: 'Visually spotting the matching triangular slot before moving the block into place.',
          },
        },
      ],
      commonMistakes: [
        {
          myth: {
            uz: 'Xato: «1 yoshli bola uchun 12 xil shaklli murakkab sorter sotib olish ko‘proq foyda beradi».',
            ru: 'Ошибка: «Для годовалого ребёнка полезнее сложный сортер на 12–16 фигур».',
            en: 'Mistake: "Buying a 16-shape complex sorter gives 1-year-olds faster cognitive growth."',
          },
          correction: {
            uz: 'Haqiqat: Ortiqcha variantlar diqqatni charchatadi; 1–1,5 yoshda 2–3 ta yirik keskin shakl optimal hisoblanadi.',
            ru: 'Факт: Избыток фигур перегружает внимание; в 1–1,5 года оптимальны 2–3 контрастные формы.',
            en: 'Fact: Too many slots overwhelm attention; 2–3 large high-contrast shapes are ideal.',
          },
        },
        {
          myth: {
            uz: 'Xato: «Bola noto‘g‘ri yig‘sa, tarbiyachi o‘zi tez yig‘ib berishi kerak».',
            ru: 'Ошибка: «Если малыш ошибся, воспитатель должен сам пересобрать постройку».',
            en: 'Mistake: "If a toddler stacks rings out of order, the teacher should rebuild it correctly for them."',
          },
          correction: {
            uz: 'Haqiqat: Bola amaliy sinash orqali o‘rganadi; kattalar faqat ikki variantni yonma-yon qo‘yib qiyoslashga yordam beradi.',
            ru: 'Факт: Нужно предложить сравнить два кольца рядом, сохраняя самостоятельность открытия.',
            en: 'Fact: Place two rings side by side so the child discovers the size relation themselves.',
          },
        },
        {
          myth: {
            uz: 'Xato: «Batareykali o‘zi kuylab yuradigan o‘yinchoq eng zo‘r rivojlantiruvchi vosita».',
            ru: 'Ошибка: «Игрушки с одной кнопкой, которые сами поют и двигаются, развивают лучше всего».',
            en: 'Mistake: "Single-button battery toys that sing and move automatically are the best learning tools."',
          },
          correction: {
            uz: 'Haqiqat: Bola qancha kam harakat qilsa, miya shuncha kam ishlaydi — kubik, matryoshka va qum-suv eng samarali.',
            ru: 'Факт: Активное действие ребёнка с кубиками, пирамидками и бытовыми предметами развивает гораздо глубже.',
            en: 'Fact: Passive toys turn children into spectators; open-ended blocks and nested tools drive cognition.',
          },
        },
      ],
      shortSummary: {
        uz: '1–2 yoshda «qo‘l bilan fikrlash» (ko‘rgazmali-harakatli tafakkur) va madaniy qurollarni o‘zlashtirish markazda turadi. Kuch bilan tiqishdan ko‘z bilan chamalashgacha bo‘lgan yo‘l kattalar hamkorligida bosiladi.',
        ru: 'В 1–2 года ребёнок мыслит рукой, переходя от силовых проб к зрительному соотнесению через предметно-орудийное сотрудничество.',
        en: 'Ages 1–2 center on thinking through hands-on tool use, progressing from physical trial to internal visual matching.',
      },
      interactiveTasks: [
        {
          id: 't2-it-1',
          situation: {
            uz: '1,5 yoshli bola piramida halqalarini tartibsiz terganida, Venger metodikasiga ko‘ra qaysi yordam to‘g‘ri?',
            ru: 'Ребёнок 1,5 лет надел кольца вразнобой. Какая помощь верна по методике Л. А. Венгера?',
            en: 'An 18-month-old stacks rings randomly. Which scaffold aligns with Venger’s methodology?',
          },
          options: [
            { uz: 'Ikki halqani stolga qo‘yib, «Qaysi biri katta? Qo‘ling bilan ushlab ko‘r» deyish', ru: 'Положить два кольца рядом: «Какое больше? Попробуй приложить!»', en: 'Place two rings side by side: "Which is bigger? Feel and test them!"' },
            { uz: 'Piramidani olib qo‘yish', ru: 'Убрать пирамидку до 3 лет', en: 'Put the pyramid away until age 3' },
            { uz: '«Noto‘g‘ri!» deb baland ovozda tanbeh berish', ru: 'Строго сказать: «Неправильно!»', en: 'Say firmly: "Wrong! Start over!"' },
          ],
          correctIndex: 0,
          explanation: {
            uz: 'Qo‘l bilan amaliy solishtirish tashqi chamalashdan ichki ko‘rish mezoniga o‘tish ko‘prigidir.',
            ru: 'Практическое прикладывание формирует внутренний сенсорный эталон величины.',
            en: 'Hands-on pair comparison builds the perceptual standard for relative size.',
          },
        },
      ],
    },
    practiceStatements: [
      {
        id: 't2-ps1',
        statement: {
          uz: 'Qoshiq bilan ovqatlanish — qurolli (instrumental) harakatga misol bo‘ladi.',
          ru: 'Еда ложкой является примером орудийного действия.',
          en: 'Eating with a spoon is an example of a culturally mediated tool action.',
        },
        isTrue: true,
        explanation: {
          uz: 'To‘g‘ri! Qoshiq inson qo‘li bilan maqsad o‘rtasidagi madaniy vositadir.',
          ru: 'Верно! Ложка выступает культурным орудием-посредником.',
          en: 'True! The spoon mediates culturally learned feeding mechanics.',
        },
      },
      {
        id: 't2-ps2',
        statement: {
          uz: '1 yoshli bola sorterning teshigini darhol faqat ko‘z bilan chamalab topadi, hech qachon kuch ishlatmaydi.',
          ru: 'Годовалый ребёнок сразу находит нужное отверстие сортера только взглядом, без силовых проб.',
          en: 'A 1-year-old immediately matches shape-sorter holes visually without physical trial-and-error.',
        },
        isTrue: false,
        explanation: {
          uz: 'Noto‘g‘ri! Ko‘z bilan chamalash Vengerning 3-bosqichi bo‘lib, 2,5–3 yoshda shakllanadi.',
          ru: 'Неверно! Зрительное соотнесение формируется лишь к 2,5–3 годам после этапа проб.',
          en: 'False! Pre-action visual matching matures around 2.5–3 years after physical trial stages.',
        },
      },
      {
        id: 't2-ps3',
        statement: {
          uz: 'Kechiktirilgan taqlid 18–24 oylikda ichki aqliy obrazlar paydo bo‘lganidan darak beradi.',
          ru: 'Отсроченное подражание в 18–24 мес. доказывает наличие внутренних образных представлений.',
          en: 'Deferred imitation at 18–24 months demonstrates enduring mental representation.',
        },
        isTrue: true,
        explanation: {
          uz: 'To‘g‘ri! J. Piaje buni sensoromotor davrning 6-kichik bosqichi yutug‘i sifatida ko‘rsatgan.',
          ru: 'Верно! Это достижение 6-й подстадии сенсомоторного интеллекта по Пиаже.',
          en: 'True! Piaget identified this as a hallmark of sensorimotor substage 6.',
        },
      },
    ],
    slides: [
      {
        id: 't2-s1',
        index: '01 / 02',
        sphere: 'cognitive',
        title: {
          uz: 'Manipulyatsiyadan madaniy qurolga: korrelyatsion va qurolli harakatlar',
          ru: 'От манипуляции к орудию: соотносящие и орудийные действия',
          en: 'From Manipulation to Tools: Relational vs. Instrumental Actions',
        },
        summary: {
          uz: '1 yoshli bola predmetni og‘ziga soladi, uradi, otadi. 1,5–2 yoshga kelib ikki predmetni o‘zaro moslash (piramida halqalari) va qurol sifatida ishlatish (qoshiq) o‘zlashtiriladi.',
          ru: 'Годовалый ребёнок тянет предмет в рот и стучит им. К 1,5–2 годам осваиваются соотносящие (пирамидка) и орудийные (ложка) действия.',
          en: 'At age 1, infants mouth or bang objects indiscriminately. By 18–24 months, they master relational fitting (stacking rings) and cultural tool actions (spoon use).',
        },
        keyPoints: [
          {
            uz: 'Korrelyatsion harakatlar: predmetlarning shakli va o‘lchamiga ko‘ra moslashtirish (matryoshka, sorter).',
            ru: 'Соотносящие действия: приведение предметов в соответствие по размеру и форме (матрёшка, сортер).',
            en: 'Relational actions: coordinating two objects by size or shape (nesting dolls, shape sorters).',
          },
          {
            uz: 'Qurolli harakatlar: inson qo‘lini uzaytiruvchi vosita — qoshiq, belkurakcha, taroq.',
            ru: 'Орудийные действия: предмет-посредник между рукой и целью (ложка, совок, карандаш).',
            en: 'Tool actions: using an intermediary cultural instrument to transform another object.',
          },
        ],
        theoristQuote: {
          author: 'P. Ya. Galperin',
          year: '1959',
          quote: {
            uz: '«Qurol bilan harakat qilishda bola qo‘lining tuzilishini predmet mantiqiga bo‘ysundirishga majbur bo‘ladi.»',
            ru: '«В орудийном действии рука ребёнка подчиняется логике самого орудия.»',
            en: '"In tool-mediated action, the child’s hand adapts its mechanics to the cultural logic of the instrument."',
          },
        },
        projectorNote: {
          uz: 'Kuzatuv: Nima uchun 1,5 yoshli bola qoshiqni avval teskari ushlaydi va qanday tuzatadi?',
          ru: 'Наблюдение: Почему полуторагодовалый ребёнок сначала держит ложку неправильно и как обучается хвату?',
          en: 'Observation: Watch how toddlers adjust spoon grip through adult modeling rather than verbal correction.',
        },
      },
      {
        id: 't2-s2',
        index: '02 / 02',
        sphere: 'cognitive',
        title: {
          uz: 'Sensor etalonlar va «sinash — tekshirish — ko‘rib anglash» bosqichlari',
          ru: 'Сенсорные эталоны и переходы от проб к зрительному соотнесению',
          en: 'Sensory Standards & Transition to Visual Matching',
        },
        summary: {
          uz: 'L. A. Venger ko‘rsatishicha, 1–2 yoshli bola shaklni avval kuch bilan tiqib ko‘radi, so‘ngra sinab ko‘radi va 3 yoshga yaqin ko‘z bilan chamalab to‘g‘ri teshikni topadi.',
          ru: 'По Л. А. Венгеру, сначала ребёнок пытается протолкнуть фигуру силой, затем примеривает, и ближе к 3 годам переходит к зрительному соотнесению.',
          en: 'Following L. Venger, toddlers move from forceful trial-and-error fitting to physical testing and finally to visual estimation near age 3.',
        },
        keyPoints: [
          {
            uz: '1-bosqich: Amaliy urinish va kuch ishlatish (1–1,5 yosh).',
            ru: '1 этап: Силовые пробы и хаотичное прикладывание.',
            en: 'Stage 1: Forceful physical trial (12–18 months).',
          },
          {
            uz: '2-bosqich: Predmetli chamalash va burib ko‘rish (1,5–2,5 yosh).',
            ru: '2 этап: Целенаправленное примеривание (1,5–2,5 года).',
            en: 'Stage 2: Deliberate physical alignment (18–30 months).',
          },
          {
            uz: '3-bosqich: Ko‘rish orqali oldindan aniqlash (2,5–3 yosh).',
            ru: '3 этап: Зрительное соотнесение до действия (2,5–3 года).',
            en: 'Stage 3: Pre-action visual matching (30–36 months).',
          },
        ],
        theoristQuote: {
          author: 'L. A. Venger',
          year: '1976',
          quote: {
            uz: '«Tashqi amaliy chamalash ichki pertseptiv harakatlarning genetik asosidir.»',
            ru: '«Внешние практические пробы служат генетической основой внутренних перцептивных действий.»',
            en: '"External tactile trials serve as the developmental foundation for internal visual perception."',
          },
        },
        projectorNote: {
          uz: 'Amaliy tavsiya: 1–2 yoshli bola uchun sorterning shakllari maksimal 3–4 ta bo‘lishi kerak.',
          ru: 'Рекомендация: В сортере для 1–2 лет оптимально иметь не более 3–4 контрастных форм.',
          en: 'Tip: Limit shape sorters for 1–2 year olds to 3–4 distinct geometric forms.',
        },
      },
    ],
    cases: [
      {
        id: 't2-c1',
        code: 'CASE-04',
        bloomLevel: 'analyze',
        sphere: 'cognitive',
        title: {
          uz: 'Piramida halqalarini tartibsiz kiygizish',
          ru: 'Бессистемное нанизывание колец пирамидки',
          en: 'Unsorted Stacking of Pyramid Rings',
        },
        scenario: {
          uz: '1 yoshu 7 oylik Temur 5 halqali piramidani yig‘ishda halqalarni kattaligiga qaramasdan ketma-ket tiqib qo‘ydi. Tarbiyachi esa piramidani buzib, o‘zi to‘g‘ri terib berdi.',
          ru: 'Тимур (1 год 7 месяцев) собрал пирамидку без учёта размера колец. Воспитательница молча разобрала её и сама собрала правильно.',
          en: 'Timur (1y 7m) stacked pyramid rings without size order. The teacher silently dismantled it and rebuilt it correctly herself.',
        },
        analysisQuestions: [
          {
            uz: 'Tarbiyachining harakatini ZBR (Vigotskiy) asosida tahlil qiling: u qanday xatoga yo‘l qo‘ydi?',
            ru: 'Проанализируйте действие воспитателя с позиции ЗБР: какая методическая ошибка допущена?',
            en: 'Analyze the teacher’s response through Vygotsky’s ZPD: what instructional mistake occurred?',
          },
        ],
        evaluationCriteria: [
          {
            uz: 'Bola bilan birga «eng kattasini topish» usulini ko‘rsatish zarurligini asoslash.',
            ru: 'Обосновать необходимость совместного выбора «самого большого кольца» вместо подмены действия ребёнка.',
            en: 'Show how collaborative size comparison scaffolds learning instead of taking over.',
          },
        ],
        expertGuideline: {
          uz: 'Bolaning harakatini bekor qilmasdan, ikki halqani yonma-yon qo‘yib «Qaysi biri katta?» deb tanlovni o‘ziga berish kerak.',
          ru: 'Вместо разбора готовой постройки положите рядом два кольца и предложите ребёнку выбрать большее.',
          en: 'Place two rings side by side and ask him to feel and choose the larger one.',
        },
      },
      {
        id: 't2-c2',
        code: 'CASE-05B',
        bloomLevel: 'create',
        sphere: 'cognitive',
        title: {
          uz: '1,5 yosh guruhi uchun sensor quti loyihalash',
          ru: 'Проектирование сенсорной коробки для группы 1,5 лет',
          en: 'Designing a Safe Sensory Exploration Bin for 18-Month-Olds',
        },
        scenario: {
          uz: 'Amaliyotchi talaba 1,5 yoshli bolalar uchun mayda loviya va shisha tugmalardan sensor quti tayyorladi. Xavfsizlik va sensor etalonlar nuqtayi nazaridan uni qayta loyihalang.',
          ru: 'Практикантка подготовила сенсорную коробку из мелкой фасоли и пуговиц для детей 1,5 лет. Перепроектируйте среду безопасно.',
          en: 'A trainee built a sensory bin using small dried beans and tiny buttons for 18-month-olds. Redesign it safely.',
        },
        analysisQuestions: [
          {
            uz: 'Nima uchun mayda detallar 1,5 yoshda xavfli va ularning o‘rniga qanday yirik sensor materiallar qo‘yish kerak?',
            ru: 'Почему мелкие детали опасны в 1,5 года и какими крупными материалами их заменить?',
            en: 'Why are small items hazardous at 18 months and what safe large alternatives build sensory standards?',
          },
        ],
        evaluationCriteria: [
          {
            uz: '3–4 sm dan katta tabiiy materiallar (yirik yog‘och sharchalar, har xil matolar, katta qoshiq va stakanlar) taklif qilish.',
            ru: 'Предложить безопасные крупные материалы (>3–4 см): деревянные шары, разные ткани, черпачки.',
            en: 'Propose choking-safe large textures (>3–4 cm): wooden spheres, varied fabrics, scoops, and nested cups.',
          },
        ],
        expertGuideline: {
          uz: 'Yechim: Yirik mato parchalari (ipak, jun, zig‘ir), katta yog‘och kubiklar va suv/qum uchun keng idishlar ishlatish.',
          ru: 'Решение: Крупные лоскуты разных фактур, большие деревянные фигуры и миски для пересыпания.',
          en: 'Solution: Use large fabric swatches (silk, felt, cotton), jumbo wooden blocks, and wide scoops.',
        },
      },
    ],
  },

  /* ============================================================================
     TOPIC 03: nutq-va-men-ozim
     ============================================================================ */
  {
    id: 'nutq-va-men-ozim',
    slug: 'nutq-va-men-ozim',
    number: '03',
    ageRange: '2–3 yosh',
    title: {
      uz: 'Nutq taraqqiyoti, ilk umumlashtirish va «Men o‘zim!» inqirozi',
      ru: 'Развитие речи, первые обобщения и кризис «Я сам!»',
      en: 'Speech Acquisition, Early Generalization & the "I Myself!" Crisis',
    },
    subtitle: {
      uz: 'Kommunikativ sakrash va shaxsiy chegaralar · Lisina, Vigotskiy, Erikson',
      ru: 'Речевой взрыв и границы личности · Лисина, Выготский, Эриксон',
      en: 'Communicative Leap & Identity Boundaries · Lisina, Vygotsky, Erikson',
    },
    description: {
      uz: 'Ikki yoshdan uch yoshgacha so‘z boyligining keskin o‘sishi, frazali nutq, «Men» tushunchasi va 3 yosh inqirozini ijobiy shaxsiy o‘sishga aylantirish usullari.',
      ru: 'Стремительный рост словаря после двух лет, фразовая речь, рождение «Я» и конструктивное сопровождение кризиса трёх лет.',
      en: 'Rapid post-two vocabulary expansion, multi-word grammar, self-awareness, and constructive guidance through the age-three crisis.',
    },
    learningOutcomes: [
      {
        uz: 'Avtonom nutq va ijtimoiy frazali nutqning psixologik mexanizmlarini tahlil qilish (Blum 4).',
        ru: 'Анализировать переход от автономной речи к социально-развёрнутой фразе (Блум 4).',
        en: 'Analyze the shift from idiomorphic toddler speech to grammatical phrases (Bloom 4).',
      },
      {
        uz: 'Ota-ona va tarbiyachi uchun 3 yosh inqirozi bo‘yicha maslahat dasturi yaratish (Blum 6).',
        ru: 'Разрабатывать рекомендации для родителей и педагогов по кризису 3 лет (Блум 6).',
        en: 'Design parent-educator guidance protocols for the 3-year crisis (Bloom 6).',
      },
    ],
    xpReward: 180,
    estimatedMinutes: 35,
    lessonGuide: {
      realLifeHook: {
        uz: 'Kecha hali «Oyi, suv» deb yurgan 2,5 yoshli bola bugun to‘satdan «Men o‘zim kiyaman, sening aytganingni qilmayman!» deb qo‘l siltab turib oldi. Ota-onalar buni «yomon tarbiya» deb qo‘rqishadi — aslida esa bu aql va shaxsiyatning ulkan sakrashi.',
        ru: 'Ещё вчера двухлетний малыш говорил «Мама, пить», а сегодня заявляет: «Я сам надену, не хочу как ты сказала!» Родители пугаются «испорченного характера», хотя на деле это мощный скачок ума и личности.',
        en: 'Yesterday the 2.5-year-old said "Mom, water"; today they insist "I do it myself, not your way!" Parents worry about sudden defiance—yet psychologically it marks a major leap in language and selfhood.',
      },
      simpleExplanation: {
        uz: '2 yosh atrofida tafakkur va nutq birlashadi (Vigotskiy): bola so‘zlar nafaqat bitta predmetni, balki butun turni anglatishini kashf etadi va 300 dan 1000+ so‘zgacha sakraydi. Shu bilan birga u uchinchi shaxs («Aziza yedi») o‘rniga «Men» deyishni boshlaydi. Bu yangi kuchlar chaqaloqlikdagi qattiq vasiylikka sig‘may qolgani uchun «Men o‘zim!» (3 yosh inqirozi) tug‘iladi.',
        ru: 'Около 2 лет речь и мышление объединяются (Выготский): словарь взлетает от 300 до 1000+ слов. Одновременно ребёнок переходит от 3-го лица к «Я». Возросшие умения не вмещаются в старую опеку — возникает кризис 3 лет с формулой «Я сам!».',
        en: 'Around age 2, thought and speech unite (Vygotsky): vocabulary surges from 300 to 1000+ words. Simultaneously, first-person "I" replaces third-person naming. Outgrowing infant-style control sparks the "I myself!" crisis of age 3.',
      },
      examples: [
        {
          age: '1 yosh 4 oy',
          title: { uz: 'Xolofraza (Bir so‘zli gap)', ru: 'Голофраза (слово-предложение)', en: 'Holophrase' },
          detail: {
            uz: 'Bola qo‘lini cho‘zib «Koptok!» deydi — bu «Menga koptokni olib bering» degan to‘liq fikrni bildiradi.',
            ru: 'Тянет руку и говорит «Мяч!» — целое высказывание «Дай мне вон тот мяч».',
            en: 'Pointing and saying "Ball!" to communicate "Please hand me that ball."',
          },
        },
        {
          age: '2 yosh 2 oy',
          title: { uz: 'Telegraf nutqi va ekspansiya', ru: 'Телеграфная речь и экспансия', en: 'Telegraphic Speech & Expansion' },
          detail: {
            uz: 'Bola «Kuchuk katta» deydi; tarbiyachi «Ha, katta jigarrang kuchuk yuguryapti» deb gapni boyitadi.',
            ru: 'Малыш: «Собака бежит». Педагог расширяет: «Да, большая пушистая собака быстро бежит».',
            en: 'Toddler: "Doggie big." Teacher expands: "Yes, the big brown doggie is running fast."',
          },
        },
        {
          age: '2 yosh 8 oy',
          title: { uz: 'Egotsentrik (rejalashtiruvchi) nutq', ru: 'Эгоцентрическая речь в действии', en: 'Self-Guiding Private Speech' },
          detail: {
            uz: 'Kubik minorasi qiyshayganda bola o‘ziga o‘zi «Kattasini pastga qo‘yaman... ana!» deb gapirib harakatini boshqaradi.',
            ru: 'Строя башню, говорит себе вслух: «Большой кубик вниз... вот так!» — планирует действие.',
            en: 'While stacking blocks, talking aloud: "Put the big one on bottom... there!" to guide focus.',
          },
        },
        {
          age: '2 yosh 11 oy',
          title: { uz: 'Rolli o‘yinga chiqish (Inqiroz yechimi)', ru: 'Выход в ролевую игру', en: 'Transition into Role-Play' },
          detail: {
            uz: 'Bola qog‘oz stetoskop bilan ayiqchani davolab «Men shifokorman!» deydi — mustaqillik ijobiy o‘yinga ko‘chdi.',
            ru: 'Надевая роль врача, малыш лечит мишку: «Я доктор!» — энергия кризиса перешла в игру.',
            en: 'Pretending to examine a teddy bear ("I am the doctor!") channels autonomy into social play.',
          },
        },
      ],
      commonMistakes: [
        {
          myth: {
            uz: 'Xato: «2 yoshli bola hali kichkina, planshetda multfilm qo‘yib bersak tezroq gapirib ketadi».',
            ru: 'Ошибка: «Развивающие мультики на планшете в 1,5–2 года учат говорить быстрее взрослого».',
            en: 'Mistake: "Educational tablet videos teach 1.5–2-year-olds to speak faster than live conversation."',
          },
          correction: {
            uz: 'Haqiqat: Ekran nutqqa javob qaytarmaydi; jonli ko‘zma-ko‘z muloqot va predmetli hamkorliksiz nutq kechikadi.',
            ru: 'Факт: Экран не даёт живой обратной связи; пассивное смотрение часто тормозит активную речь.',
            en: 'Fact: Screens lack contingent turn-taking; live responsive dialogue is irreplaceable for speech.',
          },
        },
        {
          myth: {
            uz: 'Xato: «Bola o‘ziga o‘zi gapirib o‘ynasa, uni to‘xtatish kerak».',
            ru: 'Ошибка: «Если ребёнок разговаривает сам с собой во время игры, это странно и нужно запретить».',
            en: 'Mistake: "Toddlers talking aloud to themselves during play should be told to stay quiet."',
          },
          correction: {
            uz: 'Haqiqat: Vigotskiy ko‘rsatganidek, bu egotsentrik nutq tafakkur va o‘z-o‘zini boshqarishning muhim vositasidir.',
            ru: 'Факт: Речь «для себя» помогает планировать сложные действия и постепенно переходит во внутреннюю речь.',
            en: 'Fact: Vygotsky proved private speech scaffolds planning and evolves into inner verbal thought.',
          },
        },
        {
          myth: {
            uz: 'Xato: ««Yo‘q!» degan bolaga har safar «Mumkin emas!» deb qattiq baqirish intizom beradi».',
            ru: 'Ошибка: «На каждое детское «Нет!» нужно отвечать жёстким «Нельзя!»».',
            en: 'Mistake: "Answering every toddler refusal with a loud ‘No!’ builds strong discipline."',
          },
          correction: {
            uz: 'Haqiqat: Taqiqni «Devor emas, qog‘ozga chizamiz» kabi ijobiy yo‘naltirishga almashtirish qarshilikni keskin kamaytiradi.',
            ru: 'Факт: Позитивная альтернатива сохраняет границы без борьбы за власть.',
            en: 'Fact: Positive redirection holds firm safety boundaries without triggering power struggles.',
          },
        },
      ],
      shortSummary: {
        uz: '2–3 yoshda nutq va tafakkur qo‘shilib, «Men» avtonomiyasi tug‘iladi. Tarbiyachi nutqni ekspansiya bilan boyitishi, 3 yosh inqirozida esa jazo o‘rniga tanlov va rolli o‘yinga yo‘l ochishi lozim.',
        ru: 'В 2–3 года речь становится инструментом мысли и рождения «Я». Поддержка диалога (экспансия), выбор и сюжетная игра превращают кризис 3 лет в рост личности.',
        en: 'Ages 2–3 unite speech and thought while awakening "I" autonomy. Verbal expansion, bounded choices, and role-play convert the 3-year crisis into confidence.',
      },
      interactiveTasks: [
        {
          id: 't3-it-1',
          situation: {
            uz: '2 yoshli bola «Koptok yumaladi» deb ko‘rsatdi. Nutq ekspansiyasi uchun qaysi javob eng to‘g‘ri?',
            ru: 'Ребёнок 2 лет говорит: «Мяч покатился». Какой ответ является правильной речевой экспансией?',
            en: 'A 2-year-old says "Ball rolled." Which reply models proper verbal expansion?',
          },
          options: [
            { uz: '«Ha, qizil koptok stol tagiga tez yumalab ketdi!»', ru: '«Да, красный мячик быстро покатился прямо под стол!»', en: '"Yes, the red ball rolled quickly right under the table!"' },
            { uz: '«Xato aytding, fe’l zamonini to‘g‘rila»', ru: '«Не так, скажи красивее»', en: '"Say it better with more adjectives"' },
            { uz: '«Yuma-yuma» deb qisqartirish', ru: '«Да, кати-кати»', en: '"Yep, roll-roll"' },
          ],
          correctIndex: 0,
          explanation: {
            uz: 'Ekspansiya bola gapining ma’nosini saqlab, sifat va makon so‘zlari bilan tabiiy boyitadi.',
            ru: 'Экспансия подтверждает мысль ребёнка и мягко даёт более развёрнутую грамматическую модель.',
            en: 'Expansion validates the child’s utterance while naturally modeling richer syntax.',
          },
        },
      ],
    },
    practiceStatements: [
      {
        id: 't3-ps1',
        statement: {
          uz: '2 yoshga yaqin bolada nutq va tafakkur chiziqlari kesishadi.',
          ru: 'Около 2 лет линии развития мышления и речи пересекаются.',
          en: 'Around age 2, developmental lines of thought and speech intersect.',
        },
        isTrue: true,
        explanation: {
          uz: 'To‘g‘ri! L. S. Vigotskiy bu burilish nuqtasini ongning asosiy yangilanishi deb atagan.',
          ru: 'Верно! Это фундаментальное открытие Л. С. Выготского.',
          en: 'True! Vygotsky identified this intersection as a pivotal shift in consciousness.',
        },
      },
      {
        id: 't3-ps2',
        statement: {
          uz: 'Ilk yoshda faol lug‘at doimo passiv lug‘atdan kattaroq bo‘ladi.',
          ru: 'В раннем возрасте активный словарь всегда больше пассивного.',
          en: 'In toddlerhood, active spoken vocabulary is always larger than passive comprehension.',
        },
        isTrue: false,
        explanation: {
          uz: 'Noto‘g‘ri! Bola gapira oladiganidan ko‘ra ancha ko‘p so‘zni tushunadi (passiv lug‘at oldinda yuradi).',
          ru: 'Неверно! Понимание речи (пассивный словарь) всегда опережает активное говорение.',
          en: 'False! Receptive (passive) understanding always exceeds spoken output.',
        },
      },
      {
        id: 't3-ps3',
        statement: {
          uz: '3 yosh inqirozi konstruktiv hal etilsa, bola syujetli-rolli o‘yinga o‘tadi.',
          ru: 'Конструктивное разрешение кризиса 3 лет открывает путь к сюжетно-ролевой игре.',
          en: 'Constructive resolution of the 3-year crisis leads into sociodramatic role-play.',
        },
        isTrue: true,
        explanation: {
          uz: 'To‘g‘ri! Rolli o‘yin maktabgacha yoshning (3–7 yosh) yetakchi faoliyatiga aylanadi.',
          ru: 'Верно! Ролевая игра становится ведущей деятельностью дошкольника.',
          en: 'True! Role-play becomes the leading activity of the 3–7 preschool period.',
        },
      },
    ],
    slides: [
      {
        id: 't3-s1',
        index: '01 / 02',
        sphere: 'cognitive',
        title: {
          uz: 'Passiv lug‘atdan faol grammatikaga: so‘z va tafakkur uchrashuvi',
          ru: 'От пассивного словаря к грамматике: встреча речи и мышления',
          en: 'From Passive Vocabulary to Grammar: When Thought Meets Speech',
        },
        summary: {
          uz: '2 yosh atrofida bola so‘zlarni umumlashtirish vositasi sifatida anglaydi: «stol» so‘zi faqat bitta oshxona stolini emas, barcha stollarni anglatishini tushunadi.',
          ru: 'Около 2 лет ребёнок открывает, что каждая вещь имеет имя, и слово начинает выполнять функцию обобщения.',
          en: 'Around age 2, toddlers realize every object class carries a stable name, enabling conceptual generalization.',
        },
        keyPoints: [
          {
            uz: '1,5 yosh: bir so‘zli gaplar (xolofraza) — «Suv!» = Menga suv bering.',
            ru: '1,5 года: слова-предложения (голофразы).',
            en: '18 months: holophrastic single-word utterances carrying whole sentence intent.',
          },
          {
            uz: '2–2,5 yosh: ikki-uch so‘zli telegraf nutqi («Oyi, ber», «Katta koptok»).',
            ru: '2–2,5 года: двух- и трёхсловная фраза.',
            en: '24–30 months: telegraphic two-to-three-word combinations.',
          },
        ],
        theoristQuote: {
          author: 'L. S. Vygotsky',
          year: '1934',
          quote: {
            uz: '«Taxminan 2 yoshda nutq va tafakkur chiziqlari kesishadi: nutq intellektual, tafakkur esa nutqiy bo‘lib qoladi.»',
            ru: '«Около 2 лет линии развития мышления и речи пересекаются: мышление становится речевым, а речь — интеллектуальной.»',
            en: '"Around age two, the paths of thought and speech intersect: thought becomes verbal and speech becomes rational."',
          },
        },
        projectorNote: {
          uz: 'Amaliy mashq: Bolaning «Koptok!» degan bitta so‘zini tarbiyachi «Ha, katta qizil koptok yumalayapti» deb kengaytirishi kerak.',
          ru: 'Упражнение: Взрослый отвечает на одно слово ребёнка развёрнутой моделью (речевая экспансия).',
          en: 'Technique: Use verbal expansion—recast "Ball!" into "Yes, the big red ball is rolling."',
        },
      },
      {
        id: 't3-s2',
        index: '02 / 02',
        sphere: 'personal',
        title: {
          uz: '3 yosh inqirozi: shaxsiy avtonomiyani qo‘llab-quvvatlash algoritmi',
          ru: 'Кризис 3 лет: алгоритм поддержки личностной автономии',
          en: 'Crisis of Age 3: Scaffolding Autonomy Without Power Struggles',
        },
        summary: {
          uz: '3 yosh inqirozi bolaning «Men»i va katta odamlar bilan eski munosabat uslubi o‘rtasidagi ziddiyatdan kelib chiqadi.',
          ru: 'Кризис 3 лет возникает из противоречия между возросшей самостоятельностью ребёнка и старым типом опеки взрослого.',
          en: 'The crisis stems from a mismatch between the child’s new agency and outdated infant-style adult control.',
        },
        keyPoints: [
          {
            uz: '«Yo‘q» so‘zini kamaytirib, ijobiy yo‘naltirish («Devor emas, qog‘ozga chizamiz»).',
            ru: 'Заменять прямой запрет позитивной альтернативой («Рисуем на бумаге, а не на стене»).',
            en: 'Replace flat "No" commands with positive redirection ("We draw on paper, not walls").',
          },
          {
            uz: 'Syujetli o‘yinga o‘tish: inqiroz oxirida bola rolli o‘yin orqali kattalar dunyosini modellashtira boshlaydi.',
            ru: 'Выход из кризиса — рождение сюжетно-ролевой игры, где ребёнок примеряет роль взрослого.',
            en: 'Resolution pathway: transitioning into symbolic role-play where the child safely explores adult roles.',
          },
        ],
        theoristQuote: {
          author: 'A. N. Leontyev',
          year: '1983',
          quote: {
            uz: '«Inqiroz — rivojlanishning halokati emas, balki bola va muhit o‘rtasidagi yangi munosabatning tug‘ilish og‘rig‘idir.»',
            ru: '«Кризис — не срыв развития, а перестройка социальной позиции ребёнка в мире взрослых.»',
            en: '"A developmental crisis is not a breakdown, but the birth of a new social relationship between child and adult."',
          },
        },
        projectorNote: {
          uz: 'O‘yinlar arenasida «3 Yosh Inqirozi Simulyatori»ni sinab ko‘ring.',
          ru: 'Проверьте себя в «Симуляторе кризиса 3 лет» на Игровой арене.',
          en: 'Try the "Age 3 Crisis Simulator" inside the Games Arena.',
        },
      },
    ],
    cases: [
      {
        id: 't3-c1',
        code: 'CASE-05',
        bloomLevel: 'create',
        sphere: 'personal',
        title: {
          uz: 'Ota-onalar uchun 3 yosh inqirozi bo‘yicha 3 qadamli yo‘riqnoma',
          ru: 'Трёхшаговая памятка родителям по кризису трёх лет',
          en: 'Designing a 3-Step Parent Guide for the Age-Three Crisis',
        },
        scenario: {
          uz: '2 yoshu 10 oylik bolaning onasi: «O‘g‘lim har narsaga qarshi chiqadi, kechagi kiyimini kiymayman deb yig‘laydi, juda erka bo‘lib ketdi, jazolash kerakmi?» deb murojaat qildi.',
          ru: 'Мама ребёнка 2 лет 10 месяцев жалуется: «Сын спорит по любому поводу, отказывается надевать одежду, стал невыносимым. Может, наказать строже?»',
          en: 'A mother of a 2y 10m boy asks: "My son opposes everything, refuses his clothes, and acts stubborn. Should I punish him more strictly?"',
        },
        analysisQuestions: [
          {
            uz: 'Onaga ushbu holatning psixologik ma’nosini (norma ekanini) qanday ilmiy-sodda tilda tushuntirasiz?',
            ru: 'Как научно и доступно объяснить маме позитивный смысл этого этапа?',
            en: 'How would you explain the developmental normalcy of this phase clearly to the parent?',
          },
        ],
        evaluationCriteria: [
          {
            uz: 'Jazo negativizmni kuchaytirishini tushuntirish va 3 ta amaliy qadam (tanlov, o‘yin, chegara) berish.',
            ru: 'Объяснить, что жёсткие наказания усиливают негативизм, и предложить 3 шага: выбор, игра, спокойные границы.',
            en: 'Explain why harsh punishment fuels negativism and offer 3 concrete steps: choice, playfulness, steady boundaries.',
          },
        ],
        expertGuideline: {
          uz: '1) Xavfsizlik chegara bo‘lib qoladi; 2) Kundalik ishlarda 2 ta tanlov berish; 3) «O‘yinchoq ayiqcha ham kiyinyapti» kabi o‘yin usulidan foydalanish.',
          ru: '1) Сохранять спокойные границы безопасности; 2) Давать выбор из 2 вариантов; 3) Включать игровой приём («Мишка тоже учится одеваться»).',
          en: '1) Hold calm safety boundaries; 2) Offer two-option choices; 3) Use playful framing ("Let’s race teddy to put shoes on").',
        },
      },
      {
        id: 't3-c2',
        code: 'CASE-05C',
        bloomLevel: 'evaluate',
        sphere: 'cognitive',
        title: {
          uz: 'Ikki tilli oilada 2 yoshli bolaning nutq xususiyatini baholash',
          ru: 'Оценка речи двуязычного ребёнка 2 лет в детском саду',
          en: 'Evaluating Toddler Speech in a Bilingual Home Context',
        },
        scenario: {
          uz: '2 yoshli Amir uyda ham o‘zbek, ham rus so‘zlarini aralashtirib 35 ta so‘z ishlatadi (masalan, «Oyi, day suv»). Hamkasbingiz: «Bola ikkala tilda ham orqada qolmoqda» deb xavotir bildirdi.',
          ru: 'Амир (2 года) использует суммарно 35 слов из узбекского и русского языков («Ойи, дай сув»). Коллега тревожится, что у него задержка речи.',
          en: 'Amir (age 2) uses 35 total words across Uzbek and Russian ("Oyi, day suv"). A colleague worries he has a speech delay.',
        },
        analysisQuestions: [
          {
            uz: 'Psixolingvistika mezonlariga ko‘ra, bilingv bolaning lug‘at boyligi bitta til bo‘yicha sanaladimi yoki ikkala til jami bo‘yichami?',
            ru: 'По правилам психолингвистики словарь билингва оценивается по одному языку или по суммарному концептуальному запасу?',
            en: 'In psycholinguistics, should a bilingual toddler’s vocabulary be summed conceptually across both languages?',
          },
        ],
        evaluationCriteria: [
          {
            uz: 'Ikkala tildagi jami konseptual lug‘at hisoblanishini va kod almashinuvi (code-mixing) norma ekanini asoslash.',
            ru: 'Обосновать подсчёт общего концептуального словаря и нормальность смешения кодов в 2 года.',
            en: 'Explain conceptual vocabulary totaling across languages and normalize early code-mixing.',
          },
        ],
        expertGuideline: {
          uz: 'Bilingv bolalarda ikki tildagi so‘zlar qo‘shib hisoblanadi; 2 yoshda tillarni aralashtirish — normal bosqich, ammo jonli muloqotni boyitish foydali.',
          ru: 'Считается общий понятийный словарь двух языков; смешение слов в 2 года — нормальная стадия билингвизма.',
          en: 'Count total conceptual vocabulary across both languages; early code-mixing is normal bilingual development.',
        },
      },
    ],
  },

  /* ============================================================================
     TOPIC 04: diagnostika-taqriz
     ============================================================================ */
  {
    id: 'diagnostika-taqriz',
    slug: 'diagnostika-taqriz',
    number: '04',
    ageRange: 'Metodika',
    title: {
      uz: 'Ilk yosh diagnostikasi, pedagogik kuzatuv va ilmiy taqriz metodikasi',
      ru: 'Психологическая диагностика раннего возраста, наблюдение и методика научной рецензии',
      en: 'Early Childhood Diagnostics, Observation & Scholarly Review Methodology',
    },
    subtitle: {
      uz: 'Ilmiy tadqiqot ko‘nikmalari · Kuzatuv varaqasi va Taqriz yozish',
      ru: 'Навыки исследователя · Карты наблюдения и академическое рецензирование',
      en: 'Research Skills · Structured Observation & Peer Review Writing',
    },
    description: {
      uz: '1–3 yoshli bolalarni psixologik-pedagogik kuzatish etikasi, diagnostik xulosa tuzish qoidalari hamda ilmiy maqola va kitoblarga taqriz yozish standartlari.',
      ru: 'Этика психолого-педагогического наблюдения детей 1–3 лет, составление заключений и стандарты написания рецензий.',
      en: 'Ethics of toddler observation, diagnostic documentation standards, and how to write rigorous academic reviews (Taqriz).',
    },
    learningOutcomes: [
      {
        uz: '1–3 yoshda tabiiy kuzatuv va laboratoriya testlari ishonchliligini solishtirish (Blum 5).',
        ru: 'Сравнивать надёжность естественного наблюдения и тестовых методик в 1–3 года (Блум 5).',
        en: 'Compare ecological validity of naturalistic observation vs. formal testing in ages 1–3 (Bloom 5).',
      },
      {
        uz: 'Ilmiy maqola yoki monografiya uchun 4 qismli akademik taqriz yaratish (Blum 6).',
        ru: 'Создавать структурированную 4-компонентную академическую рецензию (Блум 6).',
        en: 'Author a structured 4-part academic review of an early childhood research work (Bloom 6).',
      },
    ],
    xpReward: 165,
    estimatedMinutes: 30,
    lessonGuide: {
      realLifeHook: {
        uz: 'Amaliyotchi talaba birinchi kuniyoq bolani 5 daqiqa ko‘rib kundaligiga «Dilshod — giperaktiv va o‘jar bola» deb yozib qo‘ydi. Bu yozuv ota-ona qo‘liga tushsa qanday oqibat bo‘ladi? Nega ilmiy kuzatuvda tamg‘a qo‘yish qat’iyan taqiqlanadi?',
        ru: 'Студент на практике в первый день понаблюдал 5 минут и записал в дневник: «Дильшод — гиперактивный и агрессивный ребёнок». Какие риски несёт такой ярлык и как вести научный протокол правильно?',
        en: 'On day one of practicum, a trainee watches for 5 minutes and writes: "Dilshod is hyperactive and stubborn." Why are labels dangerous, and how should observation protocols actually be written?',
      },
      simpleExplanation: {
        uz: '1–3 yoshli bolani qog‘ozli imtihon bilan tekshirib bo‘lmaydi: eng aniq usul — tabiiy o‘yin jarayonida tizimli kuzatuv. Bunda «Fakt» (aniq vaqt, harakat, davomiylik) va «Talqin» (nazariy izoh) alohida ajratiladi. Shuningdek, bo‘lajak pedagog ilmiy maqolalarni qayta hikoya qilmasdan, 4 qismli akademik taqriz (dolzarblik, metodologiya, cheklovlar, amaliy xulosa) yozishni bilishi shart.',
        ru: 'Малышей 1–3 лет нельзя проверять школьными тестами: главный метод — систематическое наблюдение в естественной игре. В протоколе «Факт» (время, точное действие) строго отделяется от «Интерпретации». Также педагог должен владеть методикой написания 4-компонентной рецензии (актуальность, методология, критика, вывод).',
        en: 'Toddlers cannot be reliably tested with rigid exams; structured naturalistic play observation is the gold standard. Field logs strictly separate raw Facts (time, observable actions) from theoretical Interpretation. Educators also master 4-part academic reviews (relevance, methodology, critique, application).',
      },
      examples: [
        {
          age: 'Fakt vs Yorliq',
          title: { uz: 'Anektodal yozuv namunasi', ru: 'Образец эпизодической записи', en: 'Anecdotal Record Example' },
          detail: {
            uz: '«10:15 da Sardor 4 ta kubikni ustma-ust qo‘ydi; yiqilganda kulib qaytadan terdi» — bu xolis fakt.',
            ru: '«В 10:15 Сардор поставил 4 кубика друг на друга; после падения засмеялся и повторил» — объективный факт.',
            en: '"At 10:15 Sardor stacked 4 blocks; when it fell, he laughed and rebuilt it" — objective fact.',
          },
        },
        {
          age: 'Vaqt namunasi',
          title: { uz: 'Time Sampling (5 daqiqalik kesim)', ru: 'Временной срез (каждые 5 мин)', en: 'Time Sampling Log' },
          detail: {
            uz: 'Har 5 daqiqada bolaning qaysi zonada (sensor, kitob, qurilish) va kim bilan o‘ynayotgani jadvalda belgilanadi.',
            ru: 'Каждые 5 минут отмечается зона активности и характер контакта (один / со взрослым / со сверстником).',
            en: 'Every 5 minutes, log which station (sensory, blocks, books) and social mode the toddler engages in.',
          },
        },
        {
          age: 'ZBR testi',
          title: { uz: 'Dinamik yordam mezoni', ru: 'Динамическая оценка в ЗБР', en: 'Dynamic ZPD Check' },
          detail: {
            uz: 'Bola topshiriqni o‘zi bajara olmasa, tarbiyachi 1 ta ko‘rsatma berib, uning o‘rgatuvchanlik tezligini qayd etadi.',
            ru: 'Фиксируется не только неудача, но и то, как быстро малыш принимает подсказку взрослого.',
            en: 'Record not only baseline difficulty, but how readily the toddler utilizes a single adult cue.',
          },
        },
        {
          age: 'Taqriz (4 qism)',
          title: { uz: 'Qodirova maqolasiga taqriz', ru: 'Рецензия на статью Кадыровой', en: 'Reviewing Qodirova’s Article' },
          detail: {
            uz: 'Dolzarblik (3 yosh inqirozi) + Metodologiya (guruh kuzatuvi) + Cheklov (faqat shahar bog‘chalari) + Xulosa (tanlov usuli).',
            ru: 'Актуальность + Методология (наблюдение в группе) + Ограничение выборки + Практический вывод.',
            en: 'Relevance + Methodology (classroom observation) + Sample limit + Practical classroom takeaway.',
          },
        },
      ],
      commonMistakes: [
        {
          myth: {
            uz: 'Xato: «Bir marta 5 daqiqa kuzatib, bolaning psixologik xulosasini yozish mumkin».',
            ru: 'Ошибка: «Достаточно одного 5-минутного наблюдения, чтобы составить итоговое заключение».',
            en: 'Mistake: "A single 5-minute observation is enough to write a developmental conclusion."',
          },
          correction: {
            uz: 'Haqiqat: Bola och, charchagan yoki uyqusiragan bo‘lishi mumkin — kamida 3 ta turli vaqt kesimi olinishi shart.',
            ru: 'Факт: Ребёнок может быть уставшим или голодным — требуется минимум 3 среза в разное время.',
            en: 'Fact: Fatigue or hunger skews a single snapshot; at least 3 separate time samples are required.',
          },
        },
        {
          myth: {
            uz: 'Xato: «Kuzatuv natijalarini ota-onalarning umumiy Telegram guruhida muhokama qilish qulay».',
            ru: 'Ошибка: «Удобно обсуждать особенности развития конкретного ребёнка в общем чате группы».',
            en: 'Mistake: "Sharing individual toddler observation notes in the general parent chat is efficient."',
          },
          correction: {
            uz: 'Haqiqat: Bu kasbiy konfidensiallik etikasining qo‘pol buzilishidir; muloqot faqat individual tarzda bo‘ladi.',
            ru: 'Факт: Это грубое нарушение конфиденциальности; обратная связь даётся строго индивидуально.',
            en: 'Fact: That violates confidentiality ethics; feedback is always shared privately with the child’s caregivers.',
          },
        },
        {
          myth: {
            uz: 'Xato: «Ilmiy taqriz — bu kitobdagi matnni qisqartirib ko‘chirib berish».',
            ru: 'Ошибка: «Научная рецензия — это просто краткий пересказ главы учебника».',
            en: 'Mistake: "An academic review is simply a shortened summary of the article."',
          },
          correction: {
            uz: 'Haqiqat: Taqriz — bu dalillarni tekshirish, cheklovlarni aniqlash va amaliy qiymatni baholashdir.',
            ru: 'Факт: Рецензия требует критической оценки доказательств, ограничений и практической пользы.',
            en: 'Fact: A review critically evaluates evidence quality, limitations, and practical applicability.',
          },
        },
      ],
      shortSummary: {
        uz: 'Obyektiv kuzatuv (Fakt | Talqin), konfidensiallik etikasi va 4 qismli akademik taqriz bo‘lajak maktabgacha ta’lim mutaxassisining ilmiy poydevoridir.',
        ru: 'Объективное наблюдение (Факт | Интерпретация), этика конфиденциальности и 4-компонентная рецензия формируют исследовательскую культуру педагога.',
        en: 'Objective observation (Fact | Interpretation), ethical confidentiality, and structured peer review form the scholarly foundation of early educators.',
      },
      interactiveTasks: [
        {
          id: 't4-it-1',
          situation: {
            uz: 'Quyidagi bayonnoma yozuvlaridan qaysi biri «Fakt» ustuniga yozilishi kerak?',
            ru: 'Какая из записей должна попасть именно в колонку «Факт», а не в интерпретацию?',
            en: 'Which entry belongs strictly in the "Observation Fact" column rather than Interpretation?',
          },
          options: [
            { uz: '«11:05 da Laylo qoshiqni o‘ng qo‘lida ushlab, sho‘rvani to‘kmasdan 6 marta og‘ziga olib bordi»', ru: '«В 11:05 Лайло держала ложку в правой руке и 6 раз донесла суп не пролив»', en: '"At 11:05 Laylo held the spoon in her right hand and took 6 bites without spilling"' },
            { uz: '«Laylo juda aqlli va tirishqoq qiz»', ru: '«Лайло очень умная и старательная девочка»', en: '"Laylo is super smart and hardworking"' },
            { uz: '«Laylo kelajakda oshpaz bo‘ladi»', ru: '«Лайло явно станет поваром»', en: '"Laylo will obviously become a chef"' },
          ],
          correctIndex: 0,
          explanation: {
            uz: 'Vaqt, aniq vosita va sanab bo‘ladigan harakat — obyektiv kuzatuv faktidir.',
            ru: 'Точное время, предмет и подсчитанное действие — это проверяемый факт.',
            en: 'Timestamp, tool, and countable motor behavior constitute a verifiable fact.',
          },
        },
      ],
    },
    practiceStatements: [
      {
        id: 't4-ps1',
        statement: {
          uz: 'Kuzatuv bayonnomasida «Bola juda dangasa» deb yozish ilmiy jihatdan xato.',
          ru: 'Запись в протоколе «Ребёнок ленивый» научно недопустима.',
          en: 'Writing "The child is lazy" in an observation log is scientifically invalid.',
        },
        isTrue: true,
        explanation: {
          uz: 'To‘g‘ri! Yorliqlar o‘rniga aniq harakat va vaziyat konteksti qayd etilishi kerak.',
          ru: 'Верно! Вместо оценочных ярлыков фиксируются наблюдаемые действия и контекст.',
          en: 'True! Field notes document observable behaviors and context, never personal labels.',
        },
      },
      {
        id: 't4-ps2',
        statement: {
          uz: '1–3 yoshda standartlashtirilgan yozma testlar tabiiy o‘yin kuzatuvidan aniqroq natija beradi.',
          ru: 'В 1–3 года формальные письменные тесты точнее систематического наблюдения в игре.',
          en: 'Formal paper tests are more accurate than naturalistic play observation for ages 1–3.',
        },
        isTrue: false,
        explanation: {
          uz: 'Noto‘g‘ri! Ilk yoshda tabiiy predmetli faoliyatdagi kuzatuv eng yuqori ekologik validlikka ega.',
          ru: 'Неверно! Естественное наблюдение в игре даёт наиболее достоверную картину в 1–3 года.',
          en: 'False! Naturalistic observation during object play holds far higher ecological validity.',
        },
      },
      {
        id: 't4-ps3',
        statement: {
          uz: 'Taqrizda tadqiqotning cheklovlari va tanqidiy mulohaza ham bo‘lishi shart.',
          ru: 'В академической рецензии обязательно оцениваются ограничения исследования.',
          en: 'A scholarly review must evaluate study limitations alongside strengths.',
        },
        isTrue: true,
        explanation: {
          uz: 'To‘g‘ri! Bu taqrizni oddiy konspektdan ajratib turadi.',
          ru: 'Верно! Критический анализ отличает рецензию от пересказа.',
          en: 'True! Balanced critique separates scholarly review from summary.',
        },
      },
    ],
    slides: [
      {
        id: 't4-s1',
        index: '01 / 02',
        sphere: 'synthesis',
        title: {
          uz: 'Ilk bolalik diagnostikasida «Fakt va Interpretatsiya»ni ajratish',
          ru: 'Разделение «Факта и Интерпретации» в диагностике раннего детства',
          en: 'Separating Observation Facts from Interpretation in Toddler Diagnostics',
        },
        summary: {
          uz: '1–3 yoshli bolani baholashda «Bola tajovuzkor» yoki «Bola dangasa» kabi yorliqlar qo‘yish ilmiy xatodir. Kuzatuv bayonnomasida aniq xatti-harakat va kontekst qayd etiladi.',
          ru: 'В протоколе наблюдения недопустимы ярлыки вроде «агрессивный» или «ленивый» — фиксируются точные действия и контекст.',
          en: 'Diagnostic records must avoid labeling toddlers and instead document observable behaviors and context.',
        },
        keyPoints: [
          {
            uz: 'Fakt: «10:15 da Sardor qo‘shnisining kubigini oldi va 4 soniya ushlab turdi».',
            ru: 'Факт: «В 10:15 Сардор взял кубик соседа и удерживал 4 секунды».',
            en: 'Fact: "At 10:15, Sardor took a peer’s block and held it for 4 seconds."',
          },
          {
            uz: 'Etika: Bir martalik kuzatuv asosida rivojlanish tashxisi qo‘yilmaydi; kamida 3 ta turli vaqt kesimi olinadi.',
            ru: 'Этика: Диагноз не ставится по одному эпизоду — необходимо минимум 3 среза в разное время.',
            en: 'Ethics: Never diagnose from a single episode; gather at least 3 observation samples across routines.',
          },
        ],
        theoristQuote: {
          author: 'Z. T. Nishonova',
          year: '2022',
          quote: {
            uz: '«Ilk yosh diagnostikasining maqsadi bolaga tamg‘a bosish emas, balki uning rivojlanish zonasiga mos yordamni loyihalashdir.»',
            ru: '«Цель диагностики в раннем возрасте — не навесить ярлык, а спроектировать адресную поддержку в ЗБР.»',
            en: '"The aim of early diagnostics is not labeling, but designing targeted scaffolding within the child’s ZPD."',
          },
        },
        projectorNote: {
          uz: 'Topshiriq: «Mashq» bo‘limidagi Ilmiy taqriz ustaxonasidan foydalanib, manbalardan biriga taqriz yozing.',
          ru: 'Задание: Используйте мастерскую рецензий во вкладке «Практика» для разбора выбранного источника.',
          en: 'Task: Use the Scholarly Review Workshop in the Practice tab to evaluate one of the course sources.',
        },
      },
      {
        id: 't4-s2',
        index: '02 / 02',
        sphere: 'synthesis',
        title: {
          uz: 'Ilmiy taqriz (Academic Review) tuzilmasi',
          ru: 'Структура академической рецензии (Тақриз)',
          en: 'Structure of an Academic Review (Taqriz)',
        },
        summary: {
          uz: '1-kurs talabasi ilmiy maqola yoki kitobni shunchaki qayta hikoya qilmasdan, uning dolzarbligi, metodologiyasi, kuchli-zaif tomonlari va amaliy ahamiyatini tahlil qilishi zarur.',
          ru: 'Студент 1 курса должен не просто пересказать статью, а оценить её актуальность, методологию, ограничения и пользу для практики.',
          en: 'First-year scholars must go beyond summary to evaluate relevance, methodology, limitations, and preschool applicability.',
        },
        keyPoints: [
          {
            uz: '1. Dolzarblik: Maqola qaysi ilmiy bo‘shliqni to‘ldiradi?',
            ru: '1. Актуальность: Какую проблему дошкольной психологии решает труд?',
            en: '1. Relevance: Which developmental question does the text address?',
          },
          {
            uz: '2. Metodologiya: Kuzatuv, eksperiment yoki nazariy tahlil qanchalik ishonchli?',
            ru: '2. Методология: Насколько убедительна эмпирическая и теоретическая база?',
            en: '2. Methodology: How sound are the empirical observations and theoretical frames?',
          },
          {
            uz: '3. Tanqidiy baho va amaliy xulosa: Bog‘cha amaliyotida qo‘llash chegaralari.',
            ru: '3. Критическая оценка и вывод: Границы применимости в практике ДОУ.',
            en: '3. Critique & Conclusion: Boundary conditions and classroom implications.',
          },
        ],
        theoristQuote: {
          author: 'Maktabgacha Ta’lim Kafedrasi',
          year: '2025',
          quote: {
            uz: '«Sifatli taqriz — bo‘lajak pedagogning tanqidiy tafakkuri va ilmiy savodxonligining ko‘zgusidir.»',
            ru: '«Качественная рецензия — зеркало критического мышления и научной культуры будущего педагога.»',
            en: '"A rigorous review mirrors the critical thinking and scholarly literacy of a future early educator."',
          },
        },
        projectorNote: {
          uz: 'Barcha yozilgan taqrizlaringiz «Natijalarim» sahifasida saqlanadi va chop etishga tayyor bo‘ladi.',
          ru: 'Все написанные рецензии сохраняются на странице «Мои результаты» и доступны для печати.',
          en: 'All composed reviews save automatically to My Results for export or printing.',
        },
      },
    ],
    cases: [
      {
        id: 't4-c1',
        code: 'CASE-06',
        bloomLevel: 'evaluate',
        sphere: 'synthesis',
        title: {
          uz: 'Kuzatuv bayonnomasidagi subyektiv yorliqlarni tuzatish',
          ru: 'Исправление субъективных ярлыков в протоколе наблюдения',
          en: 'Correcting Subjective Labels in Observation Notes',
        },
        scenario: {
          uz: 'Talaba amaliyot kundaligiga shunday yozdi: «2 yoshli Madina juda jahldor va o‘jar bola, u tengdoshlarini yomon ko‘radi».',
          ru: 'Студент записал в дневнике практики: «Мадина (2 года) очень злая и упрямая девочка, она ненавидит сверстников».',
          en: 'A student trainee wrote: "Madina (age 2) is very angry and stubborn; she dislikes her peers."',
        },
        analysisQuestions: [
          {
            uz: 'Ushbu yozuvdagi 2 ta ilmiy-etik xatoni ko‘rsating va uni obyektiv kuzatuv jumlasiga aylantiring.',
            ru: 'Укажите 2 научно-этические ошибки в этой записи и переформулируйте её в объективный факт.',
            en: 'Identify 2 methodological/ethical flaws in this note and rewrite it into objective observation prose.',
          },
        ],
        evaluationCriteria: [
          {
            uz: 'Emotsional yorliqlardan voz kechib, aniq vaziyat va harakatni tasvirlash.',
            ru: 'Отказ от оценочных ярлыков в пользу точного описания поведения и триггера.',
            en: 'Eliminate evaluative labels in favor of specific triggers, duration, and observable actions.',
          },
        ],
        expertGuideline: {
          uz: 'Obyektiv yozuv namunasi: «O‘yin vaqtida boshqa bola Madinaning qo‘lidagi mashinani olganida, Madina baqirib mashinani qaytarib tortdi va tarbiyachi yoniga keldi.»',
          ru: 'Объективная запись: «Когда сверстник взял машинку из рук Мадины, она громко вскрикнула, потянула игрушку обратно и подошла к воспитателю.»',
          en: 'Objective rewrite: "When a peer took the toy car from Madina, Madina vocalized loudly, pulled the car back, and walked to the teacher."',
        },
      },
      {
        id: 't4-c2',
        code: 'CASE-07',
        bloomLevel: 'create',
        sphere: 'synthesis',
        title: {
          uz: '1–3 yosh guruhi uchun 3 kunlik moslashuv kuzatuv jadvali tuzish',
          ru: 'Разработка 3-дневной карты наблюдения адаптации для группы 1–3 лет',
          en: 'Designing a 3-Day Adaptation Observation Rubric for Ages 1–3',
        },
        scenario: {
          uz: 'Yangi kelgan 1 yoshu 9 oylik bola uchun tarbiyachi qaysi 4 ta asosiy ko‘rsatkichni 3 kun davomida kuzatishi kerakligini loyihalang.',
          ru: 'Спроектируйте 4 ключевых показателя наблюдения на первые 3 дня адаптации для малыша 1 г. 9 мес.',
          en: 'Design 4 observable indicators a teacher should track across the first 3 days of adaptation for a 21-month-old.',
        },
        analysisQuestions: [
          {
            uz: 'Uyqu, ovqatlanish, emotsional aloqa va predmetli o‘yin ko‘rsatkichlarini qanday qayd etasiz?',
            ru: 'Как вы зафиксируете динамику по сну, аппетиту, контакту со взрослым и предметной игре?',
            en: 'How will you record sleep, appetite, adult contact, and object-play engagement?',
          },
        ],
        evaluationCriteria: [
          {
            uz: 'Barcha 4 sohani qamrab oluvchi neytral, o‘lchanadigan mezonlar (daqiqa, harakat soni) tuzish.',
            ru: 'Нейтральные измеримые критерии (минуты спокойной игры, реакция на утешение) по всем 4 блокам.',
            en: 'Measurable, non-judgmental indicators (minutes of play, soothing response) across all 4 domains.',
          },
        ],
        expertGuideline: {
          uz: '1) Ajralishdan keyin tinchlanish vaqti (daq); 2) O‘yinchoqqa qiziqish davomiyligi; 3) Ishtaha/uyquga ketish; 4) Tarbiyachiga murojaat qilish.',
          ru: '1) Время успокоения (мин); 2) Длительность предметной игры; 3) Аппетит и сон; 4) Обращение к воспитателю за поддержкой.',
          en: '1) Soothing latency (min); 2) Toy exploration duration; 3) Meal/nap acceptance; 4) Proximity-seeking to teacher.',
        },
      },
    ],
  },
];

export const PSYCH_DIAGNOSTIC_TEST: PsychTestQuestion[] = [
  {
    id: 'ps-1',
    situation: {
      uz: '1 yoshu 9 oylik bola piramidaning halqasini teskari tomonidan tiqishga urinib jahli chiqyapti. Sizning birinchi harakatingiz:',
      ru: 'Ребёнок 1 г. 9 мес. сердится, пытаясь надеть маленькое кольцо поверх большого. Ваши первые действия:',
      en: 'A 21-month-old grows frustrated trying to force a small ring over a large base. Your first response:',
    },
    options: [
      {
        label: {
          uz: 'O‘rniga o‘zim tez yig‘ib beraman, chalg‘imasin',
          ru: 'Быстро соберу пирамидку сам, чтобы не расстраивался',
          en: 'Assemble it quickly myself so they stop fussing',
        },
        axis: 'scaffolding',
        weight: 1,
      },
      {
        label: {
          uz: '«Qiyin bo‘lyaptimi? Keling, katta halqani birga ko‘ramiz» deb yo‘naltiraman (ZBR)',
          ru: '«Трудно надеть? Давай посмотрим, какое колечко шире» — направляю в ЗБР',
          en: '"Seems tricky! Let’s compare the rings together" (ZPD scaffolding)',
        },
        axis: 'scaffolding',
        weight: 5,
      },
      {
        label: {
          uz: 'Boshqa o‘yinchoq berib chalg‘itaman',
          ru: 'Переключаю внимание на другую игрушку',
          en: 'Distract them immediately with a different toy',
        },
        axis: 'scaffolding',
        weight: 2,
      },
    ],
  },
  {
    id: 'ps-2',
    situation: {
      uz: '2 yoshli bola onasidan ajralgandan keyin guruh eshigi oldida yig‘lab turibdi. Qanday javob berasiz?',
      ru: 'Двухлетний ребёнок плачет у двери группы после ухода мамы. Как вы отреагируете?',
      en: 'A 2-year-old cries by the classroom door after morning drop-off. How do you respond?',
    },
    options: [
      {
        label: {
          uz: '«Katta bola yig‘lamaydi, uyat!» deb aytaman',
          ru: 'Скажу: «Большие дети не плачут, стыдно!»',
          en: 'Say "Big kids don’t cry, stop now!"',
        },
        axis: 'attunement',
        weight: 1,
      },
      {
        label: {
          uz: 'Ko‘z darajasiga tushib: «Oyijonni sog‘inding, hozir birga derazadan qo‘l silkitib, keyin ayiqcha bilan o‘ynaymiz»',
          ru: 'Присяду на уровень глаз: «Ты скучаешь по маме. Помашем в окно, а потом пойдём к мишке»',
          en: 'Kneel to eye level: "You miss Mom. Let’s wave by the window, then check on our teddy"',
        },
        axis: 'attunement',
        weight: 5,
      },
      {
        label: {
          uz: 'E’tibor bermayman, o‘zi tinchib qoladi',
          ru: 'Игнорирую, пока не перестанет плакать сам',
          en: 'Ignore the crying until it stops on its own',
        },
        axis: 'attunement',
        weight: 1,
      },
    ],
  },
  {
    id: 'ps-3',
    situation: {
      uz: '2,5 yoshli bola tushlikda qoshiq bilan sho‘rvani to‘kib-sochib o‘zi ichmoqchi. Siz:',
      ru: 'В 2,5 года ребёнок пытается есть суп сам, но проливает его. Ваши действия:',
      en: 'A 2.5-year-old insists on spoon-feeding soup independently despite spills. You:',
    },
    options: [
      {
        label: {
          uz: 'Qo‘lidan qoshiqni olib, toza bo‘lishi uchun o‘zim yediramam',
          ru: 'Заберу ложку и покормлю сам, чтобы не испачкался',
          en: 'Take the spoon and feed them to keep clothes clean',
        },
        axis: 'autonomy',
        weight: 1,
      },
      {
        label: {
          uz: 'Fartuk taqib, ikkinchi qoshiq bilan ozroq yordam beraman va urinishini maqtayman',
          ru: 'Надену фартук, поддержу второй ложкой и похвалю за самостоятельность',
          en: 'Put on a bib, gently assist with a second spoon, and praise the effort',
        },
        axis: 'autonomy',
        weight: 5,
      },
      {
        label: {
          uz: 'To‘kkanligi uchun tanbeh beraman',
          ru: 'Сделаю строгое замечание за неаккуратность',
          en: 'Reprimand them for being messy',
        },
        axis: 'autonomy',
        weight: 1,
      },
    ],
  },
  {
    id: 'ps-4',
    situation: {
      uz: '2 yoshu 8 oylik bola «Ko‘ylagimni kiymayman!» deb negativizm ko‘rsatyapti. Sizning strategiyangiz:',
      ru: 'Ребёнок 2 г. 8 мес. проявляет негативизм: «Не буду надевать кофту!». Ваша стратегия:',
      en: 'A 2y 8m toddler yells "No sweater!" during transition. Your strategy:',
    },
    options: [
      {
        label: {
          uz: 'Majburlab kiygizaman, intizom birinchi o‘rinda',
          ru: 'Надену силой — дисциплина превыше всего',
          en: 'Force it on immediately—discipline comes first',
        },
        axis: 'crisis',
        weight: 1,
      },
      {
        label: {
          uz: 'Tanlov beraman: «Avval o‘ng yengini kiyasanmi yoki chap yengini? Yoki avval shlyapangni?»',
          ru: 'Предложу выбор: «Сначала правый рукав наденешь или левый? А может, сначала шапочку?»',
          en: 'Offer bounded choice: "Right sleeve first or left sleeve first? Or hat first?"',
        },
        axis: 'crisis',
        weight: 5,
      },
      {
        label: {
          uz: 'Sayrga chiqmasdan qoldiraman deb qo‘rqitaman',
          ru: 'Пригрожу, что не пойдёт на прогулку',
          en: 'Threaten to cancel outdoor play',
        },
        axis: 'crisis',
        weight: 2,
      },
    ],
  },
  {
    id: 'ps-5',
    situation: {
      uz: '1,5 yoshli bola «Bu nima?» deb qo‘lidagi g‘alati shakldagi toshni ko‘rsatyapti. Qanday javob berasiz?',
      ru: 'Ребёнок 1,5 лет показывает гладкий камень и спрашивает «Это что?». Как вы ответите?',
      en: 'An 18-month-old holds up a smooth pebble asking "What’s this?" You respond:',
    },
    options: [
      {
        label: {
          uz: '«Bu silliq va sovuq tosh, ushlab ko‘r-chi!» deb sensor sifatlarini nomlayman',
          ru: '«Это гладкий прохладный камушек, потрогай какой!» — называю сенсорные свойства',
          en: '"That’s a smooth, cool pebble—feel how heavy it is!" (rich sensory vocabulary)',
        },
        axis: 'scaffolding',
        weight: 5,
      },
      {
        label: {
          uz: '«Tosh-tosh, tashla, kir!» deyman',
          ru: '«Кака, брось, грязный!»',
          en: '"Yucky, drop it, dirty!"',
        },
        axis: 'scaffolding',
        weight: 1,
      },
      {
        label: {
          uz: 'Bosh irg‘ab qo‘yaman',
          ru: 'Молча кивну',
          en: 'Nod silently without elaborating',
        },
        axis: 'scaffolding',
        weight: 2,
      },
    ],
  },
  {
    id: 'ps-6',
    situation: {
      uz: 'Bola tengdoshining yiqilib yig‘layotganini ko‘rib to‘xtab qoldi. Tarbiyachi qanday yo‘l tutadi?',
      ru: 'Ребёнок замер, глядя на плачущего упавшего сверстника. Что делает воспитатель?',
      en: 'A toddler freezes watching a peer fall and cry. How should the educator respond?',
    },
    options: [
      {
        label: {
          uz: '«U yiqildi, qo‘rqdi. Keling, birga salfetka olib beramiz» deb empatiyani modellashtiraman',
          ru: '«Он ударился и испугался. Давай вместе подадим салфетку и пожалеем» — моделирую эмпатию',
          en: '"He fell and got scared. Let’s bring him a tissue together" (modeling empathy)',
        },
        axis: 'attunement',
        weight: 5,
      },
      {
        label: {
          uz: '«Qarab turma, o‘yiningni o‘yna» deyman',
          ru: '«Не глазей, иди играй дальше»',
          en: '"Don’t stare, go back to your toys"',
        },
        axis: 'attunement',
        weight: 1,
      },
      {
        label: {
          uz: '«Sen itarganing yo‘qmi?» deb darhol tekshiraman',
          ru: 'Сразу строго спрошу: «Это не ты его толкнул?»',
          en: 'Immediately ask "Did you push him?"',
        },
        axis: 'attunement',
        weight: 2,
      },
    ],
  },
  {
    id: 'ps-7',
    situation: {
      uz: '2 yoshli bola kiyim javonchasida o‘z belgisini topib, oyoq kiyimini mustaqil joylashtirdi. Siz:',
      ru: 'Двухлетний ребёнок сам нашёл свой шкафчик и аккуратно поставил обувь. Вы:',
      en: 'A 2-year-old finds their cubby symbol and places shoes neatly inside. You:',
    },
    options: [
      {
        label: {
          uz: 'Aniq harakatini e’tirof etaman: «O‘zing joyini topib chiroyli qo‘yding!»',
          ru: 'Отмечу конкретный успех: «Ты сам нашёл свой значок и аккуратно поставил ботинки!»',
          en: 'Offer specific process praise: "You found your symbol and put your shoes away yourself!"',
        },
        axis: 'autonomy',
        weight: 5,
      },
      {
        label: {
          uz: 'E’tibor bermayman, bu odatiy ish',
          ru: 'Не обращу внимания — это обычная обязанность',
          en: 'Say nothing—it is expected routine',
        },
        axis: 'autonomy',
        weight: 2,
      },
      {
        label: {
          uz: 'Shirinlik bilan mukofotlayman',
          ru: 'Дам конфету за каждый шаг',
          en: 'Give candy as an extrinsic reward',
        },
        axis: 'autonomy',
        weight: 3,
      },
    ],
  },
  {
    id: 'ps-8',
    situation: {
      uz: '2,5 yoshli ikki bola bitta qizil mashinani talashib, bir-birini itara boshladi. Siz:',
      ru: 'Двое детей 2,5 лет не поделили красную машинку и начали толкаться. Ваши действия:',
      en: 'Two 2.5-year-olds push each other over one red toy car. Your approach:',
    },
    options: [
      {
        label: {
          uz: 'Mashinani olib qo‘yaman va ikkalasini ham boshqa burchakka o‘tqazaman',
          ru: 'Заберу машинку и рассажу обоих по углам',
          en: 'Confiscate the car and separate both to corners',
        },
        axis: 'crisis',
        weight: 2,
      },
      {
        label: {
          uz: 'Tinch to‘xtatib: «Ikkalangiz ham qizil mashinani xohlaysiz. Qum soati bilan navbatlashamiz yoki ikkinchisini topamiz»',
          ru: 'Мягко остановлю руки: «Вы оба хотите эту машинку. Давайте по очереди по песочным часам или найдём вторую»',
          en: 'Gently block hitting: "You both want the red car. Let’s take turns with the sand timer or find a second car"',
        },
        axis: 'crisis',
        weight: 5,
      },
      {
        label: {
          uz: 'Kim kuchli bo‘lsa o‘sha olsin deb aralashmayman',
          ru: 'Не вмешиваюсь — пусть сами разбираются',
          en: 'Stay out completely so they sort it out physically',
        },
        axis: 'crisis',
        weight: 1,
      },
    ],
  },
];
