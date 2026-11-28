"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education } from "@/lib/data";

export function Education() {
  return (
    <section
      id="education"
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
            06 · Образование
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight text-cream text-balance">
            Курсы и повышение квалификации
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {education.map((e, i) => {
            const hues = [75, 155, 25, 305, 220, 50];
            const hue = hues[i % hues.length];
            const accent = `oklch(0.72 0.14 ${hue})`;
            const accentBorder = `oklch(0.72 0.14 ${hue} / 45%)`;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group relative p-6 rounded-2xl border bg-card-warm/40 hover:bg-card-warm transition-all overflow-hidden"
                style={{ borderColor: accentBorder }}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ backgroundColor: accent }}
                />
                <div className="flex items-center gap-2.5 mb-3">
                  <GraduationCap size={16} style={{ color: accent }} />
                  <span className="font-mono text-sm font-medium" style={{ color: accent }}>
                    {e.year}
                  </span>
                </div>
                <h3 className="font-medium text-cream text-[15px] leading-snug">
                  {e.title}
                </h3>
                <p className="mt-1.5 text-xs text-muted-warm">{e.org}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{e.type}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
