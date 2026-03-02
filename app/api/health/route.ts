/**
 * GET /api/health - Placeholder for backend health check.
 */
export async function GET() {
  return Response.json({ status: "ok", timestamp: new Date().toISOString() });
}
