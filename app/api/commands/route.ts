import { getCommands } from "@/lib/commands";

export async function GET() {
  const commands = await getCommands();
  return Response.json({ commands });
}
