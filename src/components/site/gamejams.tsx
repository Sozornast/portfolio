"use client";

import { motion } from "framer-motion";
import { Gamepad2, Clock, Users2, Trophy } from "lucide-react";
import { gameJams, jamProjects, competitions } from "@/lib/data";

export function GameJams() {
  return (
    <section
      id="events"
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
            07 · Мероприятия
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight text-cream text-balance">
            Game Jams и конкурсы
          </h2>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed text-pretty">
            Регулярно участвую в геймджемах и конкурсах — это вызов, где
            нарратив нужно построить за 48–72 часа. Ниже — избранные проекты,
            конкурсные номинации и список всех мероприятий.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="flex items-center gap-2.5 mb-5">
            <Gamepad2 size={18} className="text-gold" />
            <h3 className="font-display text-xl font-medium text-cream">
              Избранные проекты с геймджемов
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {jamProjects.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group p-6 sm:p-7 rounded-2xl border border-warm bg-card-warm/40 hover:bg-card-warm hover:border-gold/30 transition-all"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Gamepad2 size={16} className="text-gold" />
                  <span className="font-mono text-xs uppercase tracking-wider text-gold/80">
                    {p.jam}
                  </span>
                </div>
                <h4 className="font-display text-2xl font-medium text-cream group-hover:text-gold transition-colors">
                  {p.name}
                </h4>
                <p className="mt-1.5 text-sm text-muted-warm">{p.genre}</p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted-warm">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={12} className="text-gold/60" />
                    {p.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users2 size={12} className="text-gold/60" />
                    {p.role}
                  </span>
                </div>
                <div className="h-px bg-warm my-5" />
                <ul className="space-y-2">
                  {p.highlights.map((h, j) => (
                    <li
                      key={j}
                      className="flex gap-2.5 text-sm text-muted-foreground"
                    >
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-gold/60 shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-10"
        >
          <div className="flex items-center gap-2.5 mb-5">
            <Trophy size={18} className="text-gold" />
            <h3 className="font-display text-xl font-medium text-cream">
              Конкурсы и номинации
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {competitions.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="p-5 rounded-xl border border-warm bg-card-warm/40 hover:bg-card-warm hover:border-gold/30 transition-all"
              >
                <span className="font-mono text-sm text-gold font-medium">
                  {c.year}
                </span>
                <h4 className="mt-1.5 font-medium text-cream text-[15px] leading-snug">
                  {c.name}
                </h4>
                <p className="mt-1 text-xs text-muted-warm">{c.org}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {c.nomination}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="p-6 sm:p-8 rounded-2xl border border-warm bg-card-warm/40"
        >
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-warm mb-4">
            Все джемы и конкурсы · {gameJams.length}
          </h3>
          <div className="flex flex-wrap gap-2">
            {gameJams.map((j) => (
              <span
                key={j}
                className="px-3 py-1.5 text-sm text-muted-foreground bg-secondary/60 border border-warm/60 rounded-md hover:text-cream hover:border-gold/30 transition-colors"
              >
                {j}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
