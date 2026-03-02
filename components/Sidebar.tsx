"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TOOLS } from "@/lib/types";

const toolSlug = (tool: string) => tool.toLowerCase().replace(/\s+/g, "-");

interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
}

export function Sidebar({ open = false, onClose }: SidebarProps) {
  const pathname = usePathname();

  const linkClass = (isActive: boolean) =>
    `block min-h-[44px] min-w-[44px] px-3 py-3 rounded-lg text-sm transition-colors flex items-center ${
      isActive
        ? "bg-accent-muted text-accent font-medium"
        : "text-surface-300 hover:bg-surface-800 hover:text-surface-100"
    }`;

  const nav = (
    <>
      <div className="p-4 border-b border-surface-700">
        <Link
          href="/"
          onClick={onClose}
          className="font-semibold text-lg text-surface-100 hover:text-accent transition-colors focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 focus:ring-offset-surface-900 rounded"
        >
          DevCommandHub
        </Link>
      </div>
      <nav className="flex-1 overflow-y-auto p-3" aria-label="Main navigation">
        <ul className="space-y-0.5">
          <li>
            <Link
              href="/quick-fixes"
              onClick={onClose}
              className={linkClass(pathname === "/quick-fixes")}
            >
              Quick Fixes
            </Link>
          </li>
          {TOOLS.map((tool) => {
            const slug = toolSlug(tool);
            const href = `/tool/${slug}`;
            const isActive = pathname.startsWith(href) || pathname === href;
            return (
              <li key={tool}>
                <Link
                  href={href}
                  onClick={onClose}
                  className={linkClass(isActive)}
                >
                  {tool}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );

  return (
    <>
      {/* Desktop: always-visible sidebar */}
      <aside
        className="hidden lg:flex lg:w-56 lg:shrink-0 lg:flex-col lg:border-r lg:border-surface-700 lg:bg-surface-900/50"
        aria-label="Sidebar"
      >
        {nav}
      </aside>
      {/* Mobile: drawer */}
      <aside
        role="dialog"
        aria-label="Main menu"
        aria-modal="true"
        className={`fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] flex flex-col border-r border-surface-700 bg-surface-900 shadow-xl transition-transform duration-200 ease-out lg:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {nav}
      </aside>
    </>
  );
}
