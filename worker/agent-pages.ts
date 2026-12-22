export interface AgentPage {
  title: string;
  description: string;
  markdown: string;
}

export const agentPages: Record<string, AgentPage> = {
  '/': {
    title: 'MelonUI: Free React Components, Blocks & Dashboards',
    description:
      'Free, open-source React components, animations, blocks, and dashboards for Tailwind CSS and shadcn/ui. Copy the code or install with the shadcn CLI.',
    markdown: `# MelonUI

MelonUI is an open-source React UI platform built for developers who want strong visual references and real implementation paths at the same time. The site brings together animated components, copy-paste blocks, dashboards, and templates so builders can move from inspiration to shipping faster without losing sight of maintainability. MelonUI is free for the community to browse and use, and the project is maintained in public repositories so contributors can improve the experience directly through pull requests.

## When to use MelonUI

- Use MelonUI when you need production-style React UI ideas with a clear path to implementation.
- Use the blocks and templates when a task needs full page sections or realistic compositions instead of one isolated widget.
- Use the developers resources when an agent needs machine-readable entry points such as llms.txt, sitemap.xml, OpenAPI, or MCP.

## Main product areas

- [Docs home](https://melonui.pages.dev/home): browsing surface for the public catalog
- [Animated components](https://melonui.pages.dev/animated-components): interaction-heavy React examples
- [Blocks](https://melonui.pages.dev/blocks): reusable landing-page and product sections
- [Dashboards](https://melonui.pages.dev/dashboards): dashboard examples and layouts
- [Templates](https://melonui.pages.dev/templates): template-style starting points

## Developer resources

- [Developers](https://melonui.pages.dev/developers)
- [MelonUI Auth Docs](https://melonui.pages.dev/developers/auth)
- [MelonUI MCP Docs](https://melonui.pages.dev/developers/mcp)
- [MelonUI Status & Integrations](https://melonui.pages.dev/developers/status)
- [llms.txt](https://melonui.pages.dev/llms.txt)
- [OpenAPI](https://melonui.pages.dev/openapi.json)
- [Sitemap](https://melonui.pages.dev/sitemap.xml)
- [MCP](https://melonui.pages.dev)

## Trust and contact

- [About](https://melonui.pages.dev/about)
- [Contact](https://melonui.pages.dev/contact)
- [Privacy](https://melonui.pages.dev/privacy)
- [Terms](https://melonui.pages.dev/terms)

MelonUI is built in the open by MelonUI and the public platform source lives at [github.com/MelonUI/melonui](https://github.com/administrakt0r/melonui).`,
  },
  '/developers': {
    title: 'Developer Docs, API, llms.txt and MCP | MelonUI',
    description:
      'Developer entry points for MelonUI: docs, sitemap, llms.txt, OpenAPI, the public catalog API, and the hosted MCP server for AI coding agents.',
    markdown: `# MelonUI Developers

This page is the fastest way for an engineer or agent to understand MelonUI from the outside in. MelonUI exposes a small but intentional set of public resources so humans and AI systems can discover the project, inspect the public catalog, and understand where source-backed contribution paths live.

## Recommended starting points

- [llms.txt](https://melonui.pages.dev/llms.txt): concise project guidance and when-to-use instructions
- [OpenAPI](https://melonui.pages.dev/openapi.json): public HTTP contract for machine-readable endpoints
- [MelonUI Auth Docs](https://melonui.pages.dev/developers/auth): current authentication model for public APIs and MCP
- [MelonUI MCP Docs](https://melonui.pages.dev/developers/mcp): hosted endpoint and MCP client setup guidance
- [MelonUI Status & Integrations](https://melonui.pages.dev/developers/status): build metadata, endpoints, and ops links
- [Sitemap](https://melonui.pages.dev/sitemap.xml): crawlable public URL inventory
- [Public catalog summary](https://melonui.pages.dev/api/catalog/summary): counts by content type
- [Public catalog entries](https://melonui.pages.dev/api/catalog/entries?kind=blocks): list catalog entries by kind

## Public API

The public API is read-only and designed to help agents inspect the MelonUI catalog without scraping the UI. It currently supports summary, filtered listing, and single-entry lookup across animated components, blocks, dashboards, and templates. JSON errors are structured with machine-readable codes, messages, and resolution hints.

## MCP

MelonUI also provides MCP support for agent workflows. The hosted MCP endpoint is intended for [melonui.pages.dev](https://melonui.pages.dev) and the platform repository also contains a repository-backed local MCP server for development and source-aware automation.

## Source of truth

The UI is helpful for browsing, but the repositories are the source of truth for implementation and contribution:

- [MelonUI GitHub organization](https://github.com/administrakt0r/melonui)
- [melonui repository](https://github.com/administrakt0r/melonui)
- [melonui repository](https://github.com/administrakt0r/melonui)`,
  },
  '/developers/auth': {
    title: 'API and MCP Authentication Docs | MelonUI',
    description:
      'Authentication and access model for MelonUI public APIs, developer resources, and the hosted MelonUI MCP endpoint.',
    markdown: `# MelonUI Auth Docs

MelonUI currently exposes public, read-only developer surfaces that do not require authentication. Agents and engineers can access the public docs, catalog endpoints, and hosted MCP discovery routes without bearer tokens, session cookies, or account login flows.

## No-auth surfaces

- [llms.txt](https://melonui.pages.dev/llms.txt)
- [Sitemap](https://melonui.pages.dev/sitemap.xml)
- [OpenAPI](https://melonui.pages.dev/openapi.json)
- [Public API Docs](https://melonui.pages.dev/api/docs)
- [Hosted MCP discovery](https://melonui.pages.dev)
- [Hosted MCP endpoint](https://melonui.pages.dev)

## Public API

The current public HTTP API is read-only. It supports summary, listing, and single-entry lookup endpoints for the MelonUI catalog. Responses include structured JSON errors, versioning headers, deprecation headers on compatibility aliases, and rate-limit headers for self-throttling clients.

## MCP

The hosted MelonUI MCP server is also read-only and currently unauthenticated. It is intended for structured catalog access, not private account actions or repository mutation.

## Related developer pages

- [Developers overview](https://melonui.pages.dev/developers): every public entry point, from llms.txt and the sitemap to the catalog API and MCP
- [MCP docs](https://melonui.pages.dev/developers/mcp): how to connect a remote MCP client, which tools it exposes, and when to run the local server
- [Status and integrations](https://melonui.pages.dev/developers/status): build metadata, public endpoints, and connection notes for ChatGPT and Claude clients`,
  },
  '/developers/mcp': {
    title: 'MCP Server Setup for AI Coding Agents | MelonUI',
    description:
      'How to connect to the hosted MelonUI MCP server, inspect the catalog, and use it from ChatGPT- or Claude-compatible MCP clients.',
    markdown: `# MelonUI MCP Docs

MelonUI MCP gives agents structured access to the public MelonUI catalog without scraping the website manually. The hosted endpoint uses Streamable HTTP and the repository also ships a local MCP server for source-aware workflows.

## Hosted endpoints

- [Discovery root](https://melonui.pages.dev)
- [Health](https://melonui.pages.dev)
- [MCP llms.txt](https://melonui.pages.dev)
- [MCP endpoint](https://melonui.pages.dev)

## Available tools

- search: find components, blocks, dashboards, and templates across the full catalog
- get_component: source files, dependencies, and the install command for one entry
- get_inspiration: compare visual directions for a section or page
- compose_page: plan compatible sections for a multi-section page
- list_categories: accurate category names and counts
- catalog_summary, list_catalog_entries, get_catalog_entry: earlier catalog tools, kept as compatibility aliases

## GPT and Claude compatibility

MelonUI MCP is intended for MCP-compatible clients that support remote Streamable HTTP connections. If your GPT-oriented or Claude-oriented client supports remote MCP, use https://melonui.pages.dev as the server URL. If your client only supports local MCP servers, clone the platform repository and run bun run mcp locally.

## Related developer pages

- [Developers overview](https://melonui.pages.dev/developers): every public entry point, from llms.txt and the sitemap to the catalog API and MCP
- [Auth docs](https://melonui.pages.dev/developers/auth): why the public API and hosted MCP server need no key, and what that means for clients
- [Status and integrations](https://melonui.pages.dev/developers/status): build metadata, public endpoints, and connection notes for ChatGPT and Claude clients`,
  },
  '/developers/status': {
    title: 'Status, Endpoints and Integrations | MelonUI',
    description:
      'Operational overview for MelonUI and MelonUI MCP, including version metadata, public endpoints, and ChatGPT/Claude connection guidance.',
    markdown: `# MelonUI Status & Integrations

This page is the public ops overview for MelonUI. It is meant to help engineers, agents, and maintainers understand which endpoints exist, what build metadata is currently exposed, and where to connect MCP-compatible clients.

## Recommended checks

- [Platform status JSON](https://melonui.pages.dev/api/v1/status)
- [Developers page](https://melonui.pages.dev/developers)
- [OpenAPI](https://melonui.pages.dev/openapi.json)
- [Sitemap](https://melonui.pages.dev/sitemap.xml)
- [Hosted MCP discovery](https://melonui.pages.dev)
- [Hosted MCP health](https://melonui.pages.dev)

## Connect MCP from ChatGPT or Claude

If your client supports remote MCP over Streamable HTTP, add a new MCP server and use https://melonui.pages.dev as the server URL. After that, use the hosted catalog tools instead of scraping the website manually.

If your client only supports local MCP servers, clone the platform repository and run bun run mcp from the repository root.

## Related developer pages

- [Developers overview](https://melonui.pages.dev/developers): every public entry point, from llms.txt and the sitemap to the catalog API and MCP
- [Auth docs](https://melonui.pages.dev/developers/auth): why the public API and hosted MCP server need no key, and what that means for clients
- [MCP docs](https://melonui.pages.dev/developers/mcp): how to connect a remote MCP client, which tools it exposes, and when to run the local server`,
  },
  '/about': {
    title: 'About the Open-Source React UI Library | MelonUI',
    description:
      'Why MelonUI exists, what it covers, and how the open-source community helps shape its React components, blocks, dashboards, and templates.',
    markdown: `# About MelonUI

MelonUI is an open-source interface ecosystem focused on practical building blocks for modern React products. The project brings together animated components, reusable blocks, dashboards, templates, documentation in one place so developers can understand an interface quickly and adapt it confidently. The public site at melonui.pages.dev is the browsing layer for that ecosystem, while the source repositories hold the implementation details and contribution workflows.

We are building MelonUI to be useful for solo builders, startups, and product teams that want a faster path from design inspiration to maintainable code. The goal is not to flood people with abstract design-system theory. The goal is to provide strong starting points, realistic compositions, and source-backed examples that are easier to learn from and easier to improve.

MelonUI is free for the community to use. Sponsorship support helps fund maintenance, hosting, accessibility improvements, contributor experience, design iteration, and ongoing quality work across the ecosystem. Contributions are welcome across docs, code, SEO, AI discoverability, and new component ideas.`,
  },
  '/contact': {
    title: 'Contact Us for Support and Partnerships | MelonUI',
    description:
      'How to contact the MelonUI team for support, partnerships, sponsorship, security reports, and contributor questions, and what details to include.',
    markdown: `# Contact MelonUI

For general questions, contributor coordination, partnership inquiries, sponsorship conversations, or feedback about the site, email [hello@melonui.pages.dev](mailto:hello@melonui.pages.dev). That is the primary public contact path for MelonUI today.

If you are reporting a problem, please include the affected URL, repository link when relevant, reproduction steps, screenshots, timestamps, and a short description of the impact. Concrete context helps us respond faster and reduces back-and-forth.

For security issues, licensing concerns, attribution corrections, or content reports, include as much evidence as possible. Helpful details include original source links, repository references, screenshots, and the exact page or asset that needs review.

MelonUI is built for the wider builder community, so we try to keep support and collaboration straightforward. If your message is about sponsoring the work or helping expand the open-source ecosystem, say that directly and we can route the conversation appropriately.`,
  },
  '/privacy': {
    title: 'Privacy Policy for Analytics and Usage Data | MelonUI',
    description:
      'How MelonUI handles analytics, basic usage data, and public contact requests, including which tools we use and how to reach us with privacy questions.',
    markdown: `# MelonUI Privacy Policy

MelonUI is a public browsing and discovery platform, not a personal account system with complex user data storage. We may collect limited technical and usage information such as page views, interaction events, browser or device metadata, and referral information to understand whether the site is working well and where the product experience still has friction.

We use analytics tools such as GA4, PostHog, and Microsoft Clarity to understand traffic and product usage patterns. If your browser or network blocks those scripts, some analytics may not run. We do not intentionally collect unnecessary sensitive personal data through normal site usage.

## Sub-processors

These third parties process data on our behalf to run and measure the site:

- Cloudflare: hosting, content delivery, security, and Cloudflare Web Analytics
- Google Analytics (GA4): aggregate traffic and page-view analytics
- PostHog: product analytics and interaction events
- Microsoft Clarity: session recordings and heatmaps that show how pages are used

Each provider processes data under its own privacy terms. We do not sell personal data, and we do not use these tools to build advertising profiles. Blocking scripts in your browser or with an extension stops most of this collection.

We use collected information for troubleshooting, performance monitoring, feature planning, contributor experience improvements, and product quality work. If we introduce new flows that collect materially different data in the future, this policy should be updated clearly rather than hidden behind vague wording.

For privacy-related questions or requests, contact [hello@melonui.pages.dev](mailto:hello@melonui.pages.dev).`,
  },
  '/terms': {
    title: 'Terms of Use for Components and Code | MelonUI',
    description:
      'Rules and conditions for using MelonUI, its code examples, and public materials, including licensing, attribution, and how to report a concern.',
    markdown: `# MelonUI Terms of Use

By accessing or using MelonUI, you agree to these terms. You may browse, copy, and use components from the site in line with the relevant repository licenses and terms. You are responsible for making sure your own project complies with your legal, licensing, accessibility, and security requirements.

MelonUI is built to accelerate development, not replace engineering judgment. We care about quality, but adopters are still responsible for validating code, reviewing dependencies, and checking whether an implementation fits their own product needs.

We do not intentionally copy proprietary source code from other creators. We may take visual inspiration from publicly shared designs and build our own implementation. Where known, we provide credit in the inspired-by metadata or public page content.

If you believe a design or implementation on the site is yours and is being used improperly, contact [hello@melonui.pages.dev](mailto:hello@melonui.pages.dev) with original source links, timestamps, repository references, or similar evidence. Resolution may include attribution updates, modifications, or removal after review.`,
  },
};

export function renderMarkdownAsHtml(markdown: string) {
  return markdown
    .split('\n\n')
    .map((block) => {
      if (block.startsWith('# ')) {
        return `<h1>${escapeHtml(block.slice(2))}</h1>`;
      }

      if (block.startsWith('## ')) {
        const heading = block.slice(3);
        const id = heading.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim().replace(/ +/g, '-');
        return `<h2 id="${id}">${escapeHtml(heading)}</h2>`;
      }

      if (block.startsWith('- ')) {
        const items = block
          .split('\n')
          .map((line) => line.replace(/^- /, '').trim())
          .map((line) => `<li>${linkifyInline(escapeHtml(line))}</li>`)
          .join('');

        return `<ul>${items}</ul>`;
      }

      return `<p>${linkifyInline(escapeHtml(block).replace(/\n/g, '<br />'))}</p>`;
    })
    .join('\n');
}

function linkifyInline(input: string) {
  return input.replace(
    /\[([^\]]+)\]\((https?:\/\/[^)]+|mailto:[^)]+)\)/g,
    (_match, text: string, href: string) => `<a href="${sameSitePath(href)}">${text}</a>`,
  );
}

// Same-site links render as paths, matching the shell's own links, so one link
// text never points at two spellings of the same URL.
function sameSitePath(href: string) {
  const origin = 'https://melonui.pages.dev';
  if (href === origin) return '/';
  return href.startsWith(`${origin}/`) ? href.slice(origin.length) : href;
}

function escapeHtml(input: string) {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
