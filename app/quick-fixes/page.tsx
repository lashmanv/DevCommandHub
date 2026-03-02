import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { fetchQuickFixes } from "@/lib/dataService";

export default async function QuickFixesPage() {
  const fixes = await fetchQuickFixes();

  return (
    <div className="p-4 sm:p-6 max-w-4xl w-full min-w-0">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Quick Fixes" }]} />
      <h1 className="mt-4 text-xl sm:text-2xl font-bold text-surface-100 mb-2">Quick Fixes</h1>
      <p className="text-surface-400 mb-6 sm:mb-8 text-sm sm:text-base">
        Step-by-step solutions for common developer issues.
      </p>
      <ul className="space-y-3 sm:space-y-4" role="list">
        {fixes.map((fix) => (
          <li key={fix.id}>
            <Link
              href={`/quick-fixes/${fix.id}`}
              className="block min-h-[44px] p-4 rounded-xl border border-surface-700 bg-surface-800/50 hover:border-accent/50 hover:bg-surface-800 transition-colors focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 focus:ring-offset-surface-900"
            >
              <h2 className="font-semibold text-surface-100">{fix.title}</h2>
              <p className="text-sm text-surface-400 mt-1 line-clamp-2">{fix.problem}</p>
              <span className="inline-block mt-2 text-xs text-accent">{fix.tool}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
