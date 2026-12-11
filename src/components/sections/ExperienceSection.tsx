"use client";

import React from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { ComicPanel } from "@/components/comic/ComicPanel";
import { experienceList } from "@/data/experience";

export function ExperienceSection() {
  const { locale, t } = useApp();

  return (
    <section
      id="story"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16 border-t-[2.5px] border-[var(--ink)]"
    >
      <div className="mb-8 space-y-2">
        <span className="font-mono text-xs font-bold px-2.5 py-1 bg-[var(--spider-blue)] text-white border-2 border-[var(--ink)]">
          GRAND LINE ARC
        </span>
        <h2 className="font-display text-3xl sm:text-4xl tracking-wide pt-1">
          {t.experience.title}
        </h2>
        <p className="text-[var(--ink-muted)] text-sm sm:text-base max-w-2xl">
          {t.experience.subtitle}
        </p>
      </div>

      {/* Vertical Comic Timeline */}
      <div className="relative space-y-6 md:pl-8 md:border-l-[3px] md:border-[var(--ink)]">
        {experienceList.map((item, idx) => {
          const isRed = item.accent === "red";
          return (
            <div key={item.id} className="relative">
              {/* Timeline node (desktop) */}
              <div
                aria-hidden="true"
                className={`hidden md:flex items-center justify-center w-6 h-6 border-[2.5px] border-[var(--ink)] absolute -left-[45px] top-6 ${
                  isRed ? "bg-[var(--spider-red)]" : "bg-[var(--spider-blue)]"
                }`}
              />

              <ComicPanel hoverable delay={idx * 0.08} className="p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span
                    className={`font-mono text-xs font-bold px-2.5 py-0.5 border-2 border-[var(--ink)] text-white ${
                      isRed ? "bg-[var(--spider-red)]" : "bg-[var(--spider-blue)]"
                    }`}
                  >
                    {item.arcLabel}
                  </span>
                  <span className="font-mono text-xs font-bold text-[var(--ink-muted)]">
                    {item.period[locale]}
                  </span>
                </div>

                <div className="flex items-start gap-3 mb-3">
                  <div className="p-2 border-2 border-[var(--ink)] bg-[var(--bg-paper)] shrink-0">
                    {isRed ? (
                      <Briefcase className="w-5 h-5 text-[var(--spider-red)]" aria-hidden="true" />
                    ) : (
                      <GraduationCap className="w-5 h-5 text-[var(--spider-blue)]" aria-hidden="true" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-extrabold leading-snug">
                      {item.role[locale]}
                    </h3>
                    <p className="text-sm font-bold text-[var(--ink-muted)]">
                      {item.organization}
                    </p>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed mb-4">
                  {item.summary[locale]}
                </p>

                <div className="flex flex-wrap gap-2">
                  {item.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs font-bold px-2.5 py-1 bg-[var(--bg-paper)] border-2 border-[var(--ink)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </ComicPanel>
            </div>
          );
        })}
      </div>
    </section>
  );
}

