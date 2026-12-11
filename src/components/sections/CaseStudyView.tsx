"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Lock, ShieldCheck, Wrench, ExternalLink } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { ComicPanel } from "@/components/comic/ComicPanel";
import { ArchitectureDiagram } from "@/components/comic/ArchitectureDiagram";
import type { ProjectItem } from "@/data/projects";

export function CaseStudyView({ project }: { project: ProjectItem }) {
  const { locale, t } = useApp();

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 md:py-14 space-y-8">
      {/* Back Link */}
      <div>
        <Link
          href="/#projects"
          className="comic-btn inline-flex items-center gap-2 px-3.5 py-2 font-mono text-xs font-bold bg-[var(--bg-panel)]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>
            {locale === "en" ? "Back to Bounty Board" : "Kembali ke Bounty Board"}
          </span>
        </Link>
      </div>

      {/* Header Panel */}
      <ComicPanel className="p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-bold uppercase px-2.5 py-1 bg-[var(--spider-blue)] text-white border-2 border-[var(--ink)]">
              {project.category.replace("-", " ")}
            </span>
            {project.visibility === "internal-sanitized" && (
              <span className="inline-flex items-center gap-1 font-mono text-xs font-bold px-2.5 py-1 bg-[var(--bounty-gold)] text-[#111111] border-2 border-[var(--ink)]">
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                {t.projects.internalBadge}
              </span>
            )}
          </div>
          <span className="font-mono text-sm sm:text-base font-extrabold text-[var(--spider-red)]">
            {project.bounty}
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl tracking-wide leading-tight">
          {project.title[locale]}
        </h1>

        <p className="font-mono text-xs sm:text-sm font-bold text-[var(--ink-muted)]">
          {project.role[locale]}
        </p>

        <p className="text-base text-[var(--ink-muted)] leading-relaxed">
          {project.summary[locale]}
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-xs font-bold px-2.5 py-1 bg-[var(--bg-paper)] border-2 border-[var(--ink)]"
            >
              {tech}
            </span>
          ))}
        </div>

        {(project.repoUrl || project.demoUrl) && (
          <div className="flex flex-wrap gap-3 pt-2">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="comic-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-[var(--bg-panel)]"
              >
                <span>GitHub Repo</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="comic-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-[var(--spider-red)] text-white"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </ComicPanel>

      {/* Problem & Goal */}
      <ComicPanel className="p-6 space-y-3">
        <h2 className="font-display text-2xl tracking-wide">
          {locale === "en" ? "1. Problem & Goal" : "1. Masalah & Tujuan"}
        </h2>
        <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
          {project.caseStudy.problem[locale]}
        </p>
      </ComicPanel>

      {/* System Architecture */}
      <ComicPanel className="p-6 space-y-4">
        <h2 className="font-display text-2xl tracking-wide">
          {locale === "en" ? "2. System Architecture" : "2. Arsitektur Sistem"}
        </h2>
        <div className="p-4 bg-[var(--bg-paper)] border-2 border-dashed border-[var(--ink)]/50">
          <ArchitectureDiagram nodes={project.architectureFlow} />
        </div>
      </ComicPanel>

      {/* Technical Decisions */}
      <ComicPanel className="p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Wrench className="w-5 h-5 text-[var(--spider-blue)]" aria-hidden="true" />
          <h2 className="font-display text-2xl tracking-wide">
            {locale === "en"
              ? "3. Implementation Decisions"
              : "3. Keputusan Implementasi"}
          </h2>
        </div>
        <ul className="space-y-2.5 text-sm sm:text-base text-[var(--ink-muted)]">
          {project.caseStudy.decisions[locale].map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="font-mono font-bold text-[var(--spider-blue)] mt-0.5">
                ▸
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </ComicPanel>

      {/* Spider-Sense: Testing & Security */}
      <ComicPanel className="p-6 space-y-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[var(--spider-red)]" aria-hidden="true" />
          <h2 className="font-display text-2xl tracking-wide">
            {locale === "en"
              ? "4. Spider-Sense: Testing & Security"
              : "4. Spider-Sense: Pengujian & Keamanan"}
          </h2>
        </div>
        <ul className="space-y-2.5 text-sm sm:text-base text-[var(--ink-muted)]">
          {project.caseStudy.testingAndSecurity[locale].map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="font-mono font-bold text-[var(--spider-red)] mt-0.5">
                ▸
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </ComicPanel>

      {/* Measured Outcomes */}
      <ComicPanel className="p-6 space-y-4">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-[var(--bounty-gold)]" aria-hidden="true" />
          <h2 className="font-display text-2xl tracking-wide">
            {locale === "en" ? "5. Measured Outcomes" : "5. Hasil Terukur"}
          </h2>
        </div>
        <ul className="space-y-2.5 text-sm sm:text-base text-[var(--ink-muted)]">
          {project.caseStudy.outcomes[locale].map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="font-mono font-bold text-[var(--ink)] mt-0.5">
                ✓
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </ComicPanel>
    </article>
  );
}

