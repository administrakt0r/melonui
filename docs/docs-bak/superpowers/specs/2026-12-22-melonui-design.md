# MelonUI Design Specification

## Intent & Why

Watermelon UI (`ui.watermelon.sh` / `registry.watermelon.sh`) frequently goes down, preventing the user from browsing components, viewing previews, or installing components via `shadcn`. Because both the platform and registry repos are MIT-licensed on GitHub, this project forks them into a single, independent, self-hosted **MelonUI** repository and deploys it to Cloudflare Pages at **`https://melonui.pages.dev`** so the site and all component installs stay available permanently, with practical improvements along the way.

## Goals

- **Single self-contained repository:** Fork `WatermelonCorp/watermelon-platform` (MIT) into `github.com/administrakt0r/melonui` and vendor the generated registry artifacts (`public/r/*.json`, 1,084 items) from `WatermelonCorp/watermellon-registry` (MIT) directly into the repo so builds and installs have zero runtime or build-time dependency on WatermelonCorp staying online.
- **MelonUI identity & namespace:** Rebrand UI copy, metadata, package name, docs, SEO files, manifest, and shadcn registry references to **MelonUI** / `melonui`, pointing all URLs and install commands to `https://melonui.pages.dev` and `https://github.com/administrakt0r/melonui`.
- **Cloudflare Pages hosting (`melonui.pages.dev` only):** Deploy the site and complete shadcn registry (`/r/*.json`, `/registry.json`) to Cloudflare Pages under project name `melonui` (`https://melonui.pages.dev`), with **no** `*.workers.dev` subdomain created or deployed.
- **Preserve MIT license compliance:** Keep the original MIT copyright & permission notice inside `LICENSE` (legal requirement of the MIT license). All visible UI, site copy, footer, docs, SEO, brand assets, package names, and installed component paths are 100% **MelonUI** with no Watermelon branding or mentions.
- **Clean, independent build:** Remove upstream telemetry, analytics IDs, ads, and domain-verification artifacts (GA4, Clarity, PostHog, `analytics.js`, `ads.txt`, IndexNow key file) and tighten CSP headers.
- **Reliable shadcn installs:** Ensure `/r/*.json` and `/registry.json` are served with `Access-Control-Allow-Origin: *`, valid JSON, rewritten `melonui.pages.dev` internal `registryDependencies` URLs, and zero lingering `watermelon.sh` install targets.
- **Targeted improvements:**
  - Verify and improve local/client build compatibility with standard Node tooling (or install Bun if required — decided during implementation).
  - Add a manual `scripts/sync-upstream.ts` utility (never called during normal builds) so the owner can refresh vendored items from WatermelonCorp on demand.
  - Audit the site for broken links, 404 assets, TypeScript/ESLint errors, broken previews, and UX friction (especially copy-install commands, package manager tabs / `@melonui` `components.json` setup guidance, and client-side search).
  - Add a GitHub Actions workflow or clear deploy script so redeploys stay repeatable.

## Non-Goals

- **No `watermelonHQ`:** `WatermelonCorp/watermelonHQ` has no open-source license and is a separate Next.js corporate marketing site, not the UI library. It is excluded.
- **No `*.workers.dev` deployment & no MCP Worker:** The user explicitly requested one repo and `melonui.pages.dev` with no Workers subdomain. `wrangler.mcp.toml` and `mcp/` worker deployment are excluded from deployment (we do not deploy a separate MCP Worker).
- **No second registry repo:** Everything lives in `administrakt0r/melonui`.
- **No custom backend/database or auth:** This remains a free, static-first public UI catalog and registry.
- **No redesign from scratch:** Keep the existing component library, previews, and visual system intact while rebranding cleanly and polishing usability/reliability issues found during audit.

## Anti-Goals

- Leaving any build step dependent on fetching `raw.githubusercontent.com/WatermelonCorp/...` or `*.watermelon.sh` (defeats permanence).
- Shipping upstream analytics beacons, ads, or hardcoded `watermelon.sh` URLs in CLI install commands or `registryDependencies`.
- Deploying a Worker on `*.workers.dev` after the user explicitly asked for `melonui.pages.dev` only.
- Stripping MIT license or upstream attribution.

## Constraints

- **Hosting:** Cloudflare Pages project `melonui` → `https://melonui.pages.dev` (already verified available). Must stay within Cloudflare Pages Free limits (≤20,000 files, ≤25 MiB per file; current upstream counts are ~2,474 platform blobs + 1,084 registry JSON files).
- **GitHub:** Publish to `https://github.com/administrakt0r/melonui` (authenticated via `gh`).
- **Cloudflare auth:** Authenticated locally via `wrangler` (`Markoes3@gmail.com's Account`).
- **Local runtime:** `node`, `npm`, `pnpm`, `git`, `gh`, `wrangler` are installed; `bun` is not currently installed.

## Approaches Considered

1. **Single self-contained repo + Cloudflare Pages (`melonui.pages.dev`) — CHOSEN**
   - Clone `watermelon-platform`, vendor `watermellon-registry/public/r/*.json` into the repo, rebrand/rewrite to `melonui` / `https://melonui.pages.dev`, strip upstream trackers, adapt build/routing for Cloudflare Pages, push to `administrakt0r/melonui`, and deploy to `melonui.pages.dev`.
   - *Trade-off:* Pure simplicity, one repo, zero runtime dependency on Watermelon, free unlimited static asset & registry serving. Slightly loses upstream's separate `mcp.watermelon.sh` Worker (not requested).
2. **Add a second MCP Worker on `workers.dev`**
   - Rejected: user explicitly said one repo and `melonui.pages.dev` with no `workers.dev` subdomain.
3. **Mirror the two-repo split (`melonui` + `melonui-registry`)**
   - Rejected: adds maintenance overhead with no benefit for a self-hosted permanent mirror.

## Architecture & Decisions

### Agreed by user
- Single repository: `administrakt0r/melonui`.
- Hosting & domain: Cloudflare Pages at `https://melonui.pages.dev` (no `*.workers.dev` subdomain).
- Rebrand & install target: `melonui` (all components installable under `melonui` / `https://melonui.pages.dev/r/<name>.json`).
- Practical improvements included while forking.

### Proposed calls (builder calls — confirm or veto while approving)
- **Pure static Cloudflare Pages (`dist/` only, `_headers` + `_redirects`, no Pages Functions required):** Zero Function invocation quota limits, zero cold starts, 100% static uptime forever. All `/r/*.json`, `/registry.json`, `/sitemap.xml`, `/llms.txt`, `/openapi.json`, and assets serve directly from Cloudflare's edge CDN. Builder will verify live on `melonui.pages.dev` that `npx shadcn@latest add` succeeds for valid items and check missing `/r/*.json` behavior (adding a minimal Pages Function for `/r/*` only if missing JSONs returning HTML breaks tooling).
- **Runtime media & asset independence:** Audit all URLs across `watermelon-platform` and vendored `public/r/*.json`. Vendor any WatermelonCorp-hosted preview images/videos/fonts/assets directly into `public/` (compressing/optimizing if any file approaches Cloudflare Pages' 25 MiB limit) so the site never relies on `watermelon.sh` staying online. Non-Watermelon public assets (e.g., standard CDNs) are flagged during audit and kept only if reliable.
- **Vendoring & repeatable transform pipeline (`scripts/sync-upstream.ts`):** Store raw upstream snapshots from `watermellon-registry/public/r/*.json` in `vendor/upstream-registry/r/`. Apply all MelonUI rewrites (domain URLs, `watermelon-ui` → `melonui` install paths if approved, removing Watermelon trackers/dead links) programmatically inside `scripts/generate-shadcn-registry.ts`. `scripts/sync-upstream.ts` only refreshes raw snapshots from upstream and re-runs the generator — keeping any MelonUI transforms intact without hand-editing 1,084 escaped JSON strings.
- **Non-analytics upstream services & commercial surfaces:** Strip upstream newsletter/waitlist forms, sponsor/donate/ad slots, "Pro"/paid CTAs, and upstream tracking/verification files (`public/analytics.js`, `public/ads.txt`, IndexNow key file, upstream wrangler custom-domain routes). Point issue/contribution/feedback links to `https://github.com/administrakt0r/melonui/issues` and rewrite v0/StackBlitz links to `https://melonui.pages.dev/r/<name>.json`. Remove all visible Watermelon mentions from UI, footer, docs, metadata, and install paths; keep the required MIT copyright notice inside `LICENSE`.
- **Audit fix-vs-ship bar:** Fix every platform shell build, TypeScript, lint, routing, broken link, and missing asset issue; validate every single generated `/r/*.json` file (valid JSON, non-empty `files`, valid rewritten URLs, zero lingering `watermelon.sh` endpoints). Fix trivial defects inside vendored component payloads via the transform pipeline; document any non-trivial upstream component bugs rather than blocking release indefinitely.
- **GitHub repository & deployment:** Create a standalone public repository `administrakt0r/melonui` (keeping the MIT `LICENSE`). Deploy directly via `wrangler pages deploy dist --project-name=melonui`, include a reusable `deploy` script and a ready-to-use GitHub Actions deploy workflow for future pushes.
- **Branding:** Create clean MelonUI SVG favicon/logo marks and ensure all visible brand surfaces say **MelonUI** only.

### Confirmed user decisions
1. **Consumer install path inside `/r/*.json`:** Rewrite ALL target install paths and imports from `components/watermelon-ui/...` → `components/melonui/...` (and all other Watermelon mentions in titles/descriptions/docs/UI) via a repeatable transform pass in the generator pipeline.
2. **Search indexing on `melonui.pages.dev`:** **Indexable (`index, follow`)** with canonical URLs pointing to `https://melonui.pages.dev`, valid `robots.txt`, `sitemap.xml`, `llms.txt`, and `openapi.json`.
3. **Zero visible Watermelon mentions:** Site, UI, footer, metadata, component names/paths, and docs are MelonUI-only (designed to evolve with new MelonUI components going forward). Only the `LICENSE` file retains the required original MIT copyright line.

## What's Left to the Builder

- Exact choice of `bun` vs Node/`tsx` for running build scripts (whichever runs fastest and cleanest without repo churn).
- Exact visual styling of the MelonUI logo/SVG mark and minor UI polish improvements discovered during local preview testing.
- Exact handling of missing `/r/*.json` 404 responses on Pages (verify `shadcn` behavior and whether `_redirects` / Pages Function for `/r/*` is needed).
- Exact order of audit fixes (TypeScript/lint errors, broken internal links, missing preview images, registry dependency normalization).
- Keeping or pruning unused `mcp/` source files vs keeping them un-deployed in the repo (default: keep minimally updated or remove dead `watermelon.sh` refs so `tsc` / lint stay clean).
