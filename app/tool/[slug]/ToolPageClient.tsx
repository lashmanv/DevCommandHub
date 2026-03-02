"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CategorySection } from "@/components/CategorySection";
import { ExpandCollapseAll } from "@/components/ExpandCollapseAll";

interface Group {
  category: string;
  commands: { id: string; tool: string; category: string; command: string; description: string; syntax: string; examples: string[]; tags: string[]; related: string[] }[];
}

interface ToolPageClientProps {
  tool: string;
  byCategory: Group[];
  highlightId?: string;
  searchQuery?: string;
  tag?: string;
  allTags?: string[];
  defaultExpandAll?: boolean;
}

export function ToolPageClient({
  tool,
  byCategory,
  highlightId,
  searchQuery = "",
  tag,
  allTags = [],
  defaultExpandAll = false,
}: ToolPageClientProps) {
  const pathname = usePathname();
  const [expandAll, setExpandAll] = useState<boolean | undefined>(defaultExpandAll ? true : undefined);
  const highlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setExpandAll(!!defaultExpandAll);
  }, [defaultExpandAll]);

  useEffect(() => {
    if (highlightId) {
      const el = document.getElementById(highlightId);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [highlightId]);

  return (
    <>
      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <h1 className="text-xl sm:text-2xl font-bold text-surface-100">{tool}</h1>
        <ExpandCollapseAll expanded={expandAll} onToggle={() => setExpandAll((v) => (v === true ? false : true))} />
      </div>
      <div className="mt-4 sm:mt-6" ref={highlightRef}>
        {allTags.length > 0 && (
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="text-sm text-surface-500">Filter by tag:</span>
            <Link
              href={pathname}
              className={`min-h-[44px] min-w-[44px] inline-flex items-center px-3 py-2 rounded-md text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-accent/50 ${
                !tag ? "bg-accent text-white" : "bg-surface-700 text-surface-300 hover:bg-surface-600"
              }`}
            >
              All
            </Link>
            {allTags.map((t) => (
              <Link
                key={t}
                href={`${pathname}?tag=${encodeURIComponent(t)}`}
                className={`min-h-[44px] min-w-[44px] inline-flex items-center px-3 py-2 rounded-md text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-accent/50 ${
                  tag === t ? "bg-accent text-white" : "bg-surface-700 text-surface-300 hover:bg-surface-600"
                }`}
              >
                {t}
              </Link>
            ))}
          </div>
        )}
        {tag && (
          <p className="mb-4 text-sm text-surface-400">
            Showing tag: <span className="text-accent font-medium">{tag}</span>
          </p>
        )}
        {byCategory.map(({ category, commands }) => (
          <CategorySection
            key={category}
            category={category}
            commands={commands}
            searchQuery={searchQuery}
            highlightId={highlightId}
            expandAllState={expandAll}
          />
        ))}
      </div>
    </>
  );
}
