"use client";

import { motion } from "framer-motion";
import { Mic } from "lucide-react";
import { conferences } from "@/lib/data";

export function Conferences() {
  return (
    <section
      id="conferences"
      className="relative py-24 sm:py-32 border-t border-warm"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-3xl"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold/80">
            08 · Научные конференции
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight text-cream text-balance">
            Доклады и выступления
          </h2>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed text-pretty">
            Тематика докладов — на стыке нарративного дизайна, драматургии и
            культурологии: влияние материальных компонентов в настольных
            ролевых играх, нуар в видеоиграх, внутриигровая литература как
            инструмент миростроения.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {conferences.map((c, i) => {
            const hues = [220, 25, 155];
            const hue = hues[i % hues.length];
            const accent = `oklch(0.72 0.14 ${hue})`;
            const accentBorder = `oklch(0.72 0.14 ${hue} / 45%)`;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative p-6 sm:p-7 rounded-2xl border bg-card-warm/40 hover:bg-card-warm transition-all overflow-hidden"
                style={{ borderColor: accentBorder }}
              >
                <div
                  className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-20 blur-2xl pointer-events-none"
                  style={{ backgroundColor: accent }}
                />
                <div className="flex items-center gap-2 mb-4 relative">
                  <Mic size={16} style={{ color: accent }} />
                  <span className="font-mono text-sm font-medium" style={{ color: accent }}>
                    {c.year}
                  </span>
                </div>
                <h3 className="font-display text-lg font-medium text-cream group-hover:text-cream transition-colors leading-snug relative">
                  {c.name}
                </h3>
                <div
                  className="mt-4 pt-4 border-t"
                  style={{ borderColor: `color-mix(in oklch, ${accent} 25%, transparent)` }}
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider mb-2" style={{ color: accent }}>
                    Тема доклада
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed italic">
                    «{c.topic}»
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
