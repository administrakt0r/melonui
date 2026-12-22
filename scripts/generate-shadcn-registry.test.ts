import { afterAll, describe, expect, it } from 'bun:test';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import {
  generateShadcnRegistry,
  loadVendoredRegistryItems,
} from './generate-shadcn-registry';

const testDirectory = path.join(import.meta.dir, '.registry-test-output');
const vendorTestDirectory = path.join(import.meta.dir, '.vendor-test-fixture');

afterAll(async () => {
  await rm(testDirectory, { recursive: true, force: true });
  await rm(vendorTestDirectory, { recursive: true, force: true });
});

describe('generateShadcnRegistry', () => {
  it('builds installable original and base variants under components/melonui', async () => {
    await mkdir(testDirectory, { recursive: true });
    const { items, manifest } = await generateShadcnRegistry(
      testDirectory,
      path.join(testDirectory, 'registry.json'),
    );

    expect(items).toHaveLength(778);
    expect(manifest.name).toBe('melonui');
    expect(manifest.homepage).toBe('https://melonui.pages.dev');

    const item = JSON.parse(
      await readFile(
        path.join(testDirectory, 'card-split-accordian.json'),
        'utf8',
      ),
    );

    expect(item.$schema).toBe('https://ui.shadcn.com/schema/registry-item.json');
    expect(item.type).toBe('registry:component');
    expect(item.dependencies).toEqual(
      expect.arrayContaining(['lucide-react', 'motion', 'react-icons', 'react-use-measure']),
    );
    expect(item.files[0].path).toBe('components/melonui/card-split-accordian.tsx');
    expect(item.files[0].content).toContain('export const AccordionApp');

    const baseComponent = JSON.parse(
      await readFile(path.join(testDirectory, 'accordion-1.json'), 'utf8'),
    );
    expect(baseComponent.title).toBe('Accordion 1');
    expect(baseComponent.registryDependencies).toContain('accordion');
    expect(baseComponent.files[0].content).toContain('Accordion');
  });

  it('writes the catalog beside the items so /r/registry.json resolves', async () => {
    await mkdir(testDirectory, { recursive: true });
    const { manifest } = await generateShadcnRegistry(
      testDirectory,
      path.join(testDirectory, 'registry-root.json'),
    );

    const catalog = JSON.parse(
      await readFile(path.join(testDirectory, 'registry.json'), 'utf8'),
    );

    expect(catalog.name).toBe('melonui');
    expect(catalog.homepage).toBe('https://melonui.pages.dev');
    expect(catalog.$schema).toBe('https://ui.shadcn.com/schema/registry.json');
    expect(catalog.items).toHaveLength(manifest.items.length);
    for (const item of catalog.items) {
      for (const file of item.files ?? []) expect(file).not.toHaveProperty('content');
    }

    const root = JSON.parse(
      await readFile(path.join(testDirectory, 'registry-root.json'), 'utf8'),
    );
    expect(root).toEqual(catalog);
  });

  it('loads vendored dashboards and blocks offline without overriding local items', async () => {
    await mkdir(vendorTestDirectory, { recursive: true });
    await writeFile(
      path.join(vendorTestDirectory, 'registry.json'),
      JSON.stringify({ items: [{ name: 'medesk-dashboard' }] }),
    );
    await writeFile(
      path.join(vendorTestDirectory, 'accordion-1.json'),
      JSON.stringify({ name: 'accordion-1', type: 'registry:component', files: [] }),
    );
    await writeFile(
      path.join(vendorTestDirectory, 'medesk-dashboard.json'),
      JSON.stringify({
        name: 'medesk-dashboard',
        type: 'registry:block',
        title: 'Watermelon UI Medesk',
        registryDependencies: ['https://registry.watermelon.sh/r/shared.json'],
        files: [
          {
            path: 'components/watermelon-ui/medesk.tsx',
            type: 'registry:component',
            content: 'export const Brand = "Watermelon UI";',
          },
        ],
      }),
    );

    const items = await loadVendoredRegistryItems(
      new Set(['accordion-1']),
      vendorTestDirectory,
    );

    expect(items.map((item) => item.name)).toEqual(['medesk-dashboard']);
    expect(items[0].title).toBe('MelonUI Medesk');
    expect(items[0].registryDependencies).toEqual([
      'https://melonui.pages.dev/r/shared.json',
    ]);
    expect(items[0].files?.[0].path).toBe('components/melonui/medesk.tsx');
    expect(items[0].files?.[0].content).toContain('"MelonUI"');
  });
});
