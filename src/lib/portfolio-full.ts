/* ============================================================================
   ПОЛНЫЕ ОРИГИНАЛЬНЫЕ ТЕКСТЫ ПОРТФОЛИО
   Все тексты приведены в оригинале, без редактуры и пересказа.
   Разбиты на модули по категориям: prose, lore, quests, characters, items.
   ============================================================================ */

export type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "quote"; text: string }
  | { type: "list"; items: string[] }
  | { type: "dialog"; lines: { speaker?: string; text: string }[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "image"; src: string; alt: string; caption?: string }
  | {
      type: "embed";
      url: string;
      title: string;
      caption?: string;
      linkText?: string;
      linkUrl?: string;
    };

export interface FullWork {
  id: string;
  title: string;
  category: string;
  meta: string;
  blocks: Block[];
}

// Импортируем тексты из модулей
import { noirText } from "./portfolio-prose";
import { cosmogonyText, churchText } from "./portfolio-lore-1";
import { fanarionText, lubovitsaText } from "./portfolio-lore-2";
import { skvernaText, sokrytoeText, doverieText } from "./portfolio-quests";
import { aleksText, matiasText, npcCardsText } from "./portfolio-characters";
import { potionsText, oneHandedSwordsText, twoHandedSwordsText, haircutsText } from "./portfolio-items";

export const fullWorks: FullWork[] = [
  {
    id: "noir",
    title: "Отрывок художественной повести в жанре «нуар»",
    category: "prose",
    meta: "Художественная проза · Нуар · Шанхай 1930-х",
    blocks: noirText,
  },
  {
    id: "warhammer-dialog",
    title: "Диалог для CRPG в сеттинге Warhammer 40.000",
    category: "dialogues",
    meta: "Диалог · CRPG · Warhammer 40k",
    blocks: [
      {
        type: "p",
        text: "Ветвящийся диалог для CRPG в сеттинге Warhammer 40.000. Действие разворачивается на планете Syilva IV — Вольный Торговец фон Ванишиус ведёт переговоры с магосом Маросом Эзраком из Адептус Механикус. Узлы выбора с проверками навыков, реактивность NPC по фракциям, гримдарк и имперская риторика, технические пометки ветвления (Goto Line). Ниже — оригинальный скриншот из диалогового редактора.",
      },
      {
        type: "image",
        src: "/portfolio-images/warhammer-dialog.png",
        alt: "Скриншот ветвящегося диалога для CRPG в сеттинге Warhammer 40.000 — таблица сценария с репликами Вольного Торговца и магоса Мароса Эзрака, планета Syilva IV",
        caption:
          "Оригинальный скриншот диалогового редактора. Вольный Торговец фон Ванишиус и магос Марос Эзрак обсуждают доступ к ресурсам планеты Syilva IV и поиск древнего артефакта.",
      },
    ],
  },
  {
    id: "expanse-dialog",
    title: "Диалог для Action RPG в сеттинге The Expanse",
    category: "dialogues",
    meta: "Диалог · Action RPG · The Expanse",
    blocks: [
      {
        type: "p",
        text: "Диалог для Action RPG в сеттинге The Expanse. Блок-схема ветвящегося диалогового дерева — столкновение земной, марсианской и поясной риторик; реплики с учётом фракционной лояльности, контекста боевой/мирной сцены и напряжения. Схема диалога доступна в интерактивной доске Miro по ссылке ниже.",
      },
      {
        type: "embed",
        url: "",
        title: "Диалог для Action RPG в сеттинге The Expanse — блок-схема",
        caption:
          "Интерактивная блок-схема диалога в Miro. Ветвящееся дерево узлов с проверками навыков и реактивностью NPC по фракциям Земли, Марса и Пояса. Можно перемещаться и масштабировать прямо на доске.",
        linkText: "Открыть схему в Miro ↗",
        linkUrl:
          "https://miro.com/app/board/uXjVJZToKzY=/?moveToViewport=1673.3493725921985%2C-620.7708626336739%2C9317.937652877343%2C1758.1430873490435&resourceId=3458764517279505154",
      },
    ],
  },
  {
    id: "cosmogony",
    title: "Космогония Асартариона",
    category: "lore",
    meta: "Worldbuilding · Action-RPG · тёмное религиозное фэнтези",
    blocks: cosmogonyText,
  },
  {
    id: "church",
    title: "Богословие и Церковь Созидающего Света",
    category: "lore",
    meta: "Lore · Религия и фракция · Асартарион",
    blocks: churchText,
  },
  {
    id: "fanarion",
    title: "Великое Герцогство Фанарион",
    category: "lore",
    meta: "Faction Lore · Космоопера · Action-RPG",
    blocks: fanarionText,
  },
  {
    id: "lubovitsa",
    title: "Деревня Любовица",
    category: "locations",
    meta: "Location Design · Action-RPG · славянский сеттинг",
    blocks: lubovitsaText,
  },
  {
    id: "skverna",
    title: "Скверна на пашне",
    category: "quests",
    meta: "Quest · Main · Славянский сеттинг · Action-RPG",
    blocks: skvernaText,
  },
  {
    id: "sokrytoe",
    title: "Сокрытое в листве",
    category: "quests",
    meta: "Quest · Rogue Trader · Warhammer 40k",
    blocks: sokrytoeText,
  },
  {
    id: "doverie",
    title: "Цена доверия",
    category: "quests",
    meta: "Quest · Pitch · Космоопера / детектив",
    blocks: doverieText,
  },
  {
    id: "aleks",
    title: "Алекс — киберпанк-детектив (ТЗ художнику)",
    category: "characters",
    meta: "Character Brief · ТЗ · Cyberpunk-нуар · Visual Novel",
    blocks: aleksText,
  },
  {
    id: "matias",
    title: "Матиас — рыцарь Ордена Света",
    category: "characters",
    meta: "Character Card · Action-RPG · Асартарион",
    blocks: matiasText,
  },
  {
    id: "npc-cards",
    title: "5 NPC для киберпанк-новеллы",
    category: "characters",
    meta: "NPC Cards · Visual Novel · Классический киберпанк",
    blocks: npcCardsText,
  },
  {
    id: "potions",
    title: "Нарративное описание зелий",
    category: "items",
    meta: "Item Descriptions · Action-RPG · 10 предметов",
    blocks: potionsText,
  },
  {
    id: "one-handed-swords",
    title: "Нарративное описание оружия: одноручные мечи",
    category: "items",
    meta: "Item Descriptions · Action-RPG · 9 предметов",
    blocks: oneHandedSwordsText,
  },
  {
    id: "two-handed-swords",
    title: "Нарративное описание оружия: двуручные мечи",
    category: "items",
    meta: "Item Descriptions · Action-RPG · 8 предметов",
    blocks: twoHandedSwordsText,
  },
  {
    id: "haircuts",
    title: "Причёски для художников (исторический справочник)",
    category: "items",
    meta: "Reference · ТЗ художникам · Средневековье, три культуры",
    blocks: haircutsText,
  },
];
