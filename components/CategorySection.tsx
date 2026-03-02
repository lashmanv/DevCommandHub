"use client";

import { useState } from "react";
import { CommandCard } from "./CommandCard";
import type { Command } from "@/lib/types";

interface CategorySectionProps {
  category: string;
  commands: Command[];
  searchQuery?: string;
  highlightId?: string;
  defaultExpandAll?: boolean;
  /** true = all expanded, false = all collapsed, undefined = use per-card default */
  expandAllState?: boolean | undefined;
}

export function CategorySection({
  category,
  commands,
  searchQuery = "",
  highlightId,
  defaultExpandAll = false,
  expandAllState,
}: CategorySectionProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <section className="mb-6 sm:mb-8">
      <button
        type="button"
        onClick={() => setCollapsed(!collapsed)}
        className="flex min-h-[44px] w-full items-center gap-2 text-left mb-4 group cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 focus:ring-offset-surface-900 rounded-lg py-2"
        aria-expanded={!collapsed}
        aria-label={collapsed ? `Expand ${category}` : `Collapse ${category}`}
      >
        <span
          className="text-surface-500 group-hover:text-surface-400 transition-transform duration-200 inline-block shrink-0"
          style={{ transform: collapsed ? "rotate(-90deg)" : "rotate(0deg)" }}
        >
          <ChevronIcon className="w-4 h-4" />
        </span>
        <h2 className="text-base sm:text-lg font-semibold text-surface-200">{category}</h2>
        <span className="text-surface-500 text-sm">({commands.length})</span>
      </button>
      <div className={`animate-expand ${!collapsed ? "expanded" : "collapsed"} pl-4 sm:pl-6 border-l border-surface-700`}>
        <div className="space-y-3 pt-0">
          {commands.map((cmd) => (
            <CommandCard
              key={cmd.id}
              command={cmd}
              searchQuery={searchQuery}
              isHighlighted={highlightId === cmd.id}
              defaultExpanded={highlightId === cmd.id}
              expanded={expandAllState === true ? true : expandAllState === false ? false : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}
