"use client";

import { motion } from "framer-motion";
import { MapPin, ArrowDown, Sparkles } from "lucide-react";
import { personal } from "@/lib/data";

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-grain opacity-[0.04] pointer-events-none" />
      <div className="absolute inset-0 hero-vignette pointer-events-none" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.78 0.11 75 / 0.08) 0%, transparent 70%)",
        }}
      />
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 text-center pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full border border-warm bg-card-warm/40 backdrop-blur-sm"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse-slow" />
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted-warm">
            Портфолио · 2026
          </span>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-4xl sm:text-6xl lg:text-7xl font-medium leading-[1.05] tracking-tight text-balance"
        >
          <span className="block text-white">Китавин</span>
          <span className="block text-white">Дмитрий</span>
          <span className="block text-white">Петрович</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 font-mono text-sm sm:text-base uppercase tracking-[0.25em] text-gold"
        >
          {personal.role}
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-8 max-w-2xl mx-auto text-lg sm:text-xl text-muted-foreground leading-relaxed text-pretty"
        >
          {personal.tagline}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-warm"
        >
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={14} className="text-gold/70" />
            {personal.location}
          </span>
          <span className="hidden sm:inline text-warm">·</span>
          <span className="inline-flex items-center gap-1.5">
            <Sparkles size={14} className="text-gold/70" />
            {personal.readyFor}
          </span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            onClick={() =>
              document
                .querySelector("#portfolio")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-6 py-3 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Смотреть портфолио
          </button>
          <button
            onClick={() =>
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-6 py-3 rounded-md border border-warm text-cream text-sm font-medium hover:border-gold/50 hover:text-gold transition-colors"
          >
            Связаться
          </button>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.2 }}
          className="mt-16 flex flex-col items-center gap-1 text-muted-warm"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
            Листайте
          </span>
          <ArrowDown
            size={14}
            className="text-gold/60 animate-scroll-bounce"
          />
        </motion.div>
      </div>
    </section>
  );
}
