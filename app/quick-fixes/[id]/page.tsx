import { notFound } from "next/navigation";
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

async function getQuickFix(id: string): Promise<QuickFix | null> {
  const data = await import("@/data/quick-fixes.json");
  const fixes = data.fixes as QuickFix[];
  return fixes.find((f) => f.id === id) ?? null;
}

export default async function QuickFixPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const fix = await getQuickFix(id);
  if (!fix) notFound();

  const toolSlug = fix.tool.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="p-6 max-w-4xl">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Quick Fixes", href: "/quick-fixes" },
          { label: fix.title },
        ]}
      />
      <div className="mt-4">
        <span className="text-sm text-accent font-medium">{fix.tool}</span>
        <h1 className="text-2xl font-bold text-surface-100 mt-1">{fix.title}</h1>
      </div>

      <section className="mt-8 space-y-6">
        <div>
          <h2 className="text-sm font-semibold text-surface-300 uppercase tracking-wider mb-2">Problem</h2>
          <p className="text-surface-400">{fix.problem}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-surface-300 uppercase tracking-wider mb-2">Why it happens</h2>
          <p className="text-surface-400">{fix.whyItHappens}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-surface-300 uppercase tracking-wider mb-2">Step-by-step fix</h2>
          <ol className="list-decimal list-inside space-y-2 text-surface-400">
            {fix.steps.map((step, i) => (
              <li key={i} className="pl-2">{step}</li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-surface-300 uppercase tracking-wider mb-2">Related commands</h2>
          <p className="text-surface-400 font-mono text-sm">
            {fix.relatedCommands.join(" · ")}
          </p>
          <Link
            href={`/tool/${toolSlug}`}
            className="inline-block mt-2 text-sm text-accent hover:underline"
          >
            View all {fix.tool} commands →
          </Link>
        </div>
      </section>
    </div>
  );
}
