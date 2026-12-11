"use client";

import React, { useState } from "react";
import { useApp } from "@/components/providers/AppProviders";
import { OnomatopoeiaPop } from "@/components/comic/OnomatopoeiaPop";

export function StrawHatEasterEgg() {
  const { isNoir, toggleNoir, t } = useApp();
  const [popped, setPopped] = useState(false);

  const handleClick = () => {
    toggleNoir();
    setPopped(true);
    setTimeout(() => setPopped(false), 750);
  };

  return (
    <div className="relative inline-flex items-center">
      <button
        type="button"
        onClick={handleClick}
        aria-label={t.nav.noirTooltip}
        title={t.nav.noirTooltip}
        aria-pressed={isNoir}
        className="comic-btn relative flex items-center justify-center w-9 h-9 bg-[var(--bg-panel)] hover:bg-[var(--bounty-gold)]/20 cursor-pointer"
      >
        {/* Custom lightweight Straw Hat SVG */}
        <svg
          viewBox="0 0 36 24"
          className="w-6 h-4"
          fill="none"
          aria-hidden="true"
        >
          {/* Crown */}
          <path
            d="M10 15C10 8.5 13.5 4 18 4C22.5 4 26 8.5 26 15"
            fill="#F4B41A"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Red ribbon */}
          <path
            d="M10.3 13.5H25.7"
            stroke="#E23636"
            strokeWidth="3"
            strokeLinecap="butt"
          />
          {/* Brim */}
          <ellipse
            cx="18"
            cy="16.2"
            rx="15"
            ry="3.6"
            fill="#F4B41A"
            stroke="currentColor"
            strokeWidth="2.2"
          />
        </svg>
      </button>
      <OnomatopoeiaPop
        text={isNoir ? "NOIR!" : "DON!"}
        visible={popped}
        color={isNoir ? "red" : "gold"}
        className="absolute -bottom-7 left-1/2 -translate-x-1/2 z-50"
      />
    </div>
  );
}

