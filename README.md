# MelonUI

Open-source React component library, animated UI catalog, dashboards, blocks, and templates with a self-hosted **shadcn** registry served from **[melonui.pages.dev](https://melonui.pages.dev)**.

## Install Components

Add any component directly using the shadcn CLI:

```bash
npx shadcn@latest add https://melonui.pages.dev/r/card-split-accordian.json
```

Or register the `@melonui` namespace in your project's `components.json`:

```json
{
  "registries": {
    "@melonui": "https://melonui.pages.dev/r/{name}.json"
  }
}
```

Then install by short name:

```bash
npx shadcn@latest add @melonui/card-split-accordian
```

All components install under `components/melonui/`.

## Features

- **1,180+ installable registry items** (animated components, base UI variants, blocks, dashboards, and templates)
- **Self-contained builds:** vendored registry snapshots live in `vendor/upstream-registry/r/` so builds and installs never depend on external hosts staying online
- **Pure static Cloudflare Pages hosting:** zero runtime backend, zero third-party analytics/trackers, CORS-enabled `/r/*.json` and `/registry.json`
- **Indexable SEO:** canonical URLs, `robots.txt`, `sitemap.xml`, `llms.txt`, and Open Graph cards targeting `https://melonui.pages.dev`

## Local Development

```bash
bun install
bun run dev
```

Useful scripts:

- `bun run build` — regenerate sitemap, OG images, ops manifest, registry JSONs (`/r/*.json` & `/registry.json`), typecheck, and build `dist/`
- `bun run lint` — run ESLint
- `bun run generate:shadcn-registry` — rebuild the MelonUI registry from local sources and vendored snapshots
- `bun run sync:upstream` — manually refresh vendored snapshots and rebuild the registry through `scripts/melonui-transform.ts`
- `bun run deploy` — build and deploy `dist/` to Cloudflare Pages (`melonui.pages.dev`)

## Testing

```bash
bun test scripts/melonui-transform.test.ts scripts/generate-shadcn-registry.test.ts
```

## License

MIT — see [LICENSE](./LICENSE).
