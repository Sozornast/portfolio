"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/lib/data";

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32 border-t border-warm">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-3xl"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold/80">
            04 · Навыки и инструменты
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight text-cream text-balance">
            От концепции до интеграции
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {skillGroups.map((group, i) => {
            const Icon = group.icon;
            const hues = [75, 220, 305, 25];
            const hue = hues[i % hues.length];
            const accent = `oklch(0.72 0.14 ${hue})`;
            const accentSoft = `oklch(0.72 0.14 ${hue} / 15%)`;
            const accentBorder = `oklch(0.72 0.14 ${hue} / 45%)`;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative p-6 sm:p-8 rounded-2xl border bg-card-warm/40 hover:bg-card-warm transition-all overflow-hidden"
                style={{ borderColor: accentBorder }}
              >
                <div
                  className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-20 blur-2xl pointer-events-none"
                  style={{ backgroundColor: accent }}
                />
                <div className="flex items-center gap-3 mb-5 relative">
                  <div
                    className="flex items-center justify-center w-10 h-10 rounded-lg"
                    style={{ backgroundColor: accentSoft, border: `1px solid ${accentBorder}` }}
                  >
                    <Icon size={18} style={{ color: accent }} />
                  </div>
                  <h3 className="font-display text-xl font-medium text-cream">
                    {group.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2 relative">
                  {group.skills.map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1.5 text-sm text-muted-foreground bg-secondary/60 border border-warm/60 rounded-md hover:text-cream transition-colors"
                      style={{ ["--skill-accent" as string]: accent }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = accentBorder;
                        e.currentTarget.style.color = accent;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "";
                        e.currentTarget.style.color = "";
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
