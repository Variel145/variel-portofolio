"use client";

import { useApp } from "@/components/providers/AppProviders";

export default function Home() {
  const { locale, t, toggleLocale, isNoir, toggleNoir } = useApp();

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="comic-panel comic-panel-hover max-w-2xl w-full p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs font-bold px-2.5 py-1 bg-[var(--bounty-gold)] text-[#111111] border-2 border-[var(--ink)]">
            {t.hero.issue}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLocale}
              className="comic-btn px-3 py-1 font-mono text-xs font-bold bg-[var(--bg-panel)]"
            >
              {locale.toUpperCase()}
            </button>
            <button
              type="button"
              onClick={toggleNoir}
              className="comic-btn px-3 py-1 font-mono text-xs font-bold bg-[var(--spider-red)] text-white"
            >
              {isNoir ? "SPIDER-NOIR" : "COMIC PAPER"}
            </button>
          </div>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl tracking-wide leading-tight">
          {t.hero.headline}
        </h1>
        <p className="text-[var(--ink-muted)] text-base leading-relaxed">
          {t.hero.subheadline}
        </p>
      </div>
    </main>
  );
}
