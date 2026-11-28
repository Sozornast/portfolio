"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32 border-t border-warm">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-3xl"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold/80">
            02 · Опыт работы · 7 лет 1 месяц
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight text-cream text-balance">
            От QA до лида нарратива
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-0 sm:left-4 top-0 bottom-0 w-px bg-warm/60" />
          <div className="space-y-12">
            {experience.map((job, i) => (
              <motion.article
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="relative pl-8 sm:pl-14"
              >
                <div className="absolute left-0 sm:left-4 top-2 -translate-x-1/2">
                  <div
                    className="w-3 h-3 rounded-full ring-4 ring-background"
                    style={{ backgroundColor: `oklch(0.65 0.15 ${i * 60})` }}
                  />
                </div>
                <div className="group">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
                    <span className="font-mono text-xs text-gold/80 uppercase tracking-wider">
                      {job.period}
                    </span>
                    <span className="font-mono text-xs text-muted-warm">
                      · {job.duration}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-medium text-cream group-hover:text-gold transition-colors">
                    {job.role}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-warm">
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase size={13} className="text-gold/60" />
                      {job.company}
                    </span>
                    <span className="text-warm">·</span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={13} className="text-gold/60" />
                      {job.location}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {job.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 text-[11px] font-mono uppercase tracking-wider text-muted-warm border border-warm rounded-full"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <ul className="mt-5 space-y-2.5">
                    {job.highlights.map((h, j) => (
                      <li
                        key={j}
                        className="flex gap-3 text-sm sm:text-[15px] text-muted-foreground leading-relaxed"
                      >
                        <span className="mt-2 w-1 h-1 rounded-full bg-gold/60 shrink-0" />
                        <span className="text-pretty">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
