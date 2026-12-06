# DESIGN.md — samarendraghosh.com Design System

## 1. Design Philosophy

**samarendraghosh.com** uses a **Typed Public Notebook** aesthetic—modeled after crisp developer notebooks and classic minimalist engineering sites. Every design decision prioritizes reading speed, typographic clarity, and zero visual distraction.

### Core Principles

* **Content First:** Text and code are the interface. No decorative graphics, stock imagery, or marketing banners.

* **Single-Column Focus:** One centered reading column (`680px–720px`) across the entire site.

* **Honest Primitives:** Use plain typography, hairline borders, bracketed tags, and ASCII cues instead of heavy cards, shadows, or rounded pill badges.

### Headless MDX Rendering

MDX from `fumadocs-mdx` is rendered **only** through a custom MDX component map that matches this typed-font system (Geist Mono, hairlines, bracketed tags, ASCII cues).

* Do **not** install or use `fumadocs-ui`. Do **not** use default Fumadocs UI cards, docs sidebars, or callout themes.

* Headings, paragraphs, lists, links, `---` dividers, and code blocks must look like the rest of the site, not a Fumadocs docs template.

## 2. Layout & Spacing

* **Max Content Width:** `700px` (`max-w-[700px] mx-auto px-6`).

* **Vertical Rhythm:** Generous vertical breathing room between sections (`my-10` to `my-12`).

* **Header & Footer Boundaries:** Full-width `1px` solid hairline borders (`border-b` on header, `border-t` on footer).

* **Section Dividers:** Literal monospace `---` in muted text color between major sections on the homepage and before the footer on articles.

## 3. Typography

* **Primary Font:** `Geist Mono` (fallbacks: `JetBrains Mono`, `IBM Plex Mono`, `ui-monospace`, `monospace`).

* **Hybrid Option (Long Tutorials):** Monospace for all UI, headings, navigation, dates, tags, and code; optional `Geist Sans` / `Inter` for 2,000+ word body copy on `/learn` if needed for reading comfort.

### Type Scale

| Role | Size | Weight | Line Height | Notes |
| ----- | ----- | ----- | ----- | ----- |
| **Site Title (Header)** | `16px` (`1rem`) | `700` (Bold) | `1.4` | `Samarendra Ghosh` |
| **Article H1** | `28px–32px` | `700` (Bold) | `1.25` | Tight tracking (`-0.02em`) |
| **Section H2** | `18px–20px` | `700` (Bold) | `1.35` | Numbered where helpful (`1. Define...`) |
| **Body Copy** | `15px–16px` | `400` (Regular) | `1.7` | Comfortable reading measure (~65–75 chars) |
| **Metadata / Dates / Tags** | `14px` (`0.875rem`) | `400` (Regular) | `1.5` | Muted text color |
| **Code Blocks** | `13.5px–14px` | `400` (Regular) | `1.6` | Syntax highlighted |

## 4. Color System (Dual Theme)

The site respects `prefers-color-scheme` automatically, defaults to **Light Mode** as the fallback, and provides a manual `[dark]` / `[light]` text toggle in the top-right header.

*Avoid pure `#000000` and `#FFFFFF` to prevent harsh contrast and halation on monospace text.*

### Light Mode (Paper Notebook — Default)

| Token | Hex | Usage |
| ----- | ----- | ----- |
| `--bg-primary` | `#F8F7F4` | Page background (warm off-white paper) |
| `--text-primary` | `#171717` | Headings, body copy, active links |
| `--text-muted` | `#666666` | Dates, tags, `---` dividers, secondary labels |
| `--border-hairline` | `#E5E5E5` | Header/footer `1px` borders, subtle table rules |
| `--code-bg` | `#161616` | Dark terminal code block background |
| `--code-text` | `#E5E5E5` | Default code block text |

### Dark Mode (Terminal)

| Token | Hex | Usage |
| ----- | ----- | ----- |
| `--bg-primary` | `#0D0D0D` | Page background (deep terminal charcoal) |
| `--text-primary` | `#E5E5E5` | Headings, body copy, active links |
| `--text-muted` | `#888888` | Dates, tags, `---` dividers, secondary labels |
| `--border-hairline` | `#262626` | Header/footer `1px` borders, subtle table rules |
| `--code-bg` | `#161616` | Code block background with `1px solid #262626` |
| `--code-text` | `#E5E5E5` | Default code block text |

## 5. UI Primitives & Micro-Patterns

* **Navigation Bar:**

  * Left: `Samarendra Ghosh` (bold). Do not use `samarendraghosh.com` as the navbar brand.

  * Right: `Writing` · `Learn` · `Tools` · `Projects` · `About` · `[dark]` (or `[light]`).

* **Browser `<title>` Pattern:**

  * Homepage: `Samarendra Ghosh`

  * Inner pages & articles: `{Page or Article Title} | Samarendra Ghosh`

* **Bracketed Tags:** Plain monospace text wrapped in square brackets—e.g., `[learn]`, `[productivity]`, `[teams]`—in muted text color. No background fill or border radius.

* **ASCII Directional Cues:**

  * Track index rows: `01 / Productivity  ->  Daily AI workflows & personal automation.`

  * Back navigation: `<- Back to writing` (muted text, hover darkens/brightens).

  * Learn module pagination: `<- Previous` / `Next ->`.

* **Inline Links:** Subtle `1px` underline with `underline-offset-4`.

* **Writing Index List:** Borderless rows aligned cleanly:

  ```text
  2026-11-20   Building an Eval Harness for Coding Agents   [learn]
  2026-11-05   How I Use AI for Daily Technical Writing     [productivity]
  ```

* **Code Blocks:** Shiki (via `fumadocs-mdx`) inside our dark terminal container: background `#161616`, `1px` subtle border (`--border-hairline` / `#262626` in dark), `rounded-md` (`6px`), `13.5px–14px` Geist Mono. Same terminal chrome in **Light and Dark**. Language label top-right in muted text. Horizontal scroll on overflow. No Fumadocs/Shiki default docs chrome.

* **Learn TOC (desktop):** Sticky table of contents from `fumadocs-core`, styled as plain monospace (muted headings, hairline, no card/sidebar kit) beside the `680px–720px` (`max-w-[700px]`) reading column.

* **Footer:**

  * Left: `© 2026 Samarendra Ghosh — Kolkata, India`

  * Right: `GitHub · LinkedIn · RSS · hello@samarendraghosh.com`

## 6. Page Blueprints

1. **Homepage (`/`):**

   * Hero intro opening straight with `Hi, I’m Samarendra.` (no duplicate name label above it, since `Samarendra Ghosh` is in the top-left header), followed by the 2-paragraph canonical bio covering APPSeCONNECT Corp, `appse.ai`, `APPSeCONNECT`, `SBOeConnect`, `B2BMage`, `B2BWoo`, 20 years coding / 5 years AI teaching, and personal note.

   * `---`

   * `What I Share Here` (3 numbered `->` rows linking to Productivity, Tech Teams, Learn AI).

   * `---`

   * `Latest Writing` (3–5 most recent posts in the date/title/tag format).

2. **Article Page (`/writing/[slug]`):**

   * `<- Back to writing`

   * Metadata row: `Published: Nov 20, 2026` (left) and `[learn]` (right).

   * Bold H1 title, body paragraphs, numbered H2 headings, dark terminal code blocks, and `---` before the footer.

3. **Writing Index (`/writing`):**

   * Inline text filters: `[All]` `[productivity]` `[teams]` `[learn]` above the full chronological list.

4. **Learn Hub (`/learn`):**

   * Four numbered modules (`01 Foundations`, `02 Data Prep`, `03 Fine-Tuning`, `04 Agent Harness`) with clear progression.

   * **Module pages (`/learn/[slug]`):** Desktop sticky Table of Contents from `fumadocs-core`, styled as plain monospace matching the `680px–720px` single-column aesthetic. Footer of the article: `<- Previous` / `Next ->`.

5. **Tools & Stack (`/tools`):**

   * Minimal monospace table (`Tool` | `Category` | `My Take`) plus a `/uses` summary of personal stack.

6. **Projects (`/projects`):**

   * Clean list of current (`appse.ai`) and previous products (`APPSeCONNECT`, `SBOeConnect`, `NAVeConnect`, `B2BMage`, `B2BWoo`), plus open-source AI experiments.

7. **About (`/about`):**

   * Single-column personal essay: canonical intro (Kolkata, wife, daughter, travel with friends and family), `Currently Working On`, `Previously Built`, `Why I Write Here`, `Tools I Reach For`, and `Say Hello`.

## 7. Anti-Patterns (Do Not Use)

* **No** full-screen hero banners or background images.

* **No** drop shadows (`box-shadow`), glassmorphism, or gradients.

* **No** colored pill badges or icon-heavy cards.

* **No** pop-up newsletter modals or intrusive banners.

* **No** `fumadocs-ui` (or any third-party docs chrome) site-wide.
