"use client";

import { motion } from "framer-motion";
import { aboutParagraphs, stats } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Heading */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
            >
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold/80">
                01 · Обо мне
              </span>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl font-medium leading-tight text-cream text-balance">
                Нарратив, который работает в production
              </h2>
            </motion.div>
          </div>

          {/* Body */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-5 text-base sm:text-lg text-muted-foreground leading-relaxed text-pretty"
            >
              {aboutParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-20 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-warm/60 rounded-2xl overflow-hidden border border-warm"
        >
          {stats.map((s, i) => {
            const hues = [75, 25, 220, 155, 305, 50];
            const hue = hues[i % hues.length];
            return (
              <div
                key={i}
                className="group bg-background p-5 sm:p-6 text-center hover:bg-card-warm transition-colors relative"
              >
                <div
                  className="font-display text-3xl sm:text-4xl font-medium transition-colors"
                  style={{ color: `oklch(0.78 0.14 ${hue})` }}
                >
                  {s.value}
                </div>
                <div className="mt-1.5 text-xs sm:text-sm text-muted-warm leading-tight">
                  {s.label}
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
