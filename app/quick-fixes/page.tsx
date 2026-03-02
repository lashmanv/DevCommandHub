import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";

interface QuickFix {
  id: string;
  title: string;
  tool: string;
  problem: string;
  whyItHappens: string;
  steps: string[];
  relatedCommands: string[];
}

async function getQuickFixes(): Promise<QuickFix[]> {
  const data = await import("@/data/quick-fixes.json");
  return data.fixes as QuickFix[];
}

export default async function QuickFixesPage() {
  const fixes = await getQuickFixes();

  return (
    <div className="p-6 max-w-4xl">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Quick Fixes" }]} />
      <h1 className="mt-4 text-2xl font-bold text-surface-100 mb-2">Quick Fixes</h1>
      <p className="text-surface-400 mb-8">
        Step-by-step solutions for common developer issues.
      </p>
      <ul className="space-y-4">
        {fixes.map((fix) => (
          <li key={fix.id}>
            <Link
              href={`/quick-fixes/${fix.id}`}
              className="block p-4 rounded-xl border border-surface-700 bg-surface-800/50 hover:border-accent/50 hover:bg-surface-800 transition-colors"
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
