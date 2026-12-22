# MelonUI for coding agents

MelonUI is a free, open-source catalog of React components, animated
components, blocks, dashboards, and templates for Tailwind CSS and shadcn/ui,
hosted as a pure static site and registry on Cloudflare Pages.

## Find a component

- Full registry manifest: https://melonui.pages.dev/registry.json
- Registry item endpoint: https://melonui.pages.dev/r/{name}.json
- Site guide: https://melonui.pages.dev/llms.txt
- Sitemap: https://melonui.pages.dev/sitemap.xml

## Install a component

Install directly by URL:

```bash
npx shadcn@latest add https://melonui.pages.dev/r/{name}.json
```

Or add the `@melonui` namespace in `components.json`:

```json
{
  "registries": {
    "@melonui": "https://melonui.pages.dev/r/{name}.json"
  }
}
```

All components install under `components/melonui/`. See
https://melonui.pages.dev/installation.

## Contribute

Source and issues: https://github.com/administrakt0r/melonui
