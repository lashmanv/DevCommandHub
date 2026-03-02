import type { Command } from "./types";

export async function getCommands(): Promise<Command[]> {
  const data = await import("@/data/commands.json");
  const json = (data as { default?: { commands: Command[] }; commands?: Command[] }).default ?? data;
  return (json.commands ?? []) as Command[];
}

export function getCommandsByTool(commands: Command[], tool: string): Command[] {
  return commands.filter((c) => c.tool === tool);
}

export function getCategoriesForTool(commands: Command[], tool: string): string[] {
  const cats = new Set(commands.filter((c) => c.tool === tool).map((c) => c.category));
  return Array.from(cats).sort();
}

export function getCommandById(commands: Command[], id: string): Command | undefined {
  return commands.find((c) => c.id === id);
}

export function getCommandsByCategory(commands: Command[], tool: string, category: string): Command[] {
  return commands.filter((c) => c.tool === tool && c.category === category);
}
