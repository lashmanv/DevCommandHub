import Link from "next/link";
import { fetchCommands, getCategoriesForTool } from "@/lib/dataService";
import { TOOLS } from "@/lib/types";

const toolSlug = (tool: string) => tool.toLowerCase().replace(/\s+/g, "-");

export default async function HomePage() {
  const commands = await fetchCommands();

  return (
    <div className="p-4 sm:p-6 max-w-4xl w-full min-w-0">
      <h1 className="text-xl sm:text-2xl font-bold text-surface-100 mb-2">DevCommandHub</h1>
      <p className="text-surface-400 mb-6 sm:mb-8 text-sm sm:text-base">
        Searchable reference for Git, Docker, Kubernetes, AWS CLI, Azure CLI, and Linux commands.
      </p>
      <div className="grid gap-3 sm:gap-4 sm:grid-cols-2">
        <Link
          href="/quick-fixes"
          className="block min-h-[44px] p-4 rounded-xl border border-surface-700 bg-surface-800/50 hover:border-accent/50 hover:bg-surface-800 transition-colors focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 focus:ring-offset-surface-900"
        >
          <h2 className="font-semibold text-surface-100">Quick Fixes</h2>
          <p className="text-sm text-surface-400 mt-1">Common issues and step-by-step solutions</p>
        </Link>
        {TOOLS.map((tool) => {
          const slug = toolSlug(tool);
          const categories = getCategoriesForTool(commands, tool);
          const count = commands.filter((c) => c.tool === tool).length;
          return (
            <Link
              key={tool}
              href={`/tool/${slug}`}
              className="block min-h-[44px] p-4 rounded-xl border border-surface-700 bg-surface-800/50 hover:border-accent/50 hover:bg-surface-800 transition-colors focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 focus:ring-offset-surface-900"
            >
              <h2 className="font-semibold text-surface-100">{tool}</h2>
              <p className="text-sm text-surface-400 mt-1">
                {count} commands in {categories.length} categories
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
