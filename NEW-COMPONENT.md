# NEW-COMPONENT.md — MelonUI Authoring Prompt

Copy and paste the prompt block below into **any AI coding agent** (Claude, Gemini, Cursor, Codex, etc.) working inside this repository. Fill in the `<<...>>` placeholders first.

---

## Copy-Paste Agent Prompt

```text
You are adding a new reusable, production-ready component to **MelonUI** (hosted at https://melonui.pages.dev, repo https://github.com/administrakt0r/melonui).

### Component to Create
- Type: <<animated-component | block | dashboard>>
- Category: <<e.g. cards, disclosure, buttons, hero, pricing, bento, footer>>
- Name / Title: <<e.g. Command Status Pill>>
- Slug (kebab-case): <<e.g. command-status-pill>>
- What it does: <<1-3 concise sentences describing layout, interactivity, props, and aesthetic>>

### Non-Negotiable Rules
1. **100% MelonUI branding:** Never mention any other UI library brand, upstream domain, or analytics script. All install commands use `https://melonui.pages.dev/r/<slug>.json` (or `@melonui/<slug>`), and all generated target paths live under `components/melonui/`.
2. **Self-contained source files:** Every file emitted to the shadcn registry (`original.tsx`, `base.tsx`, or block `index.tsx`) MUST be completely self-contained (do NOT `export ... from './original'` inside `base.tsx`, because `shadcn add` downloads only that single file). Only import from `react`, `@/lib/utils`, installed npm packages already in `package.json`, or standard shadcn primitives under `@/components/ui/*`.
3. **Reusable API:** Export a typed `<PascalCase>Props` interface with sensible default prop values so the component renders cleanly with zero props AND is easy to customize.
4. **Styling & Accessibility:**
   - Use Tailwind CSS v4 classes.
   - Support both **light and dark** themes cleanly (`dark:` classes for `original.tsx` / blocks; semantic tokens `bg-card`, `text-card-foreground`, `border-border`, `bg-primary`, `text-muted-foreground` for `base.tsx`).
   - Add `'use client';` at the top if using React hooks or event handlers.
   - Use semantic HTML (`<button type="button">`, `aria-expanded`, `aria-label`, keyboard-friendly focus states).
   - Never use dead external image URLs. Use crisp inline SVG, Lucide icons, or local assets under `/media/`.
5. **Mark as NEW so badges appear automatically:** Set BOTH `isNew: true` and `publishedAt: 'YYYY-MM-DD'` (today's date) in the MDX frontmatter.
   - This automatically surfaces the item in **Latest Components** at the top of `/home` (and **Hero Components** if `category: hero`), shows the green **New** badge on its card, AND marks its parent section + category row in the left sidebar.

### Exact File Structure

#### Option A — Animated Component (`type: animated-component`)
1. `src/data/contents/registry/<slug>.mdx`
   ```yaml
   ---
   title: <Human Title>
   slug: <slug>
   category: <existing-or-new-lowercase-category>
   description: >-
     <Clear 1-2 sentence description>
   image: '/previews/generated/animated/<slug>.webp'
   video: ''
   featured: true
   featuredOrder: 1
   isNew: true
   publishedAt: 'YYYY-MM-DD'
   componentNumber: <next integer>
   dependencies:
     - lucide-react
     # add 'motion' or other npm packages actually imported
   install:
     - 'npx shadcn@latest add https://melonui.pages.dev/r/<slug>.json'
   installBase:
     - 'npx shadcn@latest add https://melonui.pages.dev/r/<slug>-base.json'
   ---

   # <Human Title>

   <Short usage notes.>
   ```
2. `src/data/contents/animated-components/<slug>/original.tsx` — styled component (named export `<PascalCase>`)
3. `src/data/contents/animated-components/<slug>/base.tsx` — self-contained semantic-token theme-ready variant (named export `<PascalCase>`)
4. `src/data/contents/animated-components/<slug>/demo-original.tsx` — `export default function <PascalCase>Demo()` wrapping `<PascalCase />` in a nicely padded centered container
5. `src/data/contents/animated-components/<slug>/demo-base.tsx` — `export default function <PascalCase>BaseDemo()` wrapping the base variant

#### Option B — UI Block (`type: block`, including `category: hero`)
1. `src/data/contents/blocks/<category>/<slug>/<slug>.mdx`
   ```yaml
   ---
   title: <Human Title>
   slug: <slug>
   category: <category>
   description: >-
     <Clear 1-2 sentence description>
   image: '/previews/generated/blocks/<slug>.webp'
   video: ''
   isNew: true
   localRegistry: true
   publishedAt: 'YYYY-MM-DD'
   componentNumber: <next integer>
   dependencies:
     - lucide-react
   install:
     - 'npx shadcn@latest add https://melonui.pages.dev/r/<slug>.json'
   ---
   ```
   (`localRegistry: true` or `isNew: true` tells `scripts/generate-shadcn-registry.ts` to automatically emit `public/r/<slug>.json` as an installable `registry:block`!)
2. `src/data/contents/blocks/<category>/<slug>/index.tsx` — self-contained block (both named export AND `export default`)
3. `src/data/contents/blocks/<category>/<slug>/demo.tsx` — `export default function <PascalCase>Demo()` rendering the block

### Required Verification Steps (Run ALL of These — Do Not Skip)
1. **Run unit tests:**
   ```bash
   bun test scripts/melonui-transform.test.ts scripts/generate-shadcn-registry.test.ts
   ```
2. **Run full build (regenerates sitemap, MCP catalog, OG images, ops manifest, registry JSONs, TypeScript check, Vite build):**
   ```bash
   bun run build
   ```
3. **Capture the real WebP preview screenshot (using headless Chrome):**
   ```bash
   bun run generate:previews
   ```
   Verify `public/previews/generated/<animated|blocks|dashboards>/<slug>.webp` exists and visually inspect it (ensure it is NOT blank or cropped poorly).
4. **Rebuild once more so the new WebP is copied into `dist/`:**
   ```bash
   bun run build
   ```
5. **Run ESLint on your created/modified files:**
   ```bash
   bun run eslint <paths-you-touched>
   ```
6. **Verify the generated registry JSON:**
   - Check `public/r/<slug>.json` parses as valid JSON, has non-empty `files`, targets `components/melonui/<slug>.tsx`, and lists every external npm dependency in `dependencies`.
   - Confirm zero occurrences of forbidden/upstream names or broken external URLs in your new files.
7. **Deploy & verify live (when asked to publish):**
   - Commit and push to `main` on `https://github.com/administrakt0r/melonui`.
   - Run `wrangler pages deploy dist --project-name=melonui --branch=main`.
   - Verify in a real headless browser (NOT just `curl`!) that:
     - `https://melonui.pages.dev/home` loads with zero console/CSP errors and shows the new component under **Latest Components** (and **Hero Components** if it is a hero) with its green **New** badge and real screenshot.
     - The left sidebar shows the green **New** badge on the parent group and category.
     - `https://melonui.pages.dev/r/<slug>.json` returns `HTTP 200` JSON with CORS `*`.
     - If you created a new external asset domain (e.g., font CDN), verify `public/_headers` CSP allows it or Vite won't crash!
```

---

## Quick Reference: How `isNew` Badges Work

| Surface | Automatic Behavior when `isNew: true` in MDX |
|---|---|
| `/home` → **Latest Components** | Displayed first at the top of `/home`, sorted newest `publishedAt` first, with green `New` badge |
| `/home` → **Hero Components** | Any block with `category: hero` appears in the second row on `/home` (`isNew` heroes sorted first) |
| Component / Block / Dashboard cards | Green `New` badge rendered via `src/components/ui/new-badge.tsx` |
| Left sidebar (`app-sidebar.tsx`) | Green `New` badge on parent group (`Animated`, `Blocks`, `Dashboards`) AND on the specific category row |
| Registry (`public/r/<slug>.json`) | Animated components auto-build original + base variants; local blocks with `isNew: true` or `localRegistry: true` auto-build into `public/r/<slug>.json` |

When an older component should no longer show as **New**, simply change `isNew: true` → `isNew: false` in its MDX frontmatter and rebuild/deploy.
