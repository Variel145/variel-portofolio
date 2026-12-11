"use client";

import React, { useState } from "react";
import { ArrowRight, Mail, ShieldCheck, Database, BrainCircuit } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { ComicPanel } from "@/components/comic/ComicPanel";
import { OnomatopoeiaPop } from "@/components/comic/OnomatopoeiaPop";

export function HeroSection() {
  const { t } = useApp();
  const [imgError, setImgError] = useState(false);
  const [thwipPop, setThwipPop] = useState(false);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-14 md:pt-16 md:pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Issue Cover Intro */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-bold px-3 py-1 bg-[var(--bounty-gold)] text-[#111111] border-2 border-[var(--ink)] shadow-[2px_2px_0px_var(--shadow-ink)]">
              {t.hero.issue}
            </span>
            <span className="font-mono text-xs font-bold px-3 py-1 bg-[var(--bg-panel)] border-2 border-[var(--ink)]">
              DATA SCIENCE • BACKEND • FULL STACK
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-wide leading-[1.08]">
            {t.hero.headline}
          </h1>

          <p className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed max-w-2xl">
            {t.hero.subheadline}
          </p>

          {/* Role Focus Chips */}
          <div className="flex flex-wrap gap-2.5 pt-1">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold px-3 py-1.5 bg-[var(--bg-panel)] border-2 border-[var(--ink)]">
              <BrainCircuit className="w-3.5 h-3.5 text-[var(--spider-red)]" aria-hidden="true" />
              Data Science & ML
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold px-3 py-1.5 bg-[var(--bg-panel)] border-2 border-[var(--ink)]">
              <Database className="w-3.5 h-3.5 text-[var(--spider-blue)]" aria-hidden="true" />
              Backend & DB Architecture
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold px-3 py-1.5 bg-[var(--bg-panel)] border-2 border-[var(--ink)]">
              <ShieldCheck className="w-3.5 h-3.5 text-[var(--spider-red)]" aria-hidden="true" />
              Testing & Security
            </span>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <div className="relative">
              <a
                href="#projects"
                onMouseEnter={() => setThwipPop(true)}
                onMouseLeave={() => setThwipPop(false)}
                onClick={() => {
                  setThwipPop(true);
                  setTimeout(() => setThwipPop(false), 600);
                }}
                className="comic-btn inline-flex items-center gap-2 px-5 py-3 text-sm font-bold bg-[var(--spider-red)] text-white"
              >
                <span>{t.hero.ctaProjects}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <OnomatopoeiaPop
                text="THWIP!"
                visible={thwipPop}
                color="gold"
                className="absolute -top-6 right-0"
              />
            </div>

            <a
              href="#contact"
              className="comic-btn inline-flex items-center gap-2 px-5 py-3 text-sm font-bold bg-[var(--bg-panel)]"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{t.hero.ctaContact}</span>
            </a>
          </div>
        </div>

        {/* Right Column: One Piece Wanted Poster + Spider-Verse Halftone Frame */}
        <div className="lg:col-span-5">
          <ComicPanel hoverable className="p-5 sm:p-6 relative overflow-hidden">
            {/* Corner Halftone Accent */}
            <div
              className="absolute top-0 right-0 w-24 h-24 halftone-bg pointer-events-none opacity-80"
              aria-hidden="true"
            />

            <div className="text-center border-b-2 border-[var(--ink)] pb-2 mb-4">
              <p className="font-display text-2xl sm:text-3xl tracking-widest text-[var(--ink)]">
                {t.hero.wantedHeader}
              </p>
            </div>

            {/* Profile Photo Frame */}
            <div className="relative aspect-[4/3] w-full border-[2.5px] border-[var(--ink)] bg-[var(--bg-paper)] overflow-hidden mb-4 flex items-center justify-center">
              {!imgError ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src="/images/variel-profile.jpg"
                  alt="Variel Marasi Sirait"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center halftone-bg">
                  {/* Custom Comic Silhouette Fallback */}
                  <svg
                    viewBox="0 0 120 120"
                    className="w-24 h-24 mb-2"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      fill="#F4B41A"
                      stroke="currentColor"
                      strokeWidth="3"
                    />
                    <circle
                      cx="60"
                      cy="48"
                      r="18"
                      fill="#111111"
                    />
                    <path
                      d="M30 96C34 78 46 70 60 70C74 70 86 78 90 96"
                      fill="#E23636"
                      stroke="#111111"
                      strokeWidth="3"
                    />
                    {/* Straw hat brim accent */}
                    <ellipse
                      cx="60"
                      cy="34"
                      rx="26"
                      ry="5"
                      fill="#F4B41A"
                      stroke="#111111"
                      strokeWidth="2.5"
                    />
                  </svg>
                  <p className="font-mono text-[11px] font-bold text-[var(--ink-muted)]">
                    public/images/variel-profile.jpg
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-2.5 text-center">
              <h2 className="font-display text-2xl tracking-wider">
                VARIEL MARASI SIRAIT
              </h2>
              <p className="font-mono text-xs font-bold px-2.5 py-1.5 bg-[var(--spider-blue)] text-white border-2 border-[var(--ink)]">
                {t.hero.currentArc}
              </p>
              <div className="flex items-center justify-between pt-2 border-t-2 border-dashed border-[var(--ink)]/40 font-mono text-xs font-bold">
                <span>BOUNTY</span>
                <span className="text-sm text-[var(--spider-red)]">
                  ฿ 500,000,000+
                </span>
              </div>
            </div>
          </ComicPanel>
        </div>
      </div>
    </section>
  );
}

