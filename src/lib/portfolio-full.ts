/* ============================================================================
   ПОЛНЫЕ ОРИГИНАЛЬНЫЕ ТЕКСТЫ ПОРТФОЛИО
   ВРЕМЕННАЯ ВЕРСИЯ — замените этот файл на полный portfolio-full.ts
   из архива portfolio-source.tar.gz (85KB) через веб-интерфейс GitHub:
   github.com/Sozornast/portfolio → src/lib/portfolio-full.ts → Edit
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

export const fullWorks: FullWork[] = [];
