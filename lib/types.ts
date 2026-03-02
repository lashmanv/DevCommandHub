export interface Command {
  id: string;
  tool: string;
  category: string;
  command: string;
  description: string;
  syntax: string;
  examples: string[];
  tags: string[];
  related: string[];
}

export interface QuickFix {
  id: string;
  title: string;
  problem: string;
  whyItHappens: string;
  steps: string[];
  relatedCommands: string[];
  tool: string;
}

export const TOOLS = [
  "Git",
  "Docker",
  "Kubernetes",
  "AWS CLI",
  "Azure CLI",
  "SSH",
  "Linux",
] as const;

export type ToolName = (typeof TOOLS)[number];
