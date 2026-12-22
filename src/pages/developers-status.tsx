import { SEOHead } from '@/components/seo-head';
import {
  DocPage,
  DocHeader,
  DocSection,
  DocText,
  DocCard,
} from '@/components/docs';
import { opsMetadata } from '@/data/ops.generated';

const platformChecks = [
  {
    label: 'Website',
    href: 'https://melonui.pages.dev/home',
    value: 'Public docs and component catalog UI',
  },
  {
    label: 'Registry Manifest',
    href: 'https://melonui.pages.dev/registry.json',
    value: 'Complete shadcn registry catalog JSON',
  },
  {
    label: 'Registry Item Endpoint',
    href: 'https://melonui.pages.dev/r/card-split-accordian.json',
    value: 'Direct item JSON served with CORS *',
  },
  {
    label: 'llms.txt',
    href: 'https://melonui.pages.dev/llms.txt',
    value: 'Agent overview',
  },
  {
    label: 'Sitemap',
    href: 'https://melonui.pages.dev/sitemap.xml',
    value: 'Public URL inventory',
  },
  {
    label: 'Robots',
    href: 'https://melonui.pages.dev/robots.txt',
    value: 'Crawler policy',
  },
];

export default function DevelopersStatusPage() {
  return (
    <>
      <SEOHead
        title="Status and Endpoints"
        description="Operational overview for MelonUI, including build metadata and live static registry endpoints on Cloudflare Pages."
        keywords="MelonUI status, shadcn registry, melonui.pages.dev"
      />

      <DocPage>
        <DocHeader
          title="MelonUI Status & Endpoints"
          description="Static hosting and build metadata for MelonUI on Cloudflare Pages."
        />

        <DocSection title="Current Build">
          <DocCard className="space-y-3">
            <DocText className="max-w-none">
              <strong>Product:</strong> MelonUI
              <br />
              <strong>Package version:</strong> {opsMetadata.packageVersion}
              <br />
              <strong>Branch:</strong> {opsMetadata.branch}
              <br />
              <strong>Source revision:</strong>{' '}
              <code>{opsMetadata.shortSha}</code>
              <br />
              <strong>Last source commit:</strong> {opsMetadata.committedAt}
              <br />
              <strong>Last generated build metadata:</strong>{' '}
              {opsMetadata.generatedAt}
            </DocText>
            <DocText>
              MelonUI is deployed as pure static files and JSON registry items on
              Cloudflare Pages. No backend API or hosted MCP Worker is required.
            </DocText>
          </DocCard>
        </DocSection>

        <DocSection title="Static Endpoints">
          <DocCard className="space-y-4">
            {platformChecks.map((check) => (
              <DocText key={check.href} className="max-w-none">
                <a
                  href={check.href}
                  className="bg-muted rounded-sm px-2 py-px text-black dark:text-white"
                >
                  {check.label}
                </a>{' '}
                {check.value}
              </DocText>
            ))}
          </DocCard>
        </DocSection>
      </DocPage>
    </>
  );
}
