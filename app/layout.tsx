import type { Metadata } from "next";
import "./globals.css";
import { fetchCommands } from "@/lib/dataService";
import { CommandsProvider } from "@/contexts/CommandsContext";
import { AppShell } from "../components/AppShell";

export const metadata: Metadata = {
  title: "DevCommandHub - Developer Command Reference",
  description:
    "Searchable reference for Git, Docker, Kubernetes, AWS CLI, Azure CLI, and Linux commands.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const commands = await fetchCommands();
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-surface-950 text-surface-100 antialiased overflow-x-hidden">
        <CommandsProvider commands={commands}>
          <AppShell>{children}</AppShell>
        </CommandsProvider>
      </body>
    </html>
  );
}
