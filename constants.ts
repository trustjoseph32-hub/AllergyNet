
import { Lesson, Badge, User, DiaryEntry, Product } from './types';

export const MOCK_USER: User = {
  id: 'admin-001',
  name: 'Василий Алешин',
  email: 'admin@allergynet.ru',
  role: 'admin',
  xp: 15000,
  level: 5,
  streak: 120,
  avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
  status: 'active',
  joinedAt: '2023-01-01',
  diagnosticsStatus: 'completed',
  crmStage: 'student',
  source: 'direct',
  paymentStatus: 'paid'
};

export const MOCK_USERS_LIST: User[] = [
  MOCK_USER,
  // Студенты (Купили)
  {
    id: 'user-101',
    name: 'Елена Смирнова',
    email: 'elena@example.com',
    role: 'student',
    xp: 450,
    level: 1,
    streak: 3,
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena',
    status: 'active',
    joinedAt: '2023-10-15',
    diagnosticsStatus: 'completed',
    crmStage: 'student',
    source: 'webinar_oct',
    paymentStatus: 'paid'
  },
  {
    id: 'user-102',
    name: 'Дмитрий Волков',
    email: 'dima@example.com',
    role: 'student',
    xp: 1200,
    level: 2,
    streak: 0,
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dima',
    status: 'active',
    joinedAt: '2023-09-20',
    diagnosticsStatus: 'in_progress',
    crmStage: 'student',
    source: 'instagram_ads',
    paymentStatus: 'paid'
  },
  
  // Пре-сейл (Интерес)
  {
    id: 'lead-201',
    name: 'Анна Каренина',
    email: 'anna.k@mail.ru',
    role: 'student',
    xp: 0,
    level: 0,
    streak: 0,
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Anna',
    status: 'active',
    joinedAt: '2023-11-05',
    diagnosticsStatus: 'completed',
    crmStage: 'pre_sale',
    source: 'telegram_bot',
    paymentStatus: 'unpaid'
  },
  {
    id: 'lead-202',
    name: 'Иван Петров',
    email: 'ivan.p@bk.ru',
    role: 'student',
    xp: 0,
    level: 0,
    streak: 0,
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ivan',
    status: 'active',
    joinedAt: '2023-11-06',
    diagnosticsStatus: 'completed',
    crmStage: 'pre_sale',
    source: 'diagnostics_landing',
    paymentStatus: 'unpaid'
  },

  // Диагностика (Проходят тест)
  {
    id: 'lead-301',
    name: 'Ольга Бузова',
    email: 'olga@b.ru',
    role: 'student',
    xp: 0,
    level: 0,
    streak: 0,
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Olga',
    status: 'active',
    joinedAt: '2023-11-08',
    diagnosticsStatus: 'in_progress',
    crmStage: 'diagnostics',
    source: 'instagram_ads',
    paymentStatus: 'unpaid'
  },
  {
    id: 'lead-302',
    name: 'Сергей Лазарев',
    email: 'sergey@l.ru',
    role: 'student',
    xp: 0,
    level: 0,
    streak: 0,
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sergey',
    status: 'active',
    joinedAt: '2023-11-08',
    diagnosticsStatus: 'none',
    crmStage: 'diagnostics',
    source: 'telegram_bot',
    paymentStatus: 'unpaid'
  },
  {
    id: 'lead-303',
    name: 'Филипп Киркоров',
    email: 'phil@k.ru',
    role: 'student',
    xp: 0,
    level: 0,
    streak: 0,
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Phil',
    status: 'active',
    joinedAt: '2023-11-09',
    diagnosticsStatus: 'in_progress',
    crmStage: 'diagnostics',
    source: 'telegram_bot',
    paymentStatus: 'unpaid'
  },

  // Лиды (Только зашли в бот)
  {
    id: 'lead-401',
    name: 'Аноним 123',
    email: 'anon123@temp.com',
    role: 'student',
    xp: 0,
    level: 0,
    streak: 0,
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Anon1',
    status: 'active',
    joinedAt: '2023-11-10',
    diagnosticsStatus: 'none',
    crmStage: 'lead',
    source: 'telegram_bot',
    paymentStatus: 'unpaid'
  },
  {
    id: 'lead-402',
    name: 'Гость 555',
    email: 'guest555@temp.com',
    role: 'student',
    xp: 0,
    level: 0,
    streak: 0,
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Guest',
    status: 'active',
    joinedAt: '2023-11-10',
    diagnosticsStatus: 'none',
    crmStage: 'lead',
    source: 'telegram_bot',
    paymentStatus: 'unpaid'
  },
  {
    id: 'lead-403',
    name: 'Мария Котова',
    email: 'maria@example.com',
    role: 'student',
    xp: 0,
    level: 1,
    streak: 0,
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria',
    status: 'banned',
    joinedAt: '2023-11-01',
    diagnosticsStatus: 'none',
    crmStage: 'lead',
    source: 'telegram_bot',
    paymentStatus: 'unpaid'
  }
];

export const LEVEL_THRESHOLDS = [0, 2000, 5000, 10000, 15000];

export const BADGES: Badge[] = [
  { id: 'b1', name: 'Начало пути', icon: '🌱', description: 'Пройден Урок 1', unlocked: true },
  { id: 'b2', name: 'Следопыт', icon: '📝', description: 'Запись симптомов 7 дней подряд', unlocked: false },
  { id: 'b3', name: 'Осознанность', icon: '🧘', description: 'Выполнено 5 медитаций', unlocked: false },
  { id: 'b4', name: 'Свобода', icon: '🛡️', description: '3 дня без симптомов', unlocked: false },
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod_test_01',
    type: 'interactive_test',
    title: 'Диагностика PRO',
    description: 'Глубинный разбор психосоматического профиля с PDF-отчетом.',
    price: 990,
    features: ['120 вопросов', 'Персональная карта тела', 'Анализ вторичных выгод', 'PDF отчет'],
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=2070',
    fullDescription: "Пройдите профессиональное тестирование для выявления психосоматических причин вашей аллергии. Вы получите детализированный отчет на 15 страниц с разбором ваших эмоциональных триггеров.",
    benefits: [
      "Определение типа эмоционального конфликта",
      "Карта тела: где живут ваши эмоции",
      "Рекомендации по первым шагам терапии",
      "Доступ к закрытому вебинару 'Природа симптома'"
    ],
    targetAudience: [
      "Для тех, кто устал от таблеток",
      "Для тех, кто замечает связь стресса и зуда",
      "Для новичков в психосоматике"
    ],
    faq: [
      { question: "Сколько времени занимает тест?", answer: "Около 20-30 минут в спокойной обстановке." },
      { question: "Когда я получу результат?", answer: "Мгновенно после оплаты и прохождения. PDF придет на почту." }
    ]
  },
  {
    id: 'prod_course_full',
    type: 'course_standard',
    title: 'Курс: Психосоматика Аллергии',
    description: 'Базовая программа для самостоятельной работы. Доступ навсегда.',
    price: 14900,
    features: ['12 модулей', 'Рабочие тетради', 'Доступ в общий чат', 'Бессрочный доступ'],
    imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=2074',
    fullDescription: "Полноценный обучающий курс, который проведет вас от понимания причин аллергии до постепенного снижения реактивности организма. Методика основана на принципах нейробиологии стресса и когнитивно-поведенческой терапии.",
    benefits: [
      "12 видео-уроков с практическими заданиями",
      "Рабочая тетрадь для проработки убеждений",
      "Доступ к базе медитаций",
      "Чек-листы для работы с рецидивами"
    ],
    targetAudience: [
      "Для самостоятельных людей",
      "Для тех, кто хочет разобраться в механике болезни",
      "Для родителей детей-аллергиков"
    ],
    faq: [
      { question: "Есть ли поддержка куратора?", answer: "В этом тарифе нет, только доступ к общему чату участников." },
      { question: "На какой срок доступ?", answer: "Доступ предоставляется навсегда." }
    ]
  },
  {
    id: 'prod_therapy_6w',
    type: 'therapy_block',
    title: 'Терапевтическая группа (6 недель)',
    description: 'Глубокая проработка с куратором и пошаговым открытием контента.',
    price: 29900,
    features: ['Капельное открытие уроков', '2 Zoom-разбора в неделю', 'Личный чат с психологом', 'Проверка заданий'],
    imageUrl: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=2032',
    fullDescription: "Интенсивная групповая терапия. Мы не просто учимся, мы внедряем новые паттерны поведения. Еженедельные разборы ваших ситуаций, поддержка группы и строгий контроль выполнения практик дают максимальный результат.",
    benefits: [
      "Живые Zoom-разборы с автором курса",
      "Закрытый чат малой группы (до 10 человек)",
      "Проверка домашних заданий профессиональным психологом",
      "Гарантия результата (при выполнении всех заданий)"
    ],
    targetAudience: [
      "Для тех, кому нужна дисциплина",
      "Для тех, у кого тяжелая форма аллергии",
      "Для тех, кто хочет быстрых результатов"
    ],
    faq: [
      { question: "Что если я пропущу Zoom?", answer: "Все встречи записываются и доступны в личном кабинете." },
      { question: "Можно ли вернуть деньги?", answer: "Да, в течение первой недели, если формат вам не подойдет." }
    ]
  },
  {
    id: 'prod_session_01',
    type: 'single_session',
    title: 'Личная консультация',
    description: '50 минут с автором курса или ведущим терапевтом.',
    price: 5000,
    features: ['Индивидуальный разбор', 'Поиск корневой травмы', 'EMDR сессия'],
    imageUrl: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?auto=format&fit=crop&q=80&w=2070',
    fullDescription: "Индивидуальная работа один на один. Мы найдем то самое событие, которое стало пусковым механизмом вашей аллергии, и 'обезвредим' его с помощью методов EMDR и регрессии.",
    benefits: [
      "Полная конфиденциальность",
      "Работа конкретно с вашей ситуацией",
      "Использование продвинутых техник (EMDR, Гипноз)",
      "План действий после сессии"
    ],
    targetAudience: [
      "Для тех, кто застрял и не видит прогресса",
      "Для решения острых кризисных состояний"
    ],
    faq: [
      { question: "Как проходит сессия?", answer: "Онлайн через Zoom или Telegram Video." },
      { question: "Нужна ли подготовка?", answer: "Только стабильный интернет и возможность уединиться на час." }
    ]
  },
  {
    id: 'prod_audio_pack',
    type: 'audio_pack',
    title: 'Пакет "Спокойствие"',
    description: 'Набор из 10 медитаций для снятия зуда и тревоги.',
    price: 1990,
    features: ['Медитация "Кокон"', 'Техника "Ледяной душ"', 'Аудио для сна'],
    imageUrl: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&q=80&w=2070',
    fullDescription: "Скорая помощь при приступах зуда и паники. Набор аудио-практик, записанных гипнотерапевтом, чтобы быстро снизить уровень кортизола и успокоить нервную систему.",
    benefits: [
      "Мгновенное снятие тревоги",
      "Улучшение качества сна",
      "Можно слушать в дороге или перед сном",
      "Доступ без интернета (можно скачать)"
    ],
    targetAudience: [
      "Для всех типов аллергии",
      "Для людей с высоким уровнем стресса"
    ],
    faq: [
      { question: "Нужны ли наушники?", answer: "Желательно, для лучшего погружения." },
      { question: "В каком формате файлы?", answer: "Удобный плеер на платформе + MP3 для скачивания." }
    ]
  }
];

export const LESSONS: Lesson[] = [
  // БЛОК 0: ВВОДНЫЙ МОДУЛЬ (Бесплатный/Вводный)
  {
    id: 0,
    blockId: 0,
    title: "Вводный модуль",
    description: "Как пользоваться платформой, правила чата и техническая поддержка.",
    durationMinutes: 15,
    isLocked: false,
    isCompleted: false,
    completedBlockIds: [],
    blocks: [
      {
        id: 'l0-b1',
        type: 'video',
        title: 'Добро пожаловать в AllergyNet',
        content: 'Вступительное слово автора курса. Как мы будем работать эти 12 недель.',
        mediaUrl: 'https://vimeo.com/123456789',
        coverUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=2071',
        hasAssignment: false
      },
      {
        id: 'l0-b2',
        type: 'text',
        title: 'Правила взаимодействия',
        content: '### Чаты и поддержка\n1. Уважение к участникам.\n2. Конфиденциальность историй.\n3. Техническая поддержка: support@allergynet.ru',
        hasAssignment: false
      },
      {
        id: 'l0-b3',
        type: 'video',
        title: 'Ваш Диагностический Профиль',
        content: 'Посмотрите видео о том, зачем нужен диагностический профиль и как его заполнить.',
        mediaUrl: 'https://vimeo.com/123456789', 
        coverUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=2070',
        hasAssignment: true,
        assignmentDescription: 'Нажмите кнопку ниже, чтобы перейти к заполнению профиля.',
      }
    ]
  },
  // БЛОК 1: ТЕРАПИЯ НЕДЕЛЯ 1
  {
    id: 1,
    blockId: 1,
    title: "Введение в психосоматику аллергии",
    description: "Понимание связи эмоций и иммунитета через призму нейробиологии.",
    durationMinutes: 45,
    isLocked: true, 
    isCompleted: false,
    completedBlockIds: [],
    requiredProductId: 'prod_course_full',
    weekNumber: 1,
    quiz: {
      questions: [
        {
          id: 'q1',
          question: 'Какой гормон подавляет иммунитет при длительном стрессе?',
          options: ['Инсулин', 'Кортизол', 'Мелатонин'],
          correctOptionIndex: 1
        },
        {
          id: 'q2',
          question: 'Что является ключевым в современном психосоматическом подходе?',
          options: ['Только диета', 'Связь эмоций и вегетативной нервной системы', 'Игнорирование симптомов'],
          correctOptionIndex: 1
        }
      ]
    },
    blocks: [
      {
        id: 'l1-b1',
        type: 'video',
        title: 'Эмоции: орган чувств',
        content: '',
        mediaUrl: 'https://vimeo.com/123456789',
        coverUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=2070',
        hasAssignment: true,
        assignmentDescription: '⏱️ Выполняется: 2 минуты\n\nВспомните ситуацию за последнюю неделю, где вам было дискомфортно.\n- кто-то нагрубил\n- вы не успели что-то сделать\n- почувствовали себя одиноко\n(Опишите ситуацию подробно)\n\n**Теперь задайте себе два вопроса:**\n1. Какую эмоцию вы чувствовали? (Обиду? Страх? Гнев? Стыд? Одиночество? Вину?)\n2. Какая ваша потребность там была не удовлетворена?'
      },
      {
        id: 'l1-b2',
        type: 'video',
        title: 'Невроз: копилка напряжения',
        content: '',
        mediaUrl: 'https://vimeo.com/123456789',
        coverUrl: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=2070',
        hasAssignment: true,
        assignmentDescription: '⏱️ Выполняется: 3 минуты\n\n**1. Какая ваша потребность не закрывается больше 6 месяцев?**\nЭто может быть:\n- Уважение\n- Поддержка\n- Безопасность\n- Любовь\n- Контроль над своей жизнью\n- Ваш вариант\n\n**2. В каких ситуациях это проявляется чаще всего?**\n(Опишите подробно обстоятельства при которых ваша потребность или потребности не удовлетворяются)\n\n**3. Как долго это длится?**'
      },
      {
        id: 'l1-b3',
        type: 'video',
        title: 'Миндалина: древняя сигнализация',
        content: '',
        mediaUrl: 'https://vimeo.com/123456789',
        coverUrl: 'https://images.unsplash.com/photo-1559757175-0b31070b1e12?auto=format&fit=crop&q=80&w=2070',
        hasAssignment: true,
        assignmentDescription: '⏱️ Выполняется: 2 минуты\n**Найдите свои "ложные тревоги"**\n\nВспомните последнюю свою тревогу.\nБыл ли там реальный объект угрозы?\nИли вы просто ДУМАЛИ о чём-то плохом?\n\nНайдите 3 тревоги без реального объекта угрозы и опишите их подробно.\nБыл ли реальный объект угрозы в момент тревоги?\n- Да, угроза была реальной\n- Нет, я просто думал(а) об этом'
      },
      {
        id: 'l1-b4',
        type: 'video',
        title: 'Скриншот стресса = аллергия',
        content: '',
        mediaUrl: 'https://vimeo.com/123456789',
        coverUrl: 'https://images.unsplash.com/photo-1620121692029-d088224ddc74?auto=format&fit=crop&q=80&w=2070',
        hasAssignment: true,
        assignmentDescription: '⏱️ Выполняется: 5-7 минут\n\n1. Когда началась аллергия? (месяц, год)\n2. Что происходило в жизни в тот период? (опишите подробно предположительную стрессовую ситуацию)\n3. Какую эмоцию вы чувствовали? (Обиду? Страх? Гнев? Стыд? Одиночество? Вину? Ваш вариант?)\n4. Какая потребность или потребности там были не удовлетворены?\n5. Что чаще всего там могло быть РЯДОМ, в моменты стресса? (Пыльца/цветение, пыль, животные или их шерсть, химия/запахи, жара/холод, еда, ваш вариант?)'
      },
      {
        id: 'l1-b5',
        type: 'video',
        title: '5 типов эмоций-триггеров',
        content: '',
        mediaUrl: 'https://vimeo.com/123456789',
        coverUrl: 'https://images.unsplash.com/photo-1525134479668-1bee4c7c642b?auto=format&fit=crop&q=80&w=2070',
        hasAssignment: true,
        assignmentDescription: '⏱️ Выполняется: 2 минуты\n\n**Какая эмоция была в вашем "скриншоте"?** (выберите 1-2)\n\n- Страх\n- Обида/Несправедливость\n- Брошенность/Ненужность\n- Вина\n- Стыд\n- Агрессия\n\nПочему именно эта эмоция (расскажите подробнее)?'
      },
      {
        id: 'l1-b6',
        type: 'text',
        title: 'Резюме и план действий',
        content: '### ПЛАН НА НЕДЕЛЮ (1:30-2:15)\n1. Вести дневник эмоций (5 мин/день)\n2. Отмечать моменты тревоги без объекта\n3. Возвращаться к "скриншоту" - углублять детали\n4. Готовиться к Уроку 2 (телесные практики)',
        hasAssignment: true,
        assignmentDescription: '### Что делать прямо сейчас:\n1. Перечитайте свои ответы в заданиях\n2. Запишите в блокнот ОДНУ фразу: "Моя аллергия - это защитная реакция на [эмоция]"\n3. Носите эту мысль в голове неделю'
      }
    ]
  },
  {
    id: 2,
    blockId: 1,
    title: "Анализ психологических триггеров",
    description: "Разбор контекстуальных причин различных видов аллергических реакций.",
    durationMinutes: 60,
    isLocked: true,
    isCompleted: false,
    completedBlockIds: [],
    requiredProductId: 'prod_course_full',
    weekNumber: 1,
    blocks: [
      {
        id: 'l2-b0',
        type: 'video',
        title: 'Принцип психологического анализа',
        content: 'Вводное видео: Как правильно анализировать контекст возникновения симптомов и пользоваться картами психологических триггеров.',
        mediaUrl: 'https://vimeo.com/123456789',
        coverUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=2070',
        hasAssignment: false
      },
      {
        id: 'l2-b1',
        type: 'video',
        title: 'Пищевая аллергия',
        content: 'Разбор эмоциональных состояний, связанных с едой: "Не могу переварить ситуацию", страх нарушения границ, ассоциации с людьми во время еды.',
        mediaUrl: 'https://vimeo.com/123456789',
        coverUrl: 'https://images.unsplash.com/photo-1493770348161-369560ae357d?auto=format&fit=crop&q=80&w=2070',
        hasAssignment: true,
        assignmentDescription: 'Задание: Карта пищевой аллергии\n⏱️ Выполняется: 2 минуты\n\n1. На какие продукты реакция?\n- Молоко \n- Яйца \n- Глютен \n- Орехи\n- Морепродукты  \n- Ваш вариант\n\n2. Когда началась? (месяц, год)\n\n3. Что происходило в жизни в тот период?\n\n4. Могли ли вы сказать "нет" в той ситуации?\n- Да, но не решалась\n- Нет, не мог(ла) физически/финансово\n- Не понимал(а), что нужно отказать'
      },
      {
        id: 'l2-b2',
        type: 'video',
        title: 'Сезонная (поллиноз)',
        content: 'Связь с эмоциональными якорями в определенные периоды года. Состояния "эмоциональной духоты".',
        mediaUrl: 'https://vimeo.com/123456789',
        coverUrl: 'https://images.unsplash.com/photo-1462275646964-a0e338679c1e?auto=format&fit=crop&q=80&w=2070',
        hasAssignment: true,
        assignmentDescription: 'Задание: Карта поллиноза\n⏱️ Выполняется: 2 минуты\n\n1. Когда проявляется?\n- Весна\n- Лето\n- Осень\n\n2. Когда началась? (год, сезон)\n\n3. Что происходило в тот период?\n\n4. Была ли потеря или запрет на радость?\n- Потеря близкого\n- Запрещали радоваться\n- Тяжелая ситуация, которую не получалось решить'
      },
      {
        id: 'l2-b3',
        type: 'video',
        title: 'На животных',
        content: 'Конфликты, связанные с тактильностью, безопасностью или скрытой агрессией. Шерсть как метафора контакта.',
        mediaUrl: 'https://vimeo.com/123456789',
        coverUrl: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=2069',
        hasAssignment: true,
        assignmentDescription: 'Задание: Карта аллергии на животных\n⏱️ Выполняется: 2 минуты\n\n1. На каких животных?\n- Кошки\n- Собаки\n- Ваш вариант\n\n2. Когда началась? (год, сезон)\n\n3. Что происходило в тот период?'
      },
      {
        id: 'l2-b4',
        type: 'video',
        title: 'Бытовая (пыль, химия)',
        content: 'Реакция на "эмоциональную грязь" в отношениях, желание "очистить" пространство, нарушение границ дома.',
        mediaUrl: 'https://vimeo.com/123456789',
        coverUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=2070',
        hasAssignment: true,
        assignmentDescription: 'Задание: Карта бытовой аллергии\n⏱️ Выполняется: 2 минуты\n\n1. На что реакция?\n- Пыль\n- Бумага\n- Бытовая химия\n- Ваш вариант\n\n2. Где проявляется чаще?\n- Дома\n- На работе\n- Везде где пыльно\n\n3. Когда началась? (год, сезон)\n\n4. Что происходило в тот период?'
      },
      {
        id: 'l2-b5',
        type: 'video',
        title: 'Контактная аллергия',
        content: 'Реакция кожи: психологический конфликт разделения (вынужденный контакт или его нехватка).',
        mediaUrl: 'https://vimeo.com/123456789',
        coverUrl: 'https://images.unsplash.com/photo-1512341689857-198e7e2f3ca8?auto=format&fit=crop&q=80&w=2070',
        hasAssignment: true,
        assignmentDescription: 'Задание: Карта контактной аллергии\n⏱️ Выполняется: 2 минуты\n\n1. На что реакция?\n- Металлы\n- Латекс\n- Косметика\n- Ткани\n- Ваш вариант\n\n2. Когда началась? (год, сезон)\n\n3. Что происходило в тот период?'
      },
      {
        id: 'l2-b6',
        type: 'video',
        title: 'Нетипичная (холод, жара)',
        content: 'Реакция на "атмосферу" в семье. "Холодность" или "жаркие" конфликты как якоря.',
        mediaUrl: 'https://vimeo.com/123456789',
        coverUrl: 'https://images.unsplash.com/photo-1477601263568-180e2c6d046e?auto=format&fit=crop&q=80&w=2070',
        hasAssignment: true,
        assignmentDescription: 'Задание: Карта нетипичной аллергии\n⏱️ Выполняется: 2 минуты\n\n1. Какой тип?\n- Холодовая\n- Тепловая\n\n2. Когда началась? (год, сезон)\n\n3. Что происходило в тот период?'
      }
    ]
  },
  // БЛОК 2: РАБОТА С ПРИЧИНАМИ
  {
    id: 3,
    blockId: 2,
    title: "Выявление первопричины",
    description: "Техника поиска первичного эмоционального триггера.",
    durationMinutes: 30,
    isLocked: true,
    isCompleted: false,
    completedBlockIds: [],
    requiredProductId: 'prod_course_full',
    weekNumber: 2,
    blocks: [
      {
        id: 'l3-b1',
        type: 'audio',
        title: 'Медитация: Исследование памяти',
        content: 'Аудио-гид для поиска первичного стрессового события. Слушать в наушниках.',
        mediaUrl: '',
        coverUrl: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&q=80&w=2070',
        hasAssignment: false
      },
      {
        id: 'l3-b2',
        type: 'text',
        title: 'Анализ события',
        content: '',
        hasAssignment: true,
        assignmentDescription: 'Опишите событие, которое вы вспомнили. Какая эмоция была самой сильной?'
      }
    ]
  },
  {
    id: 4,
    blockId: 2,
    title: "Коррекция автоматических реакций",
    description: "Техники когнитивной перенастройки для снижения гиперчувствительности.",
    durationMinutes: 35,
    isLocked: true,
    isCompleted: false,
    completedBlockIds: [],
    requiredProductId: 'prod_course_full',
    weekNumber: 2,
    blocks: [
      {
        id: 'l4-b1',
        type: 'video',
        title: 'Метод когнитивного анализа',
        content: 'Разбор методики исследования убеждений применительно к симптомам.',
        hasAssignment: true,
        assignmentDescription: 'Выполните анализ вашей стрессовой ситуации по предложенному алгоритму.'
      }
    ]
  },
  // БЛОК 3: ДЕСЕНСИБИЛИЗАЦИЯ
  {
    id: 5,
    blockId: 3,
    title: "Протокол психологической десенсибилизации",
    description: "Постепенное снижение чувствительности через работу с образами.",
    durationMinutes: 30,
    isLocked: true,
    isCompleted: false,
    completedBlockIds: [],
    requiredProductId: 'prod_course_full',
    weekNumber: 3,
    blocks: [
      {
        id: 'l5-b1',
        type: 'video',
        title: 'Правила безопасности',
        content: 'Как снижать чувствительность безопасно. Психологическая подготовка.',
        hasAssignment: false
      },
      {
        id: 'l5-b2',
        type: 'text',
        title: 'План на неделю',
        content: '',
        hasAssignment: true,
        assignmentDescription: 'Составьте список ситуаций-триггеров для проработки.'
      }
    ]
  },
  // БЛОК 4: РЕЦИДИВЫ
  {
    id: 6,
    blockId: 4,
    title: "Тревожность (Ножка #1)",
    description: "Работа со страхом ожидания симптомов.",
    durationMinutes: 28,
    isLocked: true,
    isCompleted: false,
    completedBlockIds: [],
    requiredProductId: 'prod_course_full',
    weekNumber: 4,
    blocks: [{ id: 'l6-b1', type: 'text', title: 'Введение', content: 'Контент скоро будет...', hasAssignment: false }]
  },
  {
    id: 7,
    blockId: 4,
    title: "Границы (Ножка #2)",
    description: "Психология личных границ и умение говорить 'Нет'.",
    durationMinutes: 26,
    isLocked: true,
    isCompleted: false,
    completedBlockIds: [],
    requiredProductId: 'prod_course_full',
    weekNumber: 4,
    blocks: [{ id: 'l7-b1', type: 'text', title: 'Введение', content: 'Контент скоро будет...', hasAssignment: false }]
  },
  {
    id: 8,
    blockId: 4,
    title: "Вторичные выгоды (Ножка #3)",
    description: "Почему психика может неосознанно удерживать симптом.",
    durationMinutes: 26,
    isLocked: true,
    isCompleted: false,
    completedBlockIds: [],
    requiredProductId: 'prod_course_full',
    weekNumber: 5,
    blocks: [{ id: 'l8-b1', type: 'text', title: 'Введение', content: 'Контент скоро будет...', hasAssignment: false }]
  },
  {
    id: 9,
    blockId: 4,
    title: "Убеждения (Ножка #4)",
    description: "Трансформация ограничивающих убеждений о здоровье.",
    durationMinutes: 28,
    isLocked: true,
    isCompleted: false,
    completedBlockIds: [],
    requiredProductId: 'prod_course_full',
    weekNumber: 5,
    blocks: [{ id: 'l9-b1', type: 'text', title: 'Введение', content: 'Контент скоро будет...', hasAssignment: false }]
  },
  // БЛОК 5: РЕСУРС И ИНТЕГРАЦИЯ
  {
    id: 10,
    blockId: 5,
    title: "Восстановление ресурса",
    description: "15 техник для повышения вегетативного тонуса.",
    durationMinutes: 30,
    isLocked: true,
    isCompleted: false,
    completedBlockIds: [],
    requiredProductId: 'prod_course_full',
    weekNumber: 6,
    blocks: [{ id: 'l10-b1', type: 'text', title: 'Введение', content: 'Контент скоро будет...', hasAssignment: false }]
  },
  {
    id: 11,
    blockId: 5,
    title: "Интеграция и план поддержания",
    description: "План эмоциональной гигиены на будущее.",
    durationMinutes: 25,
    isLocked: true,
    isCompleted: false,
    completedBlockIds: [],
    requiredProductId: 'prod_course_full',
    weekNumber: 6,
    blocks: [{ id: 'l11-b1', type: 'text', title: 'Введение', content: 'Контент скоро будет...', hasAssignment: false }]
  },
  {
    id: 12,
    blockId: 5,
    title: "Церемония выпуска",
    description: "Подведение итогов.",
    durationMinutes: 20,
    isLocked: true,
    isCompleted: false,
    completedBlockIds: [],
    requiredProductId: 'prod_course_full',
    weekNumber: 6,
    blocks: [{ id: 'l12-b1', type: 'text', title: 'Введение', content: 'Контент скоро будет...', hasAssignment: false }]
  },
];

export const MOCK_DIARY_ENTRIES: DiaryEntry[] = [
  {
    id: 'd1',
    date: '2023-11-20',
    symptomLevel: 4,
    emotionLevel: 3,
    triggers: 'Холод',
    emotions: 'Усталость',
    notes: 'Прогулка вечером'
  },
  {
    id: 'd2',
    date: '2023-11-21',
    symptomLevel: 6,
    emotionLevel: 7,
    triggers: 'Стресс на работе',
    emotions: 'Тревога',
    notes: 'Сдача проекта'
  },
  {
    id: 'd3',
    date: '2023-11-22',
    symptomLevel: 2,
    emotionLevel: 2,
    triggers: 'Нет явных',
    emotions: 'Радость',
    notes: 'Выходной'
  }
];

export const ANAMNESIS_QUESTIONS = [
  "Как давно у вас появились симптомы аллергии? Опишите, с чего все началось.",
  "В каких ситуациях симптомы усиливаются? (время суток, сезон, место, события)",
  "Есть ли у кого-то из родственников аллергия или аутоиммунные заболевания?",
  "Какие эмоции вы чаще всего испытываете перед приступом аллергии?",
  "Что помогает уменьшить симптомы (кроме лекарств)?",
  "Были ли сильные стрессовые события за 6-12 месяцев до появления первых симптомов?",
  "Как вы оцениваете свой уровень стресса в повседневной жизни от 1 до 10?",
  "Есть ли у вас хронические заболевания ЖКТ или дыхательной системы?",
  "Как вы спите? Чувствуете ли себя отдохнувшим утром?",
  "Чего вы опасаетесь больше всего в связи с вашей аллергией?"
];

export const TEST_QUESTIONS = [
  "Я часто чувствую тревогу без видимой причины.",
  "Мне трудно отказывать людям, даже если я не хочу что-то делать.",
  "Я часто подавляю свой гнев, чтобы не испортить отношения.",
  "Я чувствую себя виноватым, если отдыхаю и ничего не делаю.",
  "Мне кажется, что мир опасен и непредсказуем.",
  "Я очень чувствителен к критике в свой адрес.",
  "Я часто беспокоюсь о том, что обо мне подумают другие.",
  "Мне сложно расслабиться, я постоянно в напряжении.",
  "Я часто прокручиваю в голове прошлые обиды.",
  "Мне трудно выражать свои истинные чувства.",
  "Я часто беру на себя ответственность за чувства других людей.",
  "Я чувствую, что должен быть идеальным во всем."
];
