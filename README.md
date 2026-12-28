# Hariki

Personal site and CV. SvelteKit, prerendered to static files, hosted on Vercel. No database, no API.

## Develop

Needs Bun 1.5 and Node 24.

```sh
bun install
bun run dev      # http://localhost:5173
bun run lint     # lint:fix to repair
bun run check
bun run test
bun run build    # static files in build/
```

## Edit

| What | Where |
| --- | --- |
| Name, email, services | `src/lib/content/profile.ts` |
| Jobs (the climb and the CV) | `src/lib/content/career.ts` |
| Projects and their milestones | `src/lib/content/projects.ts` |
| Blog posts | `src/posts/*.md`, the file name is the URL |
| Animated demos | `src/lib/features/projects/demos/` |

A blog post starts with its details:

```md
---
title: How this site works
date: 2026-12-28
summary: One line for the list and for search results.
---
```

A new job also needs a point on the mountain, in `src/lib/features/journey/trail.ts`. The tests check that they match.

The previous Next.js version is on the `backup/nextjs-2022` branch.
