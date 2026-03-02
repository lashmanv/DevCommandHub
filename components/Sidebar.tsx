"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TOOLS } from "@/lib/types";

const toolSlug = (tool: string) => tool.toLowerCase().replace(/\s+/g, "-");

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-56 shrink-0 border-r border-surface-700 bg-surface-900/50 flex flex-col">
      <div className="p-4 border-b border-surface-700">
        <Link href="/" className="font-semibold text-lg text-surface-100 hover:text-accent transition-colors">
          DevCommandHub
        </Link>
      </div>
      <nav className="flex-1 overflow-y-auto p-3">
        <ul className="space-y-0.5">
          <li>
            <Link
              href="/quick-fixes"
              className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                pathname === "/quick-fixes"
                  ? "bg-accent-muted text-accent font-medium"
                  : "text-surface-300 hover:bg-surface-800 hover:text-surface-100"
              }`}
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
                  className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                    isActive
                      ? "bg-accent-muted text-accent font-medium"
                      : "text-surface-300 hover:bg-surface-800 hover:text-surface-100"
                  }`}
                >
                  {tool}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
