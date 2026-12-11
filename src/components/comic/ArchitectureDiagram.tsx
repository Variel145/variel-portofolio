"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import type { ArchitectureNode } from "@/data/projects";

interface ArchitectureDiagramProps {
  nodes: ArchitectureNode[];
  compact?: boolean;
}

const highlightStyles = {
  red: "bg-[var(--spider-red)] text-white",
  blue: "bg-[var(--spider-blue)] text-white",
  gold: "bg-[var(--bounty-gold)] text-[#111111]",
};

export function ArchitectureDiagram({
  nodes,
  compact = false,
}: ArchitectureDiagramProps) {
  return (
    <div
      className="w-full overflow-x-auto pb-2"
      aria-label="System Architecture Flow"
    >
      <div className="inline-flex items-center gap-2 min-w-max">
        {nodes.map((node, index) => {
          const style = node.highlight
            ? highlightStyles[node.highlight]
            : "bg-[var(--bg-paper)] text-[var(--ink)]";

          return (
            <React.Fragment key={node.label}>
              <div
                className={`border-2 border-[var(--ink)] shadow-[2px_2px_0px_var(--shadow-ink)] ${
                  compact ? "px-2.5 py-1.5" : "px-3.5 py-2.5"
                } ${style}`}
              >
                <p
                  className={`font-mono font-bold leading-tight ${
                    compact ? "text-[11px]" : "text-xs sm:text-sm"
                  }`}
                >
                  {node.label}
                </p>
                {node.sublabel && (
                  <p
                    className={`font-mono opacity-85 mt-0.5 ${
                      compact ? "text-[10px]" : "text-[11px]"
                    }`}
                  >
                    {node.sublabel}
                  </p>
                )}
              </div>
              {index < nodes.length - 1 && (
                <ArrowRight
                  className="w-4 h-4 shrink-0 text-[var(--ink)]"
                  aria-hidden="true"
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

