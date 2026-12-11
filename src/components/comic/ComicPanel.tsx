"use client";

import React from "react";
import { motion } from "framer-motion";

interface ComicPanelProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  delay?: number;
}

export function ComicPanel({
  children,
  className = "",
  hoverable = false,
  delay = 0,
}: ComicPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay, ease: "easeOut" }}
      className={`comic-panel ${hoverable ? "comic-panel-hover" : ""} ${className}`}
    >
      {children}
    </motion.div>
  );
}

