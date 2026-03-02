"use client";

interface ExpandCollapseAllProps {
  expanded: boolean | undefined;
  onToggle: () => void;
}

export function ExpandCollapseAll({ expanded, onToggle }: ExpandCollapseAllProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center px-3 py-2 text-sm text-surface-400 hover:text-accent transition-colors rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
      aria-label={expanded === true ? "Collapse all" : "Expand all"}
    >
      {expanded === true ? "Collapse all" : "Expand all"}
    </button>
  );
}
