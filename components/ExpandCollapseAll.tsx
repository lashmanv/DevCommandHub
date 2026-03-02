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
      className="text-sm text-surface-400 hover:text-accent transition-colors"
    >
      {expanded === true ? "Collapse all" : "Expand all"}
    </button>
  );
}
