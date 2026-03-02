import type { Metadata } from "next";
import "./globals.css";
import { getCommands } from "@/lib/commands";
import { CommandsProvider } from "@/contexts/CommandsContext";
import { Sidebar } from "@/components/Sidebar";
import { SearchBar } from "@/components/SearchBar";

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
  const commands = await getCommands();
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-surface-950 text-surface-100 antialiased">
        <CommandsProvider commands={commands}>
          <div className="flex min-h-screen">
            <Sidebar />
            <main className="flex-1 flex flex-col min-w-0">
              <SearchBar />
              <div className="flex-1">{children}</div>
            </main>
          </div>
        </CommandsProvider>
      </body>
    </html>
  );
}
