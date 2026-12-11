"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";

interface OnomatopoeiaPopProps {
  text: string;
  visible: boolean;
  color?: "red" | "blue" | "gold";
  className?: string;
}

const colorMap = {
  red: "bg-[var(--spider-red)] text-white",
  blue: "bg-[var(--spider-blue)] text-white",
  gold: "bg-[var(--bounty-gold)] text-[#111111]",
};

export function OnomatopoeiaPop({
  text,
  visible,
  color = "gold",
  className = "",
}: OnomatopoeiaPopProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.span
          initial={{ opacity: 0, scale: 0.6, rotate: -12, y: 6 }}
          animate={{ opacity: 1, scale: 1, rotate: -6, y: -10 }}
          exit={{ opacity: 0, scale: 0.8, y: -18 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className={`pointer-events-none select-none font-display text-sm tracking-wider px-2 py-0.5 border-2 border-[var(--ink)] shadow-[2px_2px_0px_var(--shadow-ink)] ${colorMap[color]} ${className}`}
        >
          {text}
        </motion.span>
      )}
    </AnimatePresence>
  );
}

