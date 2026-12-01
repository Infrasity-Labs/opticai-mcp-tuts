# Optic Tutorials

Step-by-step tutorials for using Optic from Claude over MCP (GEO tools only). Next.js 16 · Fumadocs MDX · Tailwind v4 · Geist. Same colour tokens as `../product-repo-docs`.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # also validates every tutorial's category, tools and <Related> slugs
```

## Layout

- `content/docs/*.mdx`: one flat file per tutorial. URL is `/<filename>`.
- `src/lib/categories.ts`: hub filters (frontmatter `category` must match a key).
- `src/lib/tools.ts`: the 22 GEO MCP tools with their read/live/write type (frontmatter `tools` must come from here).
- `src/components/chat.tsx`: `<Chat>`, `<Ask>`, `<Reply tools={[...]}>` render a Claude conversation instead of screenshots.

## Writing a tutorial

```mdx
---
title: How to ... Using Optic MCP
description: One sentence.
category: visibility
order: 4
time: "6 min"
tools:
  - get_geo_dashboard
---
```

Components: `Chat/Ask/Reply`, `Stats`, `TryAsking`, `Related`, `Callout`, `Steps`, `Tabs`, `Accordions`, `Cards`. H2s are numbered automatically. All numbers in `<Chat>` are illustrative (fictional "Acme Cloud"); the footer says so.

Set `NEXT_PUBLIC_DOCS_URL` to show an "MCP docs" link in the header.
