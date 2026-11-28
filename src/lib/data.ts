import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  Sword,
  Users,
  Map,
  ScrollText,
  PenTool,
  Dices,
  GraduationCap,
  Trophy,
  Mic,
  FlaskConical,
  MessageSquare,
} from "lucide-react";

/* ============ Personal ============ */
export const personal = {
  name: "Дмитрий Китавин",
  role: "Нарративный дизайнер",
  subroles: ["Narrative Designer", "Lead Narrative", "Game Designer"],
  tagline:
    "Строю миры, в которые хочется остаться. Пишу истории, которые помнят после титров.",
  email: "kitavindp@outlook.com",
  telegram: "@dmitryvelm",
  telegramUrl: "https://t.me/dmitryvelm",
  location: "Москва, Россия",
  citizenship: "Россия · разрешение на работу",
  readyFor: "Командировки · гибрид · удалёнка",
  languages: [
    { lang: "Русский", level: "Родной" },
    { lang: "English", level: "B2 — Upper-Intermediate" },
  ],
};

/* ============ Stats ============ */
export const stats = [
  { value: "7+", label: "лет в индустрии" },
  { value: "50+", label: "ревью квестов" },
  { value: "200+", label: "диалогов и сцен" },
  { value: "300+", label: "страниц NarDoc" },
  { value: "12", label: "проведённых менторов" },
  { value: "20+", label: "проектов в production" },
];

/* ============ About ============ */
export const aboutParagraphs = [
  "Нарративный дизайнер и гейм-дизайнер с опытом более 7 лет. Работал ведущим сценаристом и лидом нарратива в командных и студийных проектах — от слава́нского тёмного фэнтези до космооперы и киберпанк-нуара.",
  "Сильные стороны — миростроение (лор, фракции, космогонии), квест-дизайн с ветвлением, диалоги под разные сеттинги и жанры, проработка персонажей и ТЗ для арт-отдела. Веду нарративную документацию, работаю с продакшн-ограничениями, синхронизирую нарратив с геймплеем и техническими рамками.",
  "Преподаю: разработал и веду авторский курс по нарративному дизайну, менторил 12 начинающих сценаристов и нарративных дизайнеров. Постоянно участвую в геймджемах и конференциях — там, где нарратив встречается с практикой.",
];

/* ============ Experience ============ */
export interface ExperienceItem {
  period: string;
  duration: string;
  company: string;
  location: string;
  role: string;
  tags: string[];
  highlights: string[];
}

export const experience: ExperienceItem[] = [
  {
    period: "Сентябрь 2025 — наст. время",
    duration: "1 год 2 месяца",
    company: "IThub games",
    location: "Москва",
    role: "Lead Narrative / Narrative Design Mentor",
    tags: ["менторство", "narrative QA", "авторский курс", "NarDoc"],
    highlights: [
      "Руководство нарративом 6 учебных игровых проектов в командной разработке, полный цикл: концепция → прототип → играбельная версия.",
      "Курирование нескольких проектов параллельно в роли лида нарратива; контроль качества сценариев, диалогов, квестов и нарративных систем.",
      "Ревью и редактура 50+ квестов и 200+ диалогов; формирование целостного нарративного видения и контроль его соблюдения.",
      "Менторство и онбординг 12 начинающих нарративных дизайнеров; разработка и ведение авторского курса по нарративному дизайну.",
      "Ведение нарративной документации (NarDoc, сценарные вики) суммарным объёмом 300+ страниц.",
      "Согласование нарративных решений с геймдизайном и левел-дизайном для 15+ уровней/сцен; работа с командами 20+ человек.",
    ],
  },
  {
    period: "Март 2024 — Сентябрь 2025",
    duration: "1 год 7 месяцев",
    company: "EST ORDER STUDIO",
    location: "Москва",
    role: "Lead Narrative Designer / Ведущий Сценарист",
    tags: ["управление отделом", "lore", "articy:Draft", "ТЗ для арта"],
    highlights: [
      "Управление нарративным отделом из 3 человек: планирование задач, контроль сроков и качества контента, руководство направлением на протяжении полного производственного цикла.",
      "Проработка основного сюжета игры, 5 ключевых сюжетных арок; лор игрового мира: 10+ фракций, персонажи, культурные и исторические элементы.",
      "Написание и редактирование 100+ квестов и нескольких сотен диалогов; проработка 200+ NPC с мотивациями и сюжетными ролями.",
      "Подготовка 100+ ТЗ для арт-отдела (персонажи, окружение, сюжетные объекты); совместная работа над визуальным стилем мира.",
      "Внедрение Articy:Draft, сократившее время интеграции нарративного контента в игру на ~30%.",
      "Ведение NarDoc / Нарративной вики: 80+ страниц; взаимодействие с командой 30+ человек.",
    ],
  },
  {
    period: "Апрель 2021 — Февраль 2024",
    duration: "2 года 11 месяцев",
    company: "Индивидуальная практика / фриланс",
    location: "Москва",
    role: "Narrative Designer / Game Designer",
    tags: ["GDD", "Unreal Engine 5", "прототипирование", "питчинг"],
    highlights: [
      "Разработка и внедрение игровых механик и систем для 9 проектов различных жанров: RPG, платформер, визуальные новеллы, выживание, стратегии.",
      "Создание и балансировка 20+ уровней с учётом прогрессии сложности и вовлечённости игрока; прототипирование 4 полноценных проектов на Unreal Engine 5 (Blueprints).",
      "Написание GDD для 9 игр: механики, баланс, лейауты уровней, сюжетные элементы; итеративное тестирование и балансировка 50+ игровых систем.",
      "Писал и редактировал 100+ квестов, диалогов и внутриигровых текстов; сюжеты и лор для 5 уникальных миров с фракциями и ветвящимися историями.",
      "Питчинг игровых концепций и механик клиентам; разработка 5 настольных игр с полным циклом: механики, правила, баланс, прототипирование и тестирование.",
    ],
  },
  {
    period: "Октябрь 2019 — Апрель 2021",
    duration: "1 год 7 месяцев",
    company: "Wargaming",
    location: "Сербия",
    role: "QA / Game Tester — MMOFPS Shatterline",
    tags: ["QA", "баланс", "баг-репорты", "PvP / PvE"],
    highlights: [
      "Ручное тестирование игровых механик, уровней и сетевых режимов в MMOFPS Shatterline.",
      "Составление и отслеживание 300+ баг-репортов с классификацией по критичности и повторяемости.",
      "Проверка баланса оружия, классов персонажей и игровых режимов; тестирование 30+ карт и режимов, включая PvP и PvE контент.",
      "Подготовка отчётов по стабильности серверов, производительности и UX-фидбеку; участие в оптимизации тест-процессов, внедрение checklist QA.",
    ],
  },
];

/* ============ Skills ============ */
export interface SkillGroup {
  title: string;
  icon: LucideIcon;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Нарратив",
    icon: ScrollText,
    skills: [
      "Нарративный дизайн",
      "Worldbuilding",
      "Quest Design",
      "Написание сценариев",
      "Сценарный анализ",
      "Драматургия",
      "Сценаристика",
      "Контроль качества (narrative QA)",
      "Редактура и корректура",
    ],
  },
  {
    title: "Гейм-дизайн",
    icon: Dices,
    skills: [
      "Системный гейм-дизайн",
      "Гейм-дизайн",
      "Level Design",
      "Баланс и прогрессия",
      "Написание GDD",
      "Прототипирование",
      "Питчинг концепций",
    ],
  },
  {
    title: "Инструменты",
    icon: Sword,
    skills: [
      "Articy:Draft",
      "Unreal Engine 5 (Blueprints)",
      "Unity",
      "Twine",
      "Ren'Py",
      "Atlassian Jira",
      "Miro",
      "Wiki / Confluence",
    ],
  },
  {
    title: "Управление и soft",
    icon: Users,
    skills: [
      "Управление командой",
      "Менторство",
      "Onboarding",
      "Деловая коммуникация",
      "Ведение документации",
      "Кросс-функциональная работа",
      "Работа с продакшн-ограничениями",
    ],
  },
];

/* ============ Portfolio categories meta (used by Portfolio component) ============ */
export interface PortfolioCategory {
  id: string;
  title: string;
  icon: LucideIcon;
  description: string;
}

export const portfolioCategories: PortfolioCategory[] = [
  {
    id: "prose",
    title: "Художественная проза",
    icon: BookOpen,
    description:
      "Художественные тексты и отрывки — образцы авторского стиля в разных жанрах.",
  },
  {
    id: "dialogues",
    title: "Диалоги",
    icon: MessageSquare,
    description:
      "Ветвящиеся диалоги для CRPG и Action RPG — скриншоты из диалоговых редакторов и интерактивные схемы.",
  },
  {
    id: "lore",
    title: "Лор и миростроение",
    icon: Map,
    description:
      "Космогонии, теологии, фракции, политические системы и культурные коды игровых миров.",
  },
  {
    id: "locations",
    title: "Локации",
    icon: Map,
    description:
      "Подробные описания игровых локаций с геймплейной логикой и референсами.",
  },
  {
    id: "quests",
    title: "Квесты",
    icon: PenTool,
    description: "Питчи, структуры и диалоги квестов в разных сеттингах.",
  },
  {
    id: "characters",
    title: "Персонажи",
    icon: Users,
    description:
      "Карточки NPC, проработка персонажей и ТЗ художникам под разные жанры.",
  },
  {
    id: "items",
    title: "Сеттинг-листы и ТЗ",
    icon: FlaskConical,
    description:
      "Нарративные описания предметов, исторические справочники и технические ТЗ.",
  },
];

/* ============ Education ============ */
export interface EducationItem {
  year: string;
  title: string;
  org: string;
  type: string;
}

export const education: EducationItem[] = [
  {
    year: "2025",
    title: "Управление в креативных индустриях",
    org: "АНО «Artmasters»",
    type: "Повышение квалификации",
  },
  {
    year: "2024",
    title: "Драматург",
    org: "АНО «Artmasters»",
    type: "Повышение квалификации",
  },
  {
    year: "2023",
    title: "Нарративный дизайнер и игровой сценарист",
    org: "OTUS: онлайн-образование",
    type: "Профессиональный курс",
  },
  {
    year: "2023",
    title: "Разработка игр на Unreal Engine",
    org: "OTUS: онлайн-образование",
    type: "Профессиональный курс",
  },
  {
    year: "2019",
    title: "Ручное тестирование",
    org: "VK Education",
    type: "Профессиональный курс",
  },
];

/* ============ Conferences ============ */
export interface ConferenceItem {
  name: string;
  topic: string;
  year: string;
}

export const conferences: ConferenceItem[] = [
  {
    name: "A Matter of Play: материальные основания игры и игровой культуры",
    topic:
      "Влияние материальных компонентов в Настольных Ролевых Играх на нарратив и гейм-дизайн",
    year: "2025",
  },
  {
    name: "Теории и практики искусства и дизайна — 2026",
    topic: "Нуар в цифре: эстетика и нарратив классического жанра в видеоиграх",
    year: "2026",
  },
  {
    name: "TERRA HOMINIS — 2026",
    topic:
      "От средневекового кодекса к цифровому фолианту: внутриигровая литература как медиевистский инструмент миростроения в The Elder Scrolls",
    year: "2026",
  },
];

/* ============ Game Jams ============ */
export const gameJams = [
  "HSE CREATIVE OPEN 25‑26",
  "Siberian GameJam",
  "Artmasters 2025",
  "GG Jam 2025",
  "Intale Jam",
  "UniverseJam",
  "HSE CREATIVE OPEN 24‑25",
  "Мистика Адвего 2024",
  "Синеус 2024",
  "«Начни игру» 2023",
  "Artmasters 2023",
  "B&D Role GameJam",
];

export interface JamProject {
  name: string;
  genre: string;
  jam: string;
  duration: string;
  role: string;
  highlights: string[];
}

export const jamProjects: JamProject[] = [
  {
    name: "GameJamDevSimulator",
    genre: "Visual Novel / Tycoon",
    jam: "GG Jam 25",
    duration: "2 суток",
    role: "Сценарист + гейм-дизайнер",
    highlights: [
      "Разработка общей концепции",
      "Написание сюжета и диалогов",
      "100+ случайных событий",
      "GDD на 4 игровые механики",
    ],
  },
  {
    name: "ORDER: BREATHE",
    genre: "Interactive Fiction / Survival",
    jam: "Siberian GameJam",
    duration: "72 часа",
    role: "Сценарист + гейм-дизайнер + координатор",
    highlights: [
      "Написание сюжета",
      "GDD на игровые механики + баланс",
      "48 игровых событий с балансировкой",
      "Координация арта, звука и программистов",
    ],
  },
];

/* ============ Competitions ============ */
export interface CompetitionItem {
  year: string;
  name: string;
  org: string;
  nomination: string;
}

export const competitions: CompetitionItem[] = [
  {
    year: "2026",
    name: "Национальный чемпионат Artmasters",
    org: "АНО «Артмастерс»",
    nomination: "Гейм-дизайнер",
  },
  {
    year: "2025",
    name: "Национальный чемпионат Artmasters",
    org: "АНО «Artmasters»",
    nomination: "Сценарист Компьютерных Игр",
  },
  {
    year: "2025",
    name: "GG Jam",
    org: "Gear Games",
    nomination: "Гейм-Дизайнер / Нарративный дизайнер",
  },
  {
    year: "2025",
    name: "Siberian Jam",
    org: "Gear Games",
    nomination: "Гейм-Дизайнер / Нарративный дизайнер",
  },
  {
    year: "2024",
    name: "HSE OPEN",
    org: "НИУ ВШЭ",
    nomination: "Гейм-дизайн",
  },
  {
    year: "2023",
    name: "Национальный чемпионат Artmasters",
    org: "АНО «ArtMastars»",
    nomination: "Гейм-Дизайнер",
  },
  {
    year: "2023",
    name: "B&D RPG Game Jam",
    org: "Институт Бизнеса и Дизайна",
    nomination: "гейм-дизайн / нарративный дизайн",
  },
];

/* ============ Section meta — for icons ============ */
export const sectionIcons = {
  BookOpen,
  Sword,
  Users,
  Map,
  ScrollText,
  PenTool,
  Dices,
  GraduationCap,
  Trophy,
  Mic,
  FlaskConical,
  MessageSquare,
};
