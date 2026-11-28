import { personal } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto border-t border-warm bg-background">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <div className="font-display text-lg text-cream">
              {personal.name}
            </div>
            <div className="mt-0.5 font-mono text-xs text-muted-warm uppercase tracking-wider">
              {personal.role}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-warm">
            <a
              href={`mailto:${personal.email}`}
              className="hover:text-gold transition-colors"
            >
              {personal.email}
            </a>
            <span className="hidden sm:inline text-warm">·</span>
            <a
              href={personal.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold transition-colors"
            >
              {personal.telegram}
            </a>
            <span className="hidden sm:inline text-warm">·</span>
            <span>{personal.location}</span>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-warm/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {year} {personal.name}. Все права защищены.</p>
          <p className="font-mono">
            Сайт-визитка · Narrative Designer Portfolio
          </p>
        </div>
      </div>
    </footer>
  );
}
