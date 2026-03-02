"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Command } from "@/lib/types";

const CommandsContext = createContext<Command[]>([]);

export function CommandsProvider({
  commands,
  children,
}: {
  commands: Command[];
  children: ReactNode;
}) {
  return (
    <CommandsContext.Provider value={commands}>
      {children}
    </CommandsContext.Provider>
  );
}

export function useCommands(): Command[] {
  return useContext(CommandsContext);
}
