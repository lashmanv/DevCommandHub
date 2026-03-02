# DevCommandHub

A searchable developer command reference web app for **Git**, **Docker**, **Kubernetes**, **AWS CLI**, **Azure CLI**, and **Linux** (bash).

## Features

- **Global search** – Fuzzy search (Fuse.js) with instant results; search e.g. "git merge conflict" to jump to the right tool and command
- **Sidebar navigation** – Browse by tool (Git, Docker, Kubernetes, AWS CLI, Azure CLI, Linux)
- **Command pages** – Commands grouped by category with syntax, examples, tags, and related commands
- **Quick Fixes** – Step-by-step guides for: Git merge conflict, Docker container not starting, Kubernetes CrashLoopBackOff, AWS access denied, Azure login issue
- **Dark mode** (default), sticky search bar, collapsible sections, copy-to-clipboard, **/** to focus search, breadcrumbs, tag filtering support

## Tech Stack

- **Frontend:** Next.js 14 (App Router), React, TypeScript
- **Styling:** Tailwind CSS
- **Search:** Fuse.js (fuzzy search)
- **Data:** Static JSON (`data/commands.json`, `data/quick-fixes.json`)

## Project Structure

```
DevCommandHub/
├── app/
│   ├── layout.tsx          # Root layout (sidebar + search bar)
│   ├── page.tsx            # Home (tool list + quick fixes link)
│   ├── globals.css
│   ├── quick-fixes/
│   │   ├── page.tsx        # Quick fixes index
│   │   └── [id]/page.tsx   # Single quick fix (e.g. git-merge-conflict)
│   └── tool/
│       └── [slug]/         # Tool page (e.g. git, docker)
│           ├── page.tsx
│           └── ToolPageClient.tsx
├── components/
│   ├── Sidebar.tsx
│   ├── SearchBar.tsx
│   ├── CommandCard.tsx
│   ├── CategorySection.tsx
│   ├── Breadcrumb.tsx
│   └── ExpandCollapseAll.tsx
├── hooks/
│   └── useSearch.ts        # Fuse.js search + command loading
├── lib/
│   ├── types.ts
│   ├── commands.ts         # Data helpers
│   └── search.ts          # Fuse index + highlight helper
├── data/
│   ├── commands.json      # All commands (Git, Docker, K8s, AWS, Azure, Linux)
│   └── quick-fixes.json   # Quick fix articles
├── tailwind.config.ts
├── next.config.js
└── package.json
```

## Run Locally

1. **Install dependencies**

   ```bash
   cd DevCommandHub
   npm install
   ```

2. **Start the dev server**

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000).

## Build for Production

```bash
npm run build
npm start
```

## Usage

- **Search:** Use the search bar (or press **/**) and type e.g. "git merge", "docker logs", "kubectl get pods". Selecting a result opens the tool page and scrolls to that command with matches highlighted.
- **Sidebar:** Click a tool to see all commands grouped by category. Use **Expand all** / **Collapse all** to open or close every command card.
- **Command card:** Click to expand/collapse; use the copy icon to copy the command. Examples are copyable too.
- **Quick Fixes:** Open from the sidebar or home to read problem → why it happens → step-by-step fix → related commands.

## Seed Data

- **commands.json** – Hundreds of commands across the six tools with `id`, `tool`, `category`, `command`, `description`, `syntax`, `examples`, `tags`, `related`.
- **quick-fixes.json** – Five quick fixes (Git merge conflict, Docker container not starting, Kubernetes CrashLoopBackOff, AWS access denied, Azure login).

You can extend both JSON files to add more commands or quick fixes.

## License

MIT.
