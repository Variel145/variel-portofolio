"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { dictionaries, type Dictionary, type Locale } from "@/lib/i18n";

interface AppContextValue {
  locale: Locale;
  t: Dictionary;
  toggleLocale: () => void;
  isNoir: boolean;
  toggleNoir: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");
  const [isNoir, setIsNoir] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isNoir) {
      root.setAttribute("data-theme", "spider-noir");
    } else {
      root.removeAttribute("data-theme");
    }
  }, [isNoir]);

  const toggleLocale = () => setLocale((prev) => (prev === "en" ? "id" : "en"));
  const toggleNoir = () => setIsNoir((prev) => !prev);

  return (
    <MotionConfig reducedMotion="user">
      <AppContext.Provider
        value={{
          locale,
          t: dictionaries[locale],
          toggleLocale,
          isNoir,
          toggleNoir,
        }}
      >
        {children}
      </AppContext.Provider>
    </MotionConfig>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProviders");
  }
  return ctx;
}

