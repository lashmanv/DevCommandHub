import { notFound } from "next/navigation";
import { fetchCommands, getCommandsByTool, getCategoriesForTool } from "@/lib/dataService";
import { TOOLS } from "@/lib/types";
import { Breadcrumb } from "@/components/Breadcrumb";
import { CategorySection } from "@/components/CategorySection";
import { ExpandCollapseAll } from "@/components/ExpandCollapseAll";
import { ToolPageClient } from "./ToolPageClient";

const toolSlug = (tool: string) => tool.toLowerCase().replace(/\s+/g, "-");
const slugToTool = (slug: string) => {
  const tool = TOOLS.find((t) => toolSlug(t) === slug);
  return tool ?? null;
};

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ highlight?: string; tag?: string; expand?: string }>;
}

export default async function ToolPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const { highlight: highlightId, tag, expand } = await searchParams;
  const tool = slugToTool(slug);
  if (!tool) notFound();

  const commands = await fetchCommands();
  const toolCommands = getCommandsByTool(commands, tool);
  const categories = getCategoriesForTool(commands, tool);

  const filteredByTag = tag
    ? toolCommands.filter((c) => c.tags.some((t) => t.toLowerCase() === tag.toLowerCase()))
    : toolCommands;

  const allTags = Array.from(new Set(toolCommands.flatMap((c) => c.tags))).sort();

  const byCategory = categories.map((cat) => ({
    category: cat,
    commands: filteredByTag.filter((c) => c.category === cat),
  })).filter((g) => g.commands.length > 0);

  return (
    <div className="p-4 sm:p-6 max-w-4xl w-full min-w-0">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: tool, href: `/tool/${slug}` },
        ]}
      />
      <ToolPageClient
        tool={tool}
        byCategory={byCategory}
        highlightId={highlightId ?? undefined}
        searchQuery=""
        tag={tag ?? undefined}
        allTags={allTags}
        defaultExpandAll={expand === "all"}
      />
    </div>
  );
}
