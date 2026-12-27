import { describe, expect, it } from 'bun:test';
import {
  BRAND_NAME,
  REPO_URL,
  SITE_URL,
  transformRegistryItem,
  transformRegistryText,
} from './melonui-transform';

describe('transformRegistryText', () => {
  it('rewrites upstream registry and site domains to melonui.pages.dev', () => {
    const input = [
      'https://registry.watermelon.sh/r/portfolio-dashboard.json',
      'https://ui.watermelon.sh/components/button',
      'https://mcp.watermelon.sh/sse',
      'https://watermelon.sh',
      'https://watermelon-ui.com/docs',
    ].join('\n');

    const output = transformRegistryText(input);
    expect(output).toBe([
      `${SITE_URL}/r/portfolio-dashboard.json`,
      `${SITE_URL}/components/button`,
      SITE_URL,
      SITE_URL,
      `${SITE_URL}/docs`,
    ].join('\n'));
  });

  it('rewrites install paths and relative/alias imports to components/melonui', () => {
    const input = [
      'src/components/watermelon-ui/tooltip-animated.tsx',
      'components/watermelon/card-split-accordian.tsx',
      'components/watermelonoriginalassets/editable-chip.tsx',
      "import { Foo } from '@/components/watermelon-ui/foo';",
      "import { Bar } from '@/components/watermelon/bar';",
    ].join('\n');

    const output = transformRegistryText(input);
    expect(output).toBe([
      'src/components/melonui/tooltip-animated.tsx',
      'components/melonui/card-split-accordian.tsx',
      'components/melonui/editable-chip.tsx',
      "import { Foo } from '@/components/melonui/foo';",
      "import { Bar } from '@/components/melonui/bar';",
    ].join('\n'));
  });

  it('rewrites github, social, email, and brand mentions cleanly', () => {
    const input = [
      'https://github.com/WatermelonCorp/watermelon-platform',
      'https://github.com/WatermelonCorp/watermellon-registry',
      'https://x.com/watermelonui',
      'hello@watermelon.sh',
      'brandName = "watermelon.io"',
      'Why choose Watermelon UI?',
      'export function WatermelonButton() {}',
      'WATERMELON',
    ].join('\n');

    const output = transformRegistryText(input);
    expect(output).toContain(REPO_URL);
    expect(output).toContain('hello@melonui.pages.dev');
    expect(output).toContain('brandName = "melonui.pages.dev"');
    expect(output).toContain(`Why choose ${BRAND_NAME}?`);
    expect(output).toContain('export function MelonButton() {}');
    expect(output).toContain('MELONUI');
    expect(output.toLowerCase()).not.toContain('watermelon');
    expect(output.toLowerCase()).not.toContain('watermellon');
  });

  it('maps vendored assets.watermelon.sh URLs to local /media/assets and falls back for unvendored ones', () => {
    const input = [
      'https://assets.watermelon.sh/wm_ben.png',
      'https://assets.watermelon.sh/hero-31-bg.avif',
      'https://assets.watermelon.sh/Closed%20Treasure%20Chest.svg',
      'https://assets.watermelon.sh/components/demo.webp',
      'https://assets.watermelon.sh/hero/hero-01.avif',
    ].join('\n');

    const output = transformRegistryText(input);
    expect(output).toBe([
      `${SITE_URL}/media/assets/wm_ben.png`,
      `${SITE_URL}/media/assets/hero-31-bg.avif`,
      `${SITE_URL}/media/assets/Closed%20Treasure%20Chest.svg`,
      `${SITE_URL}/media/placeholder-preview.svg`,
      `${SITE_URL}/media/placeholder-preview.svg`,
    ].join('\n'));
    expect(output.toLowerCase()).not.toContain('watermelon');
  });

  it('is idempotent and preserves escaped JSON string formatting inside source code', () => {
    const code = 'export const msg = "Hello from Watermelon UI\\nLine 2";\nimport "@/components/watermelon-ui/btn";';
    const once = transformRegistryText(code);
    const twice = transformRegistryText(once);
    expect(twice).toBe(once);
    expect(once).toContain('\\nLine 2');
    expect(once).toContain('@/components/melonui/btn');
  });
});

describe('transformRegistryItem', () => {
  it('rewrites item metadata, dependencies, file paths, target paths, and contents while keeping valid JSON', () => {
    const raw = {
      $schema: 'https://ui.shadcn.com/schema/registry-item.json',
      name: 'demo-card',
      type: 'registry:component',
      title: 'Watermelon UI Demo Card',
      description: 'Built by WatermelonCorp at https://ui.watermelon.sh',
      registryDependencies: [
        'button',
        'https://registry.watermelon.sh/r/shared.json',
      ],
      files: [
        {
          path: 'src/components/watermelon-ui/demo-card.tsx',
          target: 'components/watermelon/demo-card.tsx',
          type: 'registry:component',
          content: "import { x } from '@/components/watermelon-ui/x';\nexport const msg = \"Watermelon UI\";\n",
        },
      ],
    };

    const result = transformRegistryItem(raw);
    const reparsed = JSON.parse(JSON.stringify(result));

    expect(reparsed.title).toBe('MelonUI Demo Card');
    expect(reparsed.description).toBe(`Built by MelonUI at ${SITE_URL}`);
    expect(reparsed.registryDependencies).toEqual([
      'button',
      `${SITE_URL}/r/shared.json`,
    ]);
    expect(reparsed.files[0].path).toBe('src/components/melonui/demo-card.tsx');
    expect(reparsed.files[0].target).toBe('components/melonui/demo-card.tsx');
    expect(reparsed.files[0].content).toContain("'@/components/melonui/x'");
    expect(reparsed.files[0].content).toContain('"MelonUI"');
    expect(JSON.stringify(reparsed).toLowerCase()).not.toContain('watermelon');
  });

  it('throws on invalid item missing name', () => {
    expect(() => transformRegistryItem({ files: [] })).toThrow();
  });
});
