import { fetchCommands } from "@/lib/dataService";

/**
 * GET /api/commands - List all commands.
 * Used by client search; replace with backend when ready.
 */
export async function GET() {
  const commands = await fetchCommands();
  return Response.json({ commands });
}
