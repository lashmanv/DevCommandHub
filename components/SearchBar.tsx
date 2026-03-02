"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useSearch } from "@/hooks/useSearch";

export function SearchBar() {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { results, commands } = useSearch(query);

  const toolSlug = (tool: string) => tool.toLowerCase().replace(/\s+/g, "-");

  const handleSelect = useCallback(
    (commandId: string, tool: string) => {
      const slug = toolSlug(tool);
      router.push(`/tool/${slug}?highlight=${commandId}`);
      setQuery("");
      setIsOpen(false);
      inputRef.current?.blur();
    },
    [router]
  );

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "/" && !["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)) {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
        inputRef.current?.blur();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const showDropdown = isOpen && query.trim().length > 0;

  return (
    <div ref={containerRef} className="sticky top-0 z-30 border-b border-surface-700 bg-surface-900/95 backdrop-blur supports-[backdrop-filter]:bg-surface-900/80">
      <div className="px-4 py-3">
        <div className="relative max-w-2xl">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none">
            <SearchIcon className="w-5 h-5" />
          </span>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => query && setIsOpen(true)}
            placeholder='Search commands (e.g. "git merge conflict") — press / to focus'
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-surface-800 border border-surface-600 text-surface-100 placeholder-surface-500 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors"
            aria-label="Search commands"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setIsOpen(false);
                inputRef.current?.focus();
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-200 p-1 rounded"
              aria-label="Clear search"
            >
              <ClearIcon className="w-4 h-4" />
            </button>
          )}
          {showDropdown && (
            <div className="absolute top-full left-0 right-0 mt-1 rounded-lg border border-surface-600 bg-surface-800 shadow-xl max-h-[70vh] overflow-y-auto animate-fade-in">
              {commands.length === 0 ? (
                <div className="p-4 text-surface-400 text-sm">Loading commands...</div>
              ) : results.length === 0 ? (
                <div className="p-4 text-surface-400 text-sm">No commands found.</div>
              ) : (
                <ul className="py-2">
                  {results.slice(0, 15).map((item) => (
                    <li key={item.item.id}>
                      <button
                        type="button"
                        onClick={() => handleSelect(item.item.id, item.item.tool)}
                        className="w-full text-left px-4 py-2.5 hover:bg-surface-700 flex flex-col gap-0.5 transition-colors"
                      >
                        <span className="font-mono text-sm text-accent">{item.item.command}</span>
                        <span className="text-xs text-surface-400 truncate">{item.item.description}</span>
                        <span className="text-xs text-surface-500">{item.item.tool} · {item.item.category}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );
}

function ClearIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
