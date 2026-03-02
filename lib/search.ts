import Fuse from "fuse.js";
import type { Command } from "./types";

const searchKeys: (keyof Command)[] = [
  "command",
  "description",
  "category",
  "syntax",
  "tags",
  "tool",
];

export function createSearchIndex(commands: Command[]) {
  return new Fuse(commands, {
    keys: searchKeys,
    threshold: 0.3,
    includeScore: true,
  });
}

export function highlightMatches(text: string, query: string): string {
  if (!query.trim()) return text;
  const terms = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  let result = text;
  for (const term of terms) {
    const re = new RegExp(`(${escapeRegex(term)})`, "gi");
    result = result.replace(re, "<mark class=\"highlight-match\">$1</mark>");
  }
  return result;
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
