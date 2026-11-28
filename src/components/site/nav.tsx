"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems = [
  { href: "#about", label: "Обо мне" },
  { href: "#experience", label: "Опыт" },
  { href: "#portfolio", label: "Портфолио" },
  { href: "#skills", label: "Навыки" },
  { href: "#education", label: "Образование" },
  { href: "#events", label: "Мероприятия" },
  { href: "#conferences", label: "Конференции" },
  { href: "#contact", label: "Контакты" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-warm"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between">
        <button
          onClick={() => handleNav("#top")}
          className="font-display text-base sm:text-lg font-medium tracking-wide text-cream hover:text-gold transition-colors"
        >
          Д. Китавин
          <span className="text-gold/70 ml-2 text-xs font-mono">/ narrative</span>
        </button>

        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNav(item.href)}
              className="px-3 py-2 text-sm text-muted-warm hover:text-cream transition-colors"
            >
              {item.label}
            </button>
          ))}
          <a
            href="mailto:kitavindp@outlook.com"
            className="ml-3 px-4 py-2 text-sm font-medium rounded-md bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Связаться
          </a>
        </div>

        <button
          className="md:hidden p-2 text-cream"
          onClick={() => setOpen((v) => !v)}
          aria-label="Меню"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-background/95 backdrop-blur-xl border-b border-warm"
          >
            <div className="px-5 py-4 flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNav(item.href)}
                  className="text-left px-3 py-3 text-base text-muted-warm hover:text-cream transition-colors rounded-md hover:bg-secondary"
                >
                  {item.label}
                </button>
              ))}
              <a
                href="mailto:kitavindp@outlook.com"
                className="mt-2 px-4 py-3 text-center text-sm font-medium rounded-md bg-primary text-primary-foreground"
              >
                Связаться
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
