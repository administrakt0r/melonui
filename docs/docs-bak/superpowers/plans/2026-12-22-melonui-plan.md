# MelonUI Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build, rebrand, verify, publish to GitHub (`administrakt0r/melonui`), and deploy to Cloudflare Pages (`https://melonui.pages.dev`) a single self-contained **MelonUI** component library and shadcn registry forked from `WatermelonCorp/watermelon-platform` and `WatermelonCorp/watermellon-registry`.

**Architecture:** One standalone git repository (`administrakt0r/melonui`) containing the React/Vite browsing site and vendored raw registry payloads (`vendor/upstream-registry/r/*.json`). A repeatable transform helper (`scripts/melonui-transform.ts`) rewrites URLs, install paths (`components/watermelon-ui` → `components/melonui`), and brand strings during registry generation so `scripts/sync-upstream.ts` can refresh raw snapshots anytime without losing MelonUI customization. Output is pure static Cloudflare Pages (`dist/` with `_headers`, `_redirects`, `/r/*.json`, `/registry.json`, `sitemap.xml`, `robots.txt`) served on `https://melonui.pages.dev` with no `*.workers.dev` subdomain.

**Tech Stack:** React 19, TypeScript, Vite, Tailwind CSS 4, Motion, React Router, Bun (or Node/`tsx` if preferred — verify Bun install first), Cloudflare Pages (`wrangler pages deploy`), GitHub CLI (`gh`).

**Spec:** [2026-12-22-melonui-design.md](file:///home/q/Desktop/githubz/webz/melonui/docs/superpowers/specs/2026-12-22-melonui-design.md)

## Global Constraints

- Single public repository: `https://github.com/administrakt0r/melonui`.
- Hosting & canonical domain: `https://melonui.pages.dev` (Cloudflare Pages project `melonui`), **no** `*.workers.dev` deployment and **no** MCP Worker deployment.
- Exclude `WatermelonCorp/watermelonHQ` (unlicensed).
- Zero visible Watermelon mentions in UI, footer, docs, metadata, SEO, OG images, or component install paths — everything uses **MelonUI** / `melonui` / `components/melonui/...`.
- Retain the original MIT copyright & permission notice inside `LICENSE` (MIT legal requirement).
- Search indexing enabled: `index, follow`, canonical URLs pointing to `https://melonui.pages.dev`, valid `robots.txt` and `sitemap.xml`.
- Cloudflare Pages Free limits: ≤20,000 files total, ≤25 MiB per file.
- Zero runtime or build-time dependency on `*.watermelon.sh` or `raw.githubusercontent.com/WatermelonCorp/...`.
- Zero upstream telemetry/ads/verification files (`analytics.js`, GA4, Clarity, PostHog, `ads.txt`, IndexNow key file).
- All `/r/*.json` and `/registry.json` responses served with `Access-Control-Allow-Origin: *`.

## Review Focus

- **Broken JSON or corrupted imports after `watermelon-ui` → `melonui` rewrite:** Naive string replacement across escaped JSON payloads could break keys, SVG paths, URLs, or valid JS identifiers; `scripts/melonui-transform.test.ts` and full registry validation across all 1,084+ items must verify valid JSON and intact import syntax.
- **Hidden WatermelonCorp runtime media URLs:** Component previews, avatars, videos, or CSS fonts might still fetch from `watermelon.sh` / `cdn.watermelon.sh` / upstream raw GitHub URLs at runtime; audit must grep and mirror or replace every hit.
- **Cloudflare Pages SPA fallback masking missing `/r/*.json` files:** Without careful handling, `GET /r/nonexistent.json` on Pages can return `200 OK` HTML (`index.html`), causing `shadcn` CLI to throw cryptic JSON parse errors instead of a clean 404; verify live response codes for both valid and missing `/r/*.json`.
- **Residual `watermelon` leaks in generated outputs:** `dist/`, `public/r/*.json`, `public/registry.json`, `sitemap.xml`, `llms.txt`, `openapi.json`, `robots.txt`, and `site.webmanifest` must all pass a strict leak check.
- **Broken internal links, missing previews, or oversized files (>25 MiB):** Check `dist/` file count, max file size, and browser-level preview rendering before deploying.

---

### Task 1: Bootstrap Repository & Vendor Upstream Registry

**Files:**
- Preserve: `docs/superpowers/specs/2026-12-22-melonui-design.md`, `docs/superpowers/plans/2026-12-22-melonui-plan.md`
- Populate: repository root from `WatermelonCorp/watermelon-platform` (shallow clone, fresh git history)
- Create: `vendor/upstream-registry/r/*.json` (snapshot of `WatermelonCorp/watermellon-registry/public/r/`)
- Create: `vendor/upstream-registry/registry.json` (if present upstream)

**Interfaces:**
- Produces: Clean workspace git repo initialized on `main`, `vendor/upstream-registry/r/` containing all 1,084 raw upstream JSON files, working package runner (`bun` installed in user space if compatible, else documented Node/`tsx` fallback).

- [ ] **Step 1: Move `docs/` aside briefly, shallow-clone `watermelon-platform` into workspace (excluding its `.git`), initialize fresh git repo, restore `docs/`, and keep MIT `LICENSE`.**
- [ ] **Step 2: Shallow-clone `WatermelonCorp/watermellon-registry` into a scratch directory under `/home/q/.gemini/antigravity-cli/brain/.../scratch/`, copy `public/r/*` into `vendor/upstream-registry/r/` and `registry.json` into `vendor/upstream-registry/registry.json` (record exact file count & total size).**
- [ ] **Step 3: Check `bun` installation (install via official script if safe or verify `pnpm`/`npm` + `tsx`), install dependencies, and verify dev/build prerequisites.**
- [ ] **Step 4: Audit runtime asset URLs across `src/`, `public/`, and `vendor/upstream-registry/` for any `watermelon.sh`, `cdn.watermelon`, `raw.githubusercontent.com/WatermelonCorp`, or other WatermelonCorp hosts; mirror any needed preview media into `public/` and check that no file exceeds 25 MiB.**
- [ ] **Step 5: Commit baseline snapshot (`chore: import upstream base and vendor registry payloads`).**

---

### Task 2: Build Repeatable MelonUI Transform & Registry Pipeline

**Files:**
- Create: `scripts/melonui-transform.ts`
- Create: `scripts/melonui-transform.test.ts`
- Modify: `scripts/generate-shadcn-registry.ts`
- Create: `scripts/sync-upstream.ts`

**Interfaces:**
- Produces:
  - `transformRegistryText(input: string): string` — rewrites `ui.watermelon.sh`, `registry.watermelon.sh`, `watermelon.sh` → `melonui.pages.dev`, `WatermelonCorp/watermelon-platform` & `WatermelonCorp/watermellon-registry` → `administrakt0r/melonui`, `components/watermelon-ui` → `components/melonui`, and brand text `Watermelon UI` / `WatermelonUI` / `watermelon-ui` → `MelonUI` / `melonui` safely without corrupting unrelated words or JSON escaping.
  - `transformRegistryItem(item: Record<string, unknown>): Record<string, unknown>` — applies field-aware JSON rewriting (name/title/description/registryDependencies/file paths/content) and validates output structure.
  - `scripts/generate-shadcn-registry.ts` reads upstream dashboard/block/template items from `vendor/upstream-registry/r/` instead of fetching GitHub (zero network dependency).
  - `scripts/sync-upstream.ts` manually refreshes `vendor/upstream-registry/` from GitHub when invoked by the user and re-runs `generate-shadcn-registry.ts`.

- [ ] **Step 1: Write unit tests in `scripts/melonui-transform.test.ts` covering:**
  - `registryDependencies` URL rewriting (`https://registry.watermelon.sh/r/foo.json` → `https://melonui.pages.dev/r/foo.json`)
  - Target install path rewriting (`components/watermelon-ui/btn.tsx` → `components/melonui/btn.tsx`)
  - Relative/alias imports inside `content` (`@/components/watermelon-ui/foo` → `@/components/melonui/foo`)
  - Valid JSON preservation with escaped quotes/newlines inside `content`
  - Unrelated fruit/word safety and idempotency (`transform(transform(x)) === transform(x)`)
- [ ] **Step 2: Run test to verify it fails before implementation.**
- [ ] **Step 3: Implement `scripts/melonui-transform.ts` and update `scripts/generate-shadcn-registry.ts` to read from `vendor/upstream-registry/r/` and pass every item (local and vendored) through `transformRegistryItem`.**
- [ ] **Step 4: Implement `scripts/sync-upstream.ts` (manual-only script, wired to `"sync:upstream"` in `package.json`).**
- [ ] **Step 5: Run tests and run `generate:shadcn-registry`, then validate every JSON file in `public/r/*.json` and `public/registry.json` (valid JSON, non-empty `files`, zero `watermelon` leaks in URLs/paths/titles/descriptions).**
- [ ] **Step 6: Commit (`feat: add repeatable melonui registry transform and local vendoring`).**

---

### Task 3: Full Rebrand, Telemetry Removal & Upstream Cleanup

**Files:**
- Modify: `package.json`, `index.html`, `README.md`, `components.json`
- Modify: `src/` (brand strings, URLs, footer, docs, install commands, repo links, issue links, newsletter/sponsor/Pro CTAs, internal component imports if referencing `watermelon-ui`)
- Modify: `public/` (brand SVGs/favicons/OG assets, `site.webmanifest`, `robots.txt`, `llms.txt`, `openapi.json`, `_headers`, `_redirects`, remove `analytics.js`, `ads.txt`, IndexNow key file)
- Modify: `scripts/` (sitemap, og-images, ops manifest, remove analytics check or adapt for zero-analytics)
- Remove: upstream `wrangler.toml` (replace with Cloudflare Pages config), `wrangler.mcp.toml`, upstream `.github/` sponsor/funding/deploy configs, unused plugin files containing Watermelon references as appropriate

**Interfaces:**
- Consumes: `transformRegistryText` concepts / brand constants (`SITE_URL = "https://melonui.pages.dev"`, `REPO_URL = "https://github.com/administrakt0r/melonui"`, `BRAND_NAME = "MelonUI"`, `REGISTRY_NAMESPACE = "@melonui"`).
- Produces: Clean MelonUI-only app shell with zero trackers, zero Watermelon branding outside `LICENSE`, indexable SEO (`index, follow`), and crisp MelonUI SVG logo/favicon assets.

- [ ] **Step 1: Replace `public/favicon.svg` and logo assets with clean, cohesive MelonUI SVG marks (and update icons/manifest references).**
- [ ] **Step 2: Delete upstream tracking/ad/verification artifacts (`public/analytics.js`, `public/ads.txt`, IndexNow key file, `wrangler.mcp.toml`, upstream `analytics.js` script tags, GA4/Clarity/PostHog references).**
- [ ] **Step 3: Rebrand `package.json` (`"name": "melonui"`), `index.html`, `README.md`, `components.json`, `src/` copy/metadata/links/install snippets, MDX content, `robots.txt` (`Allow: /` + `Sitemap: https://melonui.pages.dev/sitemap.xml`), `site.webmanifest`, `llms.txt`, `openapi.json`, and SEO generators to **MelonUI** / `https://melonui.pages.dev` / `https://github.com/administrakt0r/melonui`.**
- [ ] **Step 4: Replace upstream newsletter/sponsor/Pro/feedback surfaces with clean static UI or `https://github.com/administrakt0r/melonui/issues` links; ensure all footer & docs copy is MelonUI-only.**
- [ ] **Step 5: Run a strict case-insensitive grep across `src/`, `public/`, `index.html`, `README.md`, and `scripts/` for `watermelon` (excluding `LICENSE`, `vendor/`, and `scripts/melonui-transform*` / `scripts/sync-upstream.ts` mapping rules) and clean up every remaining leak.**
- [ ] **Step 6: Commit (`feat: rebrand platform to melonui and strip upstream telemetry`).**

---

### Task 4: Cloudflare Pages Adaptation & Practical Improvements

**Files:**
- Create/Modify: `public/_headers`, `public/_redirects`, `wrangler.jsonc` (Pages config, `pages_build_output_dir: "./dist"`, no `workers.dev`)
- Create: `.github/workflows/deploy.yml` (ready for `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` secrets)
- Optional Create: `functions/r/[[path]].ts` (ONLY if needed so missing `/r/*.json` returns real JSON 404 instead of SPA `index.html` — check Pages behavior first!)
- Modify: install/CLI UX components found during audit (package manager tabs: `npx`, `pnpm dlx`, `bunx`; `@melonui` `components.json` registry snippet; copy feedback; broken links/preview polish)

**Interfaces:**
- Produces: Production build in `dist/` ready for `wrangler pages deploy dist --project-name=melonui`, with CORS headers on `/r/*` and `/registry.json`, security headers with tightened CSP (no GA4/Clarity/PostHog), and clean routing.

- [ ] **Step 1: Configure `public/_headers` (CORS `*` for `/r/*` and `/registry.json`, tight CSP allowing only `'self'` and needed asset origins, immutable caching on `/assets/*`) and `public/_redirects` for SPA routing and any clean redirects.**
- [ ] **Step 2: Configure `wrangler.jsonc` for Cloudflare Pages (`pages_build_output_dir: "./dist"`, project name `melonui`) and update `package.json` `build` & `deploy` scripts.**
- [ ] **Step 3: Audit install-command UX, search, theme toggle, navigation, and component previews; apply targeted polish improvements (e.g., `npx` / `pnpm` / `bunx` tabs, `@melonui` registry setup docs/snippet, broken link/asset fixes).**
- [ ] **Step 4: Run full build (`npm`/`bun run build`), TypeScript check (`tsc -b` / `tsc --noEmit`), and ESLint; fix all errors reported in platform shell.**
- [ ] **Step 5: Verify `dist/` constraints: total file count (<20,000), max file size (<25 MiB), zero `watermelon` leaks in built `dist/` (except if any unavoidable internal vendor filename), valid `sitemap.xml`, `robots.txt`, `registry.json`, and sample `/r/*.json`.**
- [ ] **Step 6: Commit (`feat: configure cloudflare pages and polish ui/cli experience`).**

---

### Task 5: Publish to GitHub, Deploy to `melonui.pages.dev`, and Verify Live

**Files:**
- Modify (only if live checks surface a bug): e.g., `public/_redirects`, `functions/r/[[path]].ts`, or affected source file

**Interfaces:**
- Produces: Public repo `https://github.com/administrakt0r/melonui` on `main`, live Cloudflare Pages site `https://melonui.pages.dev` (zero `*.workers.dev` deployments).

- [ ] **Step 1: Create public GitHub repository `administrakt0r/melonui` via `gh repo create` and push `main`.**
- [ ] **Step 2: Create Cloudflare Pages project `melonui` (if not present) and deploy `dist/` via `wrangler pages deploy dist --project-name=melonui --branch=main`.**
- [ ] **Step 3: Verify live endpoints on `https://melonui.pages.dev`:**
  - `GET /` → `200`, contains `MelonUI`, indexable meta robots (`index, follow` or no `noindex`), zero upstream analytics scripts
  - `GET /robots.txt` → `200`, points to `https://melonui.pages.dev/sitemap.xml`
  - `GET /sitemap.xml` → `200`, URLs use `https://melonui.pages.dev`
  - `GET /registry.json` → `200`, valid JSON, CORS header `*`
  - `GET /r/<sample-component>.json` → `200`, valid JSON, CORS header `*`, target paths use `components/melonui/`
  - `GET /r/<sample-dashboard-from-vendored-registry>.json` → `200`, valid JSON, CORS header `*`
  - `GET /r/does-not-exist-check.json` → check status (ensure clean 404 JSON or non-HTML if needed for `shadcn` CLI)
  - SPA deep link (e.g., `/components` or a component detail page) → `200`
- [ ] **Step 4: Run a smoke test with `npx shadcn@latest add` in a throwaway scratch folder pointing to `https://melonui.pages.dev/r/<sample>.json` (dry-run or temp dir) to confirm real end-to-end component installation under `components/melonui/`!**
- [ ] **Step 5: Run final git status & `wrangler pages project list` check confirming no stray `workers.dev` deployment was created; report exact live URLs, repo URL, test results, and any documented upstream component issues.**
