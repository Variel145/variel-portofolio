"use client";

import React from "react";
import { BrainCircuit, Layers, ShieldCheck } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { ComicPanel } from "@/components/comic/ComicPanel";
import { skillGroups } from "@/data/skills";

const accentBg = {
  gold: "bg-[var(--bounty-gold)] text-[#111111]",
  red: "bg-[var(--spider-red)] text-white",
  blue: "bg-[var(--spider-blue)] text-white",
};

export function SkillsSection() {
  const { locale, t } = useApp();

  const renderIcon = (id: string) => {
    if (id === "data-science") {
      return <BrainCircuit className="w-5 h-5" aria-hidden="true" />;
    }
    if (id === "backend-security") {
      return <ShieldCheck className="w-5 h-5" aria-hidden="true" />;
    }
    return <Layers className="w-5 h-5" aria-hidden="true" />;
  };

  return (
    <section
      id="arsenal"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16 border-t-[2.5px] border-[var(--ink)]"
    >
      <div className="mb-8 space-y-2">
        <span className="font-mono text-xs font-bold px-2.5 py-1 bg-[var(--spider-red)] text-white border-2 border-[var(--ink)]">
          TECH ARSENAL
        </span>
        <h2 className="font-display text-3xl sm:text-4xl tracking-wide pt-1">
          {t.skills.title}
        </h2>
        <p className="text-[var(--ink-muted)] text-sm sm:text-base max-w-2xl">
          {t.skills.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {skillGroups.map((group, idx) => (
          <ComicPanel
            key={group.id}
            hoverable
            delay={idx * 0.08}
            className="p-5 sm:p-6 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b-2 border-[var(--ink)]">
              <span
                className={`font-mono text-[11px] font-bold px-2 py-0.5 border-2 border-[var(--ink)] ${accentBg[group.accent]}`}
              >
                {group.badge}
              </span>
              {renderIcon(group.id)}
            </div>

            <h3 className="text-lg font-extrabold leading-snug">
              {group.title[locale]}
            </h3>

            <ul className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="font-mono text-xs font-bold px-2.5 py-1 bg-[var(--bg-paper)] border-2 border-[var(--ink)]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </ComicPanel>
        ))}
      </div>
    </section>
  );
}

