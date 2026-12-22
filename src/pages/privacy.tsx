import { SEOHead } from "@/components/seo-head";
import { DocPage, DocHeader, DocSection, DocText, DocCard } from "@/components/docs";

export default function PrivacyPage() {
  return (
    <>
      <SEOHead
        title="Privacy Policy"
        description="MelonUI runs as a static component library and registry with zero third-party analytics, tracking scripts, or advertising beacons."
        keywords="privacy policy, zero tracking, MelonUI"
      />

      <DocPage>
        <DocHeader
          title="Privacy Policy"
          description="MelonUI is built to be simple, private, and free of third-party tracking."
        />

        <DocSection title="No Analytics or Tracking Scripts">
          <DocCard>
            <DocText>
              MelonUI does not load Google Analytics, PostHog, Microsoft Clarity,
              advertising scripts, or any third-party behavioral tracking beacons.
              No personal account or sign-up is required to browse or install components.
            </DocText>
          </DocCard>
        </DocSection>

        <DocSection id="subprocessors" title="Infrastructure">
          <DocText>
            The site and component registry are served as static files:
          </DocText>
          <ul className="text-muted-foreground list-disc space-y-1 pl-5 text-sm">
            <li>Cloudflare Pages: static hosting, CDN delivery, and TLS security</li>
            <li>GitHub: public source code repository and issue tracker</li>
          </ul>
          <DocText>
            Standard HTTP request logs handled by the hosting CDN apply under
            Cloudflare&apos;s privacy policy. MelonUI itself collects no personal
            data and sets no tracking cookies.
          </DocText>
        </DocSection>

        <DocSection title="Contact">
          <DocText>
            For questions or privacy requests, open an issue on{" "}
            <a
              href="https://github.com/administrakt0r/melonui/issues"
              target="_blank"
              rel="noreferrer"
              className="bg-muted px-2 py-px rounded-sm text-black dark:text-white underline"
            >
              GitHub Issues
            </a>
            .
          </DocText>
        </DocSection>
      </DocPage>
    </>
  );
}
