"use client";

import { motion } from "framer-motion";
import { Mail, MessageCircle, MapPin, Languages, Plane, Send } from "lucide-react";
import { personal } from "@/lib/data";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 border-t border-warm"
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.78 0.11 75 / 0.06) 0%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-5xl px-5 sm:px-8 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold/80">
            09 · Контакты
          </span>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-tight text-cream text-balance">
            Давайте построим мир вместе
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground leading-relaxed text-pretty">
            Открыт к проектам, менторству, питчам и коллаборациям. Отвечаю на
            почту в течение рабочего дня.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href={`mailto:${personal.email}`}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <Send size={16} />
            Написать на почту
          </a>
          <a
            href={personal.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-warm text-cream text-sm font-medium hover:border-gold/50 hover:text-gold transition-colors"
          >
            <MessageCircle size={16} />
            Telegram
          </a>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-px bg-warm/60 rounded-2xl overflow-hidden border border-warm text-left"
        >
          <ContactItem icon={Mail} label="Email" value={personal.email} href={`mailto:${personal.email}`} />
          <ContactItem icon={MessageCircle} label="Telegram" value={personal.telegram} href={personal.telegramUrl} />
          <ContactItem icon={MapPin} label="Локация" value={personal.location} />
          <ContactItem icon={Plane} label="Готовность" value={personal.readyFor} />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-muted-warm"
        >
          <span className="inline-flex items-center gap-2">
            <Languages size={15} className="text-gold/70" />
            Языки:
          </span>
          {personal.languages.map((l, i) => (
            <span key={i} className="inline-flex items-baseline gap-1.5">
              <span className="text-cream">{l.lang}</span>
              <span className="text-xs text-muted-warm">— {l.level}</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ContactItem({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="h-full p-5 sm:p-6 bg-background hover:bg-card-warm transition-colors">
      <div className="flex items-center gap-2.5 mb-2">
        <Icon size={15} className="text-gold/70" />
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted-warm">
          {label}
        </span>
      </div>
      <div className="text-cream text-[15px] sm:text-base break-words">
        {value}
      </div>
    </div>
  );
  return href ? (
    <a href={href} className="block h-full">
      {inner}
    </a>
  ) : (
    inner
  );
}
