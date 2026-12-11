"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { Compass, Download, Menu, X } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { StrawHatEasterEgg } from "@/components/comic/StrawHatEasterEgg";

export function Navbar() {
  const { locale, t, toggleLocale } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [cvNotice, setCvNotice] = useState(false);

  const { scrollYProgress } = useScroll();
  const webProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  const navItems = [
    { href: "#story", label: t.nav.story },
    { href: "#projects", label: t.nav.projects },
    { href: "#arsenal", label: t.nav.arsenal },
    { href: "#contact", label: t.nav.contact },
  ];

  const handleCvDownload = async () => {
    const cvPath = "/cv/Variel-Marasi-Sirait-CV.pdf";
    try {
      const res = await fetch(cvPath, { method: "HEAD" });
      if (res.ok) {
        const link = document.createElement("a");
        link.href = cvPath;
        link.download = "Variel-Marasi-Sirait-CV.pdf";
        link.click();
        return;
      }
    } catch {
      // Fallback to friendly notice when CV PDF is not uploaded yet
    }
    setCvNotice(true);
    setTimeout(() => setCvNotice(false), 3200);
  };

  return (
    <header className="sticky top-0 z-40 bg-[var(--bg-panel)] border-b-[2.5px] border-[var(--ink)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand / Log Pose */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-display text-2xl tracking-wider hover:text-[var(--spider-red)] transition-colors"
        >
          <Compass className="w-5 h-5 text-[var(--spider-red)]" aria-hidden="true" />
          <span>VARIEL.DEV</span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-bold tracking-wide hover:text-[var(--spider-red)] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label="Toggle language"
            className="comic-btn px-2.5 py-1.5 font-mono text-xs font-bold bg-[var(--bg-paper)] cursor-pointer"
          >
            {locale === "en" ? "EN / id" : "ID / en"}
          </button>

          <StrawHatEasterEgg />

          <button
            type="button"
            onClick={handleCvDownload}
            className="comic-btn hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-[var(--bounty-gold)] text-[#111111] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.nav.downloadCv}</span>
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="comic-btn md:hidden p-1.5 bg-[var(--bg-paper)] cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden border-t-2 border-[var(--ink)] bg-[var(--bg-panel)] px-4 py-4 space-y-3">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-bold text-sm py-1.5 border-b border-[var(--ink)]/15 hover:text-[var(--spider-red)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              handleCvDownload();
              setMenuOpen(false);
            }}
            className="comic-btn w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-bold bg-[var(--bounty-gold)] text-[#111111]"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>{t.nav.downloadCv}</span>
          </button>
        </div>
      )}

      {/* CV Placeholder Notice */}
      {cvNotice && (
        <div
          role="status"
          className="bg-[var(--spider-blue)] text-white text-xs font-mono px-4 py-2 text-center border-t-2 border-[var(--ink)]"
        >
          {locale === "en"
            ? "CV PDF is being updated. Please use the Contact section or LinkedIn below."
            : "File CV PDF sedang diperbarui. Silakan hubungi lewat bagian Kontak atau LinkedIn."}
        </div>
      )}

      {/* Web-Line Scroll Progress Bar */}
      <div className="h-1 w-full bg-[var(--ink)]/10 overflow-hidden">
        <motion.div
          className="h-full bg-[var(--spider-red)] origin-left"
          style={{ scaleX: webProgress }}
        />
      </div>
    </header>
  );
}

