# samarendraghosh.com

Personal site of Samarendra Ghosh. A typed public notebook: one reading column, Geist Mono, no decoration.

- **Design rules:** [DESIGN.md](DESIGN.md) is the source of truth.
- **Agent rules:** [AGENTS.md](AGENTS.md).

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · Tailwind CSS 4 · `fumadocs-mdx` + `fumadocs-core` (headless, no `fumadocs-ui`) · `next-themes`.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static build
npm run typecheck  # run after a build or dev start, which generate route types
npm run lint
```

## Where things live

| What | Where |
| --- | --- |
| Posts | `content/writing/*.md` (`title`, `date`, `description`, `tags`) |
| Learn modules | `content/learn/NN-name.md`, ordered by file name |
| Tools table | `content/tools/tools.json` |
| Projects | `content/projects/projects.json` |
| Bio (home + about) | `src/lib/profile.tsx` |
| Name, links, nav, tracks | `src/lib/site.ts` |
| Color tokens | `src/app/globals.css` |
| MDX component map | `src/components/mdx.tsx` |

Write content as `.md`. Use `.mdx` only when a page needs JSX or components.

Footer links for GitHub and LinkedIn appear once their URLs are set in `src/lib/site.ts`.
