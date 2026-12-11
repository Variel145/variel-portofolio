"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Lock, ShieldAlert } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { ComicPanel } from "@/components/comic/ComicPanel";
import { ArchitectureDiagram } from "@/components/comic/ArchitectureDiagram";
import { projectsList, type ProjectCategory } from "@/data/projects";

type FilterValue = "all" | ProjectCategory;

const categoryLabelColor: Record<ProjectCategory, string> = {
  backend: "bg-[var(--spider-red)] text-white",
  "data-science": "bg-[var(--bounty-gold)] text-[#111111]",
  "full-stack": "bg-[var(--spider-blue)] text-white",
};

export function ProjectsSection() {
  const { locale, t } = useApp();
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const filterOptions: { value: FilterValue; label: string; count: number }[] = [
    { value: "all", label: t.projects.filters.all, count: projectsList.length },
    {
      value: "data-science",
      label: t.projects.filters.dataScience,
      count: projectsList.filter((p) => p.category === "data-science").length,
    },
    {
      value: "backend",
      label: t.projects.filters.backend,
      count: projectsList.filter((p) => p.category === "backend").length,
    },
    {
      value: "full-stack",
      label: t.projects.filters.fullStack,
      count: projectsList.filter((p) => p.category === "full-stack").length,
    },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projectsList
      : projectsList.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16 border-t-[2.5px] border-[var(--ink)]"
    >
      {/* Header & Filter Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div className="space-y-2">
          <span className="font-mono text-xs font-bold px-2.5 py-1 bg-[var(--bounty-gold)] text-[#111111] border-2 border-[var(--ink)]">
            BOUNTY BOARD
          </span>
          <h2 className="font-display text-3xl sm:text-4xl tracking-wide pt-1">
            {t.projects.title}
          </h2>
          <p className="text-[var(--ink-muted)] text-sm sm:text-base max-w-2xl">
            {t.projects.subtitle}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="flex flex-wrap gap-2"
        >
          {filterOptions.map((opt) => {
            const isActive = activeFilter === opt.value;
            return (
              <button
                key={opt.value}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveFilter(opt.value)}
                className={`comic-btn px-3 py-1.5 font-mono text-xs font-bold cursor-pointer ${
                  isActive
                    ? "bg-[var(--ink)] text-[var(--bg-paper)]"
                    : "bg-[var(--bg-panel)] text-[var(--ink)]"
                }`}
              >
                {opt.label} ({opt.count})
              </button>
            );
          })}
        </div>
      </div>

      {/* 2x2 Bounty Grid on Desktop, Vertical Comic Strip on Mobile */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((project, idx) => (
          <ComicPanel
            key={project.slug}
            hoverable
            delay={idx * 0.06}
            className="p-5 sm:p-6 flex flex-col justify-between gap-4"
          >
            <div className="space-y-4">
              {/* Top Strip: Category + Bounty */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-[var(--ink)]">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`font-mono text-[11px] font-bold uppercase px-2 py-0.5 border-2 border-[var(--ink)] ${
                      categoryLabelColor[project.category]
                    }`}
                  >
                    {project.category.replace("-", " ")}
                  </span>
                  {project.visibility === "internal-sanitized" && (
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold px-2 py-0.5 bg-[var(--bg-paper)] border-2 border-[var(--ink)]">
                      <Lock className="w-3 h-3 text-[var(--spider-red)]" aria-hidden="true" />
                      {t.projects.internalBadge}
                    </span>
                  )}
                </div>
                <span className="font-mono text-xs sm:text-sm font-extrabold text-[var(--spider-red)]">
                  {project.bounty}
                </span>
              </div>

              {/* Title & Summary */}
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold leading-snug mb-2">
                  {project.title[locale]}
                </h3>
                <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                  {project.summary[locale]}
                </p>
              </div>

              {/* Mini Comic Architecture Diagram */}
              <div className="p-3 bg-[var(--bg-paper)] border-2 border-dashed border-[var(--ink)]/50">
                <p className="font-mono text-[10px] font-bold uppercase text-[var(--ink-muted)] mb-2">
                  Architecture Flow
                </p>
                <ArchitectureDiagram nodes={project.architectureFlow} compact />
              </div>

              {/* Spider-Sense Metrics */}
              <div className="flex flex-wrap gap-1.5">
                {project.metrics.map((metric) => (
                  <span
                    key={metric}
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-bold px-2 py-1 bg-[var(--bg-paper)] border-2 border-[var(--ink)]"
                  >
                    <ShieldAlert
                      className="w-3 h-3 text-[var(--spider-red)] shrink-0"
                      aria-hidden="true"
                    />
                    {metric}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Action */}
            <div className="pt-3 border-t-2 border-[var(--ink)]/15 flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-[var(--ink-muted)] truncate">
                {project.stack.slice(0, 3).join(" • ")}
              </span>
              <Link
                href={`/projects/${project.slug}`}
                className="comic-btn shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold bg-[var(--bounty-gold)] text-[#111111]"
              >
                <span>{t.projects.viewCaseStudy}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </ComicPanel>
        ))}
      </div>
    </section>
  );
}

