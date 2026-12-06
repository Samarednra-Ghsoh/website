# AGENTS.md — samarendraghosh.com

This file provides instructions, context, and guardrails for AI coding agents working on **samarendraghosh.com**. Read `DESIGN.md` alongside this file before making any UI or layout changes.

---

## 1. Project Overview

**samarendraghosh.com** is the personal website and public notebook of **Samarendra Kishor Ghosh** (engineer and writer living in Kolkata, India, with his wife and daughter).

It is **not** a corporate agency site or marketing funnel. It is a fast, minimalist, typed-font personal hub focused on practical AI and real-world engineering.

### Branding & Metadata
- **Site Title / Navbar Brand:** `Samarendra Ghosh` (do not use `samarendraghosh.com` in the navbar).
- **HTML `<title>`:** `Samarendra Ghosh` on the homepage; `{Page or Article Title} | Samarendra Ghosh` on inner pages.

### Target Segments
All content serves three practical audiences:
1. **Individuals (`[productivity]`):** Everyday AI workflows, prompt patterns, and personal automation.
2. **Tech Teams (`[teams]`):** AI in the SDLC, engineering velocity, maintainability, and guardrails.
3. **Students & Builders (`[learn]`):** Structured, hands-on guides on AI foundations, data preparation, model fine-tuning, and agent harnesses.

---

## 2. Tech Stack & Conventions

- **Framework:** Next.js (App Router) with TypeScript (strict mode).
- **Styling:** Tailwind CSS.
- **Theming:** `next-themes` (`attribute="class"`, `defaultTheme="system"`, fallback to Light Mode).
- **Content engine:** `fumadocs-mdx` + `fumadocs-core` (headless) on Next.js App Router. Collections and Zod frontmatter live in `source.config.ts`. Do **not** use `contentlayer`, `next-mdx-remote`, or raw `@next/mdx`.
- **No `fumadocs-ui`:** Do **not** install or use `fumadocs-ui` anywhere. It must never override the typed-font layout. Render MDX only with our custom React/Tailwind components (`src/components/`).
- **Content files:** Local MDX in `content/writing/` and `content/learn/`; structured tool data in `content/tools/`.
- **Fonts:** `Geist Mono` (or `JetBrains Mono` / `IBM Plex Mono`) loaded via `next/font/google`.
- **Syntax highlighting:** Built-in Shiki pipeline from `fumadocs-mdx` (dark terminal code blocks). Do not add a separate `rehype-pretty-code` stack.

### Directory Structure
```text
src/
├── app/
│   ├── layout.tsx          # Root layout, monospace font, ThemeProvider, Header, Footer
│   ├── page.tsx            # Homepage (Intro, 3-Track Index, Latest Writing)
│   ├── writing/
│   │   ├── page.tsx        # Filterable writing index ([All], [productivity], [teams], [learn])
│   │   └── [slug]/page.tsx # Article page
│   ├── learn/
│   │   ├── page.tsx        # Numbered student modules (01–04)
│   │   └── [slug]/page.tsx # Module + sticky TOC + <- Previous / Next ->
│   ├── tools/page.tsx      # Personal stack (/uses) + filterable AI tools table
│   ├── projects/page.tsx   # Current & past products + open-source experiments
│   └── about/page.tsx      # Personal bio, products, stack, contact
├── components/             # Header, Footer, ThemeToggle, Tag, custom MDX component map
└── lib/                    # source helper, RSS generator (no Contentlayer / next-mdx-remote)
source.config.ts            # fumadocs-mdx collections + Zod schemas
content/
├── writing/                # *.mdx articles
├── learn/
│   ├── meta.json           # module order
│   ├── 01-foundations.mdx
│   ├── 02-data-prep.mdx
│   ├── 03-fine-tuning.mdx
│   └── 04-agent-harness.mdx
└── tools/                  # Structured tool data (JSON/MDX)
```

---

## 3. Content & Voice Rules (Strict)

When generating or editing copy for this site, agents **must** follow these rules:

- **Voice:** First-person (`I`, `my`), human, grounded, and direct. Avoid corporate buzzwords or "zero hype" clichés.
- **Canonical Bio (Source of Truth for Homepage & About):**
  > **Hi, I’m Samarendra.**
  >
  > I’m an engineer and writer. I work on Product at **APPSeCONNECT Corp**, where I help build **appse.ai**. Previously, I built **APPSeCONNECT** (an iPaaS platform), **SBOeConnect**, **B2BMage** on Magento Commerce, and **B2BWoo** on WooCommerce. I’ve been coding for 20 years, and for the last 5, I’ve focused on teaching and helping people understand and adopt AI tools.
  >
  > I love breaking down complex tech so it’s actually easy and enjoyable to learn. Away from the keyboard, I’m married to someone much cooler than me, dad to one daughter, and always up for travel with friends and family.
- **Accurate Product Framing:**
  - **Current:** Product at `APPSeCONNECT Corp`, helping build `appse.ai`.
  - **Previous:** Built `APPSeCONNECT` (an iPaaS platform), `SBOeConnect` (SAP Business One DI API + Magento), `NAVeConnect` (Microsoft Dynamics NAV SOAP + Magento), `B2BMage` on Magento Commerce, and `B2BWoo` on WooCommerce.
- **Domain Context:** ERP, B2B, and B2C integrations, enterprise automation, TypeScript, Fastify, Next.js, Ollama, and Obsidian.

### Collections (`source.config.ts`)

Define two typed MDX collections with Zod frontmatter validation. Do not invent a third docs collection or a Fumadocs docs tree.

#### 1. `writing` (`/writing`)

Required fields:
- `title` (string)
- `date` (`YYYY-MM-DD`)
- `description` (string)
- `tags` (array; each value one of `"productivity"` | `"teams"` | `"learn"`)

```yaml
---
title: "Building an Eval Harness for Coding Agents"
date: "2026-11-20"
description: "A practical guide to setting up a fast, local eval harness for coding agents."
tags: ["learn"]
---
```

Render tags in the UI as bracketed labels (`[learn]`). Do not use a singular `tag` or `summary` field.

#### 2. `learn` (`/learn`)

Ordered student modules `01-foundations` through `04-agent-harness`. Use `content/learn/meta.json` for ordering. Module pages must include `<- Previous` / `Next ->` navigation and a table of contents from `fumadocs-core` (automatic heading extraction). Render that TOC with our own sticky monospace sidebar on desktop — never `fumadocs-ui`.

---

## 4. UI & Engineering Guardrails

- **Follow `DESIGN.md` strictly:** Single-column (`max-w-[700px]`), monospace typography, `1px` hairlines, literal `---` dividers, bracketed tags (`[learn]`), and ASCII cues (`->`, `<- Back to writing`, `<- Previous` / `Next ->`).
- **Headless MDX only:** Map `fumadocs-mdx` output to custom React/Tailwind components. Never Fumadocs UI cards, docs sidebars, or callout themes.
- **No UI Bloat:** Do not add hero banners, stock photos, drop shadows, gradient backgrounds, colored pill badges, or heavy card grids.
- **Performance & Accessibility:** Keep client-side JavaScript minimal. Prefer React Server Components (RSC) by default; only use `'use client'` for `ThemeToggle` and lightweight filter tabs.
- **Semantic HTML:** Use proper `<header>`, `<main>`, `<article>`, `<nav>`, and `<footer>` landmarks with accessible contrast in both light and dark modes.

---

## 5. Agent Workflow & Verification

Before finishing any task:
1. Run type-checking: `npm run typecheck` (or `npx tsc --noEmit`).
2. Run linting: `npm run lint`.
3. Verify production build: `npm run build`.
4. Confirm both **Light Mode** (`#F8F7F4`) and **Dark Mode** (`#0D0D0D`) render cleanly with no hydration mismatches.
