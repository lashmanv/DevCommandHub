"use client";

import { useState, useCallback } from "react";
import { Sidebar } from "@/components/Sidebar";
import { SearchBar } from "@/components/SearchBar";

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  return (
    <div className="flex min-h-screen min-w-0">
      {/* Overlay when drawer is open (mobile only) */}
      <button
        type="button"
        aria-label="Close menu"
        aria-expanded={drawerOpen}
        onClick={closeDrawer}
        className={`fixed inset-0 z-40 bg-surface-950/80 backdrop-blur-sm transition-opacity duration-200 lg:hidden ${
          drawerOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />
      <Sidebar open={drawerOpen} onClose={closeDrawer} />
      <div className="flex-1 flex flex-col min-w-0 w-full">
        <header className="sticky top-0 z-30 flex min-h-[44px] sm:min-h-[52px] items-center gap-3 border-b border-surface-700 bg-surface-900/95 backdrop-blur supports-[backdrop-filter]:bg-surface-900/80 px-3 sm:px-4">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-surface-400 hover:bg-surface-800 hover:text-surface-100 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 focus:ring-offset-surface-900 lg:hidden"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
          >
            <HamburgerIcon className="h-6 w-6" />
          </button>
          <div className="flex-1 min-w-0">
            <SearchBar />
          </div>
        </header>
        <main className="flex-1 flex flex-col min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}

function HamburgerIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}
