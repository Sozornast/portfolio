"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { portfolioCategories } from "@/lib/data";
import {
  fullWorks,
  type Block,
  type FullWork,
} from "@/lib/portfolio-full";

/* ---------- Category color map ---------- */
const CATEGORY_COLORS: Record<string, { accent: string; soft: string; border: string }> = {
  prose: {
    accent: "oklch(0.82 0.13 80)",
    soft: "oklch(0.78 0.13 80 / 15%)",
    border: "oklch(0.78 0.13 80 / 50%)",
  },
  dialogues: {
    accent: "oklch(0.75 0.14 220)",
    soft: "oklch(0.7 0.14 220 / 15%)",
    border: "oklch(0.7 0.14 220 / 50%)",
  },
  lore: {
    accent: "oklch(0.74 0.14 155)",
    soft: "oklch(0.7 0.14 155 / 15%)",
    border: "oklch(0.7 0.14 155 / 50%)",
  },
  locations: {
    accent: "oklch(0.73 0.15 50)",
    soft: "oklch(0.68 0.15 50 / 15%)",
    border: "oklch(0.68 0.15 50 / 50%)",
  },
  quests: {
    accent: "oklch(0.7 0.19 25)",
    soft: "oklch(0.65 0.19 25 / 15%)",
    border: "oklch(0.65 0.19 25 / 50%)",
  },
  characters: {
    accent: "oklch(0.73 0.16 305)",
    soft: "oklch(0.68 0.16 305 / 15%)",
    border: "oklch(0.68 0.16 305 / 50%)",
  },
  items: {
    accent: "oklch(0.68 0.17 260)",
    soft: "oklch(0.62 0.17 260 / 15%)",
    border: "oklch(0.62 0.17 260 / 50%)",
  },
};

function getColor(categoryId: string) {
  return CATEGORY_COLORS[categoryId] ?? CATEGORY_COLORS.prose;
}

/* ---------- Block renderer ---------- */
function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return (
        <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed text-pretty">
          {block.text}
        </p>
      );
    case "h":
      return (
        <h4 className="font-display text-lg sm:text-xl font-medium text-cream mt-6 first:mt-0">
          {block.text}
        </h4>
      );
    case "quote":
      return (
        <blockquote className="border-l-2 border-gold/50 pl-4 sm:pl-5 my-3 italic text-cream/90 text-[15px] sm:text-base leading-relaxed text-pretty">
          {block.text}
        </blockquote>
      );
    case "list":
      return (
        <ul className="space-y-2 my-2">
          {block.items.map((it, j) => (
            <li
              key={j}
              className="flex gap-3 text-[15px] sm:text-base text-muted-foreground leading-relaxed"
            >
              <span className="mt-2 w-1 h-1 rounded-full bg-gold/60 shrink-0" />
              <span className="text-pretty">{it}</span>
            </li>
          ))}
        </ul>
      );
    case "dialog":
      return (
        <div className="space-y-2 my-3">
          {block.lines.map((l, j) => (
            <div key={j} className="flex gap-3">
              {l.speaker ? (
                <span className="font-mono text-xs uppercase tracking-wider text-gold/80 shrink-0 pt-1 min-w-[60px]">
                  {l.speaker}:
                </span>
              ) : (
                <span className="shrink-0 w-3" />
              )}
              <p className="text-[15px] sm:text-base text-cream/90 leading-relaxed italic text-pretty">
                {l.text}
              </p>
            </div>
          ))}
        </div>
      );
    case "table":
      return (
        <div className="my-3 overflow-x-auto rounded-lg border border-warm">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-card-warm">
                {block.headers.map((h, j) => (
                  <th
                    key={j}
                    className="text-left font-mono text-[11px] uppercase tracking-wider text-gold/90 px-3 py-2.5 border-b border-warm"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr
                  key={i}
                  className="border-b border-warm/40 last:border-0 hover:bg-card-warm/40 transition-colors"
                >
                  {row.map((cell, j) => (
                    <td
                      key={j}
                      className={`px-3 py-2.5 align-top text-muted-foreground leading-relaxed ${
                        j === 0 ? "font-medium text-cream" : ""
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "image":
      return (
        <figure className="my-4">
          <a
            href={block.src}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-lg overflow-hidden border border-warm bg-card-warm hover:border-gold/40 transition-colors group"
            title="Открыть в полном размере"
          >
            <img
              src={block.src}
              alt={block.alt}
              className="w-full h-auto block group-hover:opacity-95 transition-opacity"
              loading="lazy"
            />
          </a>
          {block.caption && (
            <figcaption className="mt-2.5 text-xs sm:text-sm text-muted-warm italic leading-relaxed text-pretty">
              {block.caption}
              <span className="block mt-1 font-mono text-[10px] uppercase tracking-wider text-gold/60 not-italic">
                ↗ Нажмите на изображение, чтобы открыть в полном размере
              </span>
            </figcaption>
          )}
        </figure>
      );
    case "embed":
      return (
        <figure className="my-4">
          {block.url && (
            <div className="rounded-lg overflow-hidden border border-warm bg-card-warm">
              <div className="relative w-full" style={{ paddingBottom: "62.5%" }}>
                <iframe
                  src={block.url}
                  title={block.title}
                  className="absolute inset-0 w-full h-full"
                  frameBorder="0"
                  scrolling="auto"
                  allow="fullscreen; clipboard-read; clipboard-write"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          )}
          {block.caption && (
            <figcaption className="mt-2.5 text-xs sm:text-sm text-muted-warm italic leading-relaxed text-pretty">
              {block.caption}
            </figcaption>
          )}
          {block.linkText && block.linkUrl && (
            <a
              href={block.linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
            >
              {block.linkText}
            </a>
          )}
        </figure>
      );
    default:
      return null;
  }
}

/* ---------- Work card ---------- */
function WorkCard({ work, categoryId }: { work: FullWork; categoryId: string }) {
  const [open, setOpen] = useState(false);
  const color = getColor(categoryId);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-2xl border bg-card-warm/40 overflow-hidden transition-colors"
      style={{ borderColor: open ? color.border : undefined }}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full text-left p-6 sm:p-7 relative group/card"
        onMouseEnter={(e) => {
          if (!open) e.currentTarget.parentElement!.style.borderColor = color.border;
        }}
        onMouseLeave={(e) => {
          if (!open) e.currentTarget.parentElement!.style.borderColor = "";
        }}
      >
        <span
          className="absolute left-0 top-0 bottom-0 w-1"
          style={{ backgroundColor: color.accent }}
        />
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <span
              className="font-mono text-[11px] uppercase tracking-wider"
              style={{ color: color.accent }}
            >
              {work.meta}
            </span>
            <h3 className="mt-2 font-display text-xl sm:text-2xl font-medium text-cream">
              {work.title}
            </h3>
          </div>
          <ChevronDown
            size={20}
            className={`shrink-0 text-muted-warm transition-transform duration-300 ${
              open ? "rotate-180" : ""
            }`}
            style={open ? { color: color.accent } : undefined}
          />
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 sm:px-7 pb-6 sm:pb-7">
              <div
                className="h-px mb-5"
                style={{ backgroundColor: color.soft }}
              />
              <div className="space-y-3.5">
                {work.blocks.map((b, j) => (
                  <BlockView key={j} block={b} />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

/* ---------- Portfolio section ---------- */
export function Portfolio() {
  const [activeCat, setActiveCat] = useState(portfolioCategories[0].id);

  const current = portfolioCategories.find((c) => c.id === activeCat)!;
  const works = fullWorks.filter((w) => w.category === activeCat);

  return (
    <section
      id="portfolio"
      className="relative py-24 sm:py-32 border-t border-warm"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-3xl"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold/80">
            03 · Портфолио
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight text-cream text-balance">
            Миры, квесты и персонажи
          </h2>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed text-pretty">
            Полные оригинальные тексты работ, разбитые по группам.
          </p>
        </motion.div>

        <div className="flex flex-wrap gap-2 mb-10">
          {portfolioCategories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCat === cat.id;
            const count = fullWorks.filter((w) => w.category === cat.id).length;
            const color = getColor(cat.id);
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCat(cat.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all border"
                style={
                  isActive
                    ? {
                        backgroundColor: color.accent,
                        borderColor: color.accent,
                        color: "oklch(0.13 0.012 60)",
                      }
                    : {
                        backgroundColor: "oklch(0.17 0.014 60 / 40%)",
                        borderColor: "oklch(0.28 0.014 60 / 40%)",
                        color: "oklch(0.65 0.022 70)",
                      }
                }
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.borderColor = color.border;
                    e.currentTarget.style.color = color.accent;
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.borderColor = "oklch(0.28 0.014 60 / 40%)";
                    e.currentTarget.style.color = "oklch(0.65 0.022 70)";
                  }
                }}
              >
                <Icon size={15} />
                {cat.title}
                <span
                  className={`ml-1 text-xs ${isActive ? "opacity-70" : "opacity-60"}`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <motion.div
          key={`desc-${activeCat}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="mb-8 text-sm text-muted-warm italic max-w-2xl border-l-2 pl-4"
          style={{ borderColor: getColor(activeCat).accent }}
        >
          {current.description}
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:gap-5">
          {works.map((w, i) => (
            <WorkCard key={w.id} work={w} categoryId={activeCat} />
          ))}
        </div>
      </div>
    </section>
  );
}
