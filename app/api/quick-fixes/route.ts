import { fetchQuickFixes } from "@/lib/dataService";

/**
 * GET /api/quick-fixes - List quick fixes.
 * Placeholder for future backend integration.
 */
export async function GET() {
  const fixes = await fetchQuickFixes();
  return Response.json({ fixes });
}
