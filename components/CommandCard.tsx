"use client";

import { useEffect, useState, useCallback, memo } from "react";
import type { Command } from "@/lib/types";
import { highlightMatches } from "@/lib/search";

interface CommandCardProps {
  command: Command;
  searchQuery?: string;
  isHighlighted?: boolean;
  defaultExpanded?: boolean;
  expanded?: boolean; // controlled from Expand all
}

function CommandCardInner({
  command,
  searchQuery = "",
  isHighlighted = false,
  defaultExpanded = false,
  expanded: controlledExpanded,
}: CommandCardProps) {
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
  const [userOverride, setUserOverride] = useState<boolean | undefined>(undefined);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setUserOverride(undefined);
  }, [controlledExpanded]);

  const expanded =
    userOverride !== undefined
      ? userOverride
      : controlledExpanded !== undefined
        ? controlledExpanded
        : internalExpanded;

  const highlight = useCallback(
    (text: string) => {
      if (!searchQuery.trim()) return text;
      return highlightMatches(text, searchQuery);
    },
    [searchQuery]
  );

  const copyToClipboard = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleToggleExpand = () => {
    if (controlledExpanded === undefined) {
      setInternalExpanded((prev) => !prev);
    } else {
      setUserOverride(!expanded);
    }
  };

  return (
    <article
      id={command.id}
      className={`rounded-xl border transition-colors ${
        isHighlighted
          ? "border-accent bg-accent-muted/30 ring-2 ring-accent/30"
          : "border-surface-700 bg-surface-800/50 hover:border-surface-600"
      }`}
    >
      <header
        className="flex items-start justify-between gap-3 p-4 cursor-pointer min-h-[44px]"
        onClick={handleToggleExpand}
      >
        <div className="min-w-0 flex-1">
          <h3 className="font-mono font-semibold text-surface-100 truncate">
            <span dangerouslySetInnerHTML={{ __html: highlight(command.command) }} />
          </h3>
          <p
            className="mt-1 text-sm text-surface-400 line-clamp-2"
            dangerouslySetInnerHTML={{ __html: highlight(command.description) }}
          />
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              copyToClipboard(command.command);
            }}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-surface-400 hover:text-surface-100 hover:bg-surface-700 transition-colors focus:outline-none focus:ring-2 focus:ring-accent/50"
            title="Copy command"
            aria-label="Copy command"
          >
            {copied ? (
              <CheckIcon className="w-4 h-4 text-green-400" />
            ) : (
              <CopyIcon className="w-4 h-4" />
            )}
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleToggleExpand();
            }}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-surface-400 hover:text-surface-100 hover:bg-surface-700 transition-colors focus:outline-none focus:ring-2 focus:ring-accent/50"
            aria-expanded={expanded}
            aria-label={expanded ? "Collapse" : "Expand"}
          >
            <ChevronIcon className={`w-4 h-4 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`} />
          </button>
        </div>
      </header>
      <div
        className={`animate-expand ${expanded ? "expanded" : "collapsed"} border-t border-surface-700/50`}
      >
        <div className="px-4 pb-4 pt-4 mx-4 space-y-4">
          <div>
            <h4 className="text-xs font-medium text-surface-500 uppercase tracking-wider mb-1">Syntax</h4>
            <code className="block text-sm text-surface-300 font-mono bg-surface-900 rounded-lg px-3 py-2 overflow-x-auto">
              {command.syntax}
            </code>
          </div>
          {command.examples.length > 0 && (
            <div>
              <h4 className="text-xs font-medium text-surface-500 uppercase tracking-wider mb-1">Examples</h4>
              <ul className="space-y-1">
                {command.examples.map((ex, i) => (
                  <li key={i}>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(ex)}
                      className="block w-full min-h-[44px] text-left font-mono text-sm text-surface-300 bg-surface-900 rounded-lg px-3 py-2.5 hover:bg-surface-700 transition-colors focus:outline-none focus:ring-2 focus:ring-accent/50"
                    >
                      {ex}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {command.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {command.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded-md bg-surface-700 text-surface-400 text-xs"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
          {command.related.length > 0 && (
            <div>
              <h4 className="text-xs font-medium text-surface-500 uppercase tracking-wider mb-1">Related</h4>
              <p className="text-sm text-surface-400 font-mono">{command.related.join(", ")}</p>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export const CommandCard = memo(CommandCardInner);
CommandCard.displayName = "CommandCard";

function CopyIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}
