"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useSearch } from "@/hooks/useSearch";
import { useDebounce } from "@/hooks/useDebounce";

const DEBOUNCE_MS = 200;
const MAX_RESULTS = 15;

function toolSlug(tool: string) {
  return tool.toLowerCase().replace(/\s+/g, "-");
}

export function SearchBar() {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const router = useRouter();

  const debouncedQuery = useDebounce(query, DEBOUNCE_MS);
  const { results, commands } = useSearch(debouncedQuery);

  const displayResults = results.slice(0, MAX_RESULTS);
  const hasResults = displayResults.length > 0;

  const handleSelect = useCallback(
    (commandId: string, tool: string) => {
      router.push(`/tool/${toolSlug(tool)}?highlight=${commandId}`);
      setQuery("");
      setIsOpen(false);
      setHighlightedIndex(0);
      inputRef.current?.blur();
    },
    [router]
  );

  // Reset highlight when results change
  useEffect(() => {
    setHighlightedIndex(0);
  }, [debouncedQuery, displayResults.length]);

  // Keyboard: / focus, Escape close, arrows + Enter in dropdown
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "/" && !["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)) {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
        setHighlightedIndex(0);
        inputRef.current?.blur();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (!isOpen || !query.trim()) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setHighlightedIndex((i) => (i + 1) % displayResults.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setHighlightedIndex((i) => (i - 1 + displayResults.length) % displayResults.length);
      } else if (e.key === "Enter" && hasResults) {
        e.preventDefault();
        const item = displayResults[highlightedIndex];
        if (item) handleSelect(item.item.id, item.item.tool);
      }
    },
    [isOpen, query, displayResults, highlightedIndex, hasResults, handleSelect]
  );

  // Scroll highlighted item into view
  useEffect(() => {
    if (!listRef.current || highlightedIndex >= displayResults.length) return;
    const el = listRef.current.children[highlightedIndex] as HTMLElement;
    el?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [highlightedIndex, displayResults.length]);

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
    <div ref={containerRef} className="relative w-full max-w-2xl">
      <label htmlFor="global-search" className="sr-only">
        Search commands
      </label>
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" aria-hidden>
        <SearchIcon className="h-5 w-5" />
      </span>
      <input
        id="global-search"
        ref={inputRef}
        type="search"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setIsOpen(true);
        }}
        onFocus={() => query && setIsOpen(true)}
        onKeyDown={handleKeyDown}
        placeholder='Search commands (e.g. "git merge conflict") — press / to focus'
        className="min-h-[44px] w-full rounded-lg border border-surface-600 bg-surface-800 pl-10 pr-10 py-2.5 text-surface-100 placeholder-surface-500 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/50"
        aria-label="Search commands"
        aria-autocomplete="list"
        aria-controls={showDropdown ? "search-results" : undefined}
        aria-expanded={showDropdown}
        aria-activedescendant={showDropdown && hasResults ? `search-result-${highlightedIndex}` : undefined}
      />
      {query && (
        <button
          type="button"
          onClick={() => {
            setQuery("");
            setIsOpen(false);
            inputRef.current?.focus();
          }}
          className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-surface-400 hover:bg-surface-700 hover:text-surface-200 focus:outline-none focus:ring-2 focus:ring-accent/50"
          aria-label="Clear search"
        >
          <ClearIcon className="h-4 w-4" />
        </button>
      )}
      {showDropdown && (
        <div
          id="search-results"
          role="listbox"
          className="absolute top-full left-0 right-0 z-50 mt-1 max-h-[70vh] overflow-y-auto rounded-lg border border-surface-600 bg-surface-800 shadow-xl animate-fade-in"
        >
          {commands.length === 0 ? (
            <div className="p-4 text-surface-400 text-sm" role="status">
              Loading commands...
            </div>
          ) : displayResults.length === 0 ? (
            <div className="p-4 text-surface-400 text-sm" role="status">
              No commands found.
            </div>
          ) : (
            <ul ref={listRef} className="py-2">
              {displayResults.map((item, index) => (
                <li key={item.item.id} role="option" id={`search-result-${index}`} aria-selected={index === highlightedIndex}>
                  <button
                    type="button"
                    onClick={() => handleSelect(item.item.id, item.item.tool)}
                    onMouseEnter={() => setHighlightedIndex(index)}
                    className={`w-full px-4 py-3 text-left transition-colors min-h-[44px] flex flex-col gap-0.5 justify-center ${
                      index === highlightedIndex ? "bg-surface-700" : "hover:bg-surface-700"
                    }`}
                  >
                    <span className="font-mono text-sm text-accent">{item.item.command}</span>
                    <span className="text-xs text-surface-400 truncate">{item.item.description}</span>
                    <span className="text-xs text-surface-500">
                      {item.item.tool} · {item.item.category}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );
}

function ClearIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
