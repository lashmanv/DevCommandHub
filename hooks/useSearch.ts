"use client";

import { useMemo } from "react";
import { useCommands } from "@/contexts/CommandsContext";
import { createSearchIndex } from "@/lib/search";

export function useSearch(query: string) {
  const commands = useCommands();
  const fuse = useMemo(() => (commands.length ? createSearchIndex(commands) : null), [commands]);

  const results = useMemo(() => {
    const q = query.trim();
    if (!q || !fuse) return [];
    return fuse.search(q);
  }, [query, fuse]);

  const isSearching = Boolean(query.trim() && commands.length > 0);

  return { results, isSearching, commands };
}
