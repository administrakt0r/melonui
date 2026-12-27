import { existsSync } from 'node:fs';
import path from 'node:path';

export const SITE_URL = 'https://melonui.pages.dev';
export const REPO_URL = 'https://github.com/administrakt0r/melonui';
export const BRAND_NAME = 'MelonUI';
export const REGISTRY_NAME = 'melonui';
export const REGISTRY_NAMESPACE = '@melonui';
export const CONTACT_EMAIL = 'hello@melonui.pages.dev';

const LOCAL_ASSETS_DIR = path.resolve(import.meta.dirname, '../public/media/assets');

const AVATAR_ASSET_MAP: Record<string, string> = {
  'wm_ben.png': `${SITE_URL}/media/avatar-ben.svg`,
  'wm_alex.png': `${SITE_URL}/media/avatar-alex.svg`,
  'alex.png': `${SITE_URL}/media/avatar-alex.svg`,
  'wm_olivia.png': `${SITE_URL}/media/avatar-olivia.svg`,
  'wm_mia.png': `${SITE_URL}/media/avatar-mia.svg`,
  'wm_emma.png': `${SITE_URL}/media/avatar-emma.svg`,
  'avatar-17.png': `${SITE_URL}/media/avatar-alex.svg`,
};

function hasLocalAsset(assetPath: string): boolean {
  let decoded = assetPath;
  try {
    decoded = decodeURIComponent(assetPath);
  } catch {
    // keep raw path if malformed escape
  }
  const resolved = path.resolve(LOCAL_ASSETS_DIR, decoded);
  if (!resolved.startsWith(LOCAL_ASSETS_DIR + path.sep)) {
    return false;
  }
  return existsSync(resolved);
}

function rewriteAssetUrl(match: string, assetPath: string): string {
  if (hasLocalAsset(assetPath)) {
    return `${SITE_URL}/media/assets/${assetPath}`;
  }
  const filename = assetPath.split('/').pop() ?? '';
  if (filename in AVATAR_ASSET_MAP) {
    return AVATAR_ASSET_MAP[filename];
  }
  if (/avatar|profile|user|person/i.test(filename)) {
    return `${SITE_URL}/media/avatar-alex.svg`;
  }
  if (match.toLowerCase().endsWith('.mp4')) {
    return `${SITE_URL}/media/placeholder-preview.svg`;
  }
  return `${SITE_URL}/media/placeholder-preview.svg`;
}

/**
 * Repeatable text transform applied to registry payloads and metadata.
 * Safe across code strings, JSON-escaped text, URLs, and file paths.
 */
export function transformRegistryText(input: string): string {
  let out = input;

  // 1. Upstream asset CDN URLs -> self-hosted /media/assets (with fallback placeholders for unvendored files)
  out = out.replace(
    /https?:\/\/assets\.watermelon\.sh\/(lp-hero-)?(?=\$\{)/gi,
    (_m, prefix: string | undefined) => `${SITE_URL}/media/assets/${prefix ?? ''}`,
  );
  out = out.replace(
    /https?:\/\/assets\.watermelon\.sh\/([a-zA-Z0-9._/%-]+)/gi,
    rewriteAssetUrl,
  );
  out = out.replace(/https?:\/\/assets\.watermelon\.sh\/?/gi, `${SITE_URL}/media/placeholder-preview.svg`);

  // 2. GitHub / social / contact links
  out = out.replace(
    /https?:\/\/github\.com\/WatermelonCorp\/(?:watermelon-platform|watermellon-registry|watermelonHQ)(?:\/[a-zA-Z0-9._/-]*)?/gi,
    REPO_URL,
  );
  out = out.replace(/https?:\/\/github\.com\/WatermelonCorp\b/gi, REPO_URL);
  out = out.replace(
    /https?:\/\/(?:x|twitter)\.com\/watermelonui(?:\/[a-zA-Z0-9._/-]*)?/gi,
    REPO_URL,
  );
  out = out.replace(/hello@watermelon\.sh/gi, CONTACT_EMAIL);
  out = out.replace(/[a-zA-Z0-9._%+-]+@watermelon\.(?:sh|io|com)/gi, CONTACT_EMAIL);

  // 3. Registry, site, MCP, and alternate domains
  out = out.replace(/https?:\/\/registry\.watermelon\.sh\b/gi, SITE_URL);
  out = out.replace(/https?:\/\/ui\.watermelon\.sh\b/gi, SITE_URL);
  out = out.replace(/https?:\/\/mcp\.watermelon\.sh(?:\/[a-zA-Z0-9._/-]*)?/gi, SITE_URL);
  out = out.replace(/https?:\/\/www\.watermelon\.sh\b/gi, SITE_URL);
  out = out.replace(/https?:\/\/watermelon\.sh\b/gi, SITE_URL);
  out = out.replace(/https?:\/\/watermelon-ui\.com\b/gi, SITE_URL);
  out = out.replace(/https?:\/\/watermelon\.(?:io|xyz|co)\b/gi, SITE_URL);
  out = out.replace(/\bregistry\.watermelon\.sh\b/gi, 'melonui.pages.dev');
  out = out.replace(/\bui\.watermelon\.sh\b/gi, 'melonui.pages.dev');
  out = out.replace(/\bwatermelon\.sh\b/gi, 'melonui.pages.dev');
  out = out.replace(/\bwatermelon\.io\b/gi, 'melonui.pages.dev');

  // 4. Component install paths & imports
  out = out.replace(
    /components\/(?:watermelon-ui|watermelonoriginalassets|watermelon)(?=\/|$|['"`\s])/gi,
    'components/melonui',
  );
  out = out.replace(
    /watermellon-registry/gi,
    REGISTRY_NAME,
  );

  // 5. Brand strings & identifiers
  out = out.replace(/WatermelonCorp/g, BRAND_NAME);
  out = out.replace(/watermeloncorp/gi, REGISTRY_NAME);
  out = out.replace(/Watermelon\s+UI/gi, BRAND_NAME);
  out = out.replace(/WatermelonUI/g, BRAND_NAME);
  out = out.replace(/watermelon-ui/gi, REGISTRY_NAME);
  out = out.replace(/watermelonui/gi, REGISTRY_NAME);
  out = out.replace(/Watermelon([A-Z][A-Za-z0-9_]*)/g, 'Melon$1');
  out = out.replace(/\bWATERMELON\b/g, 'MELONUI');
  out = out.replace(/\bWatermellon\b/g, BRAND_NAME);
  out = out.replace(/\bwatermellon\b/g, REGISTRY_NAME);
  out = out.replace(/\bWatermelon\b/g, BRAND_NAME);
  out = out.replace(/\bwatermelon\b/g, REGISTRY_NAME);

  return out;
}

type RegistryFileEntry = {
  path: string;
  type: string;
  content?: string;
  target?: string;
  [key: string]: unknown;
};

/**
 * Field-aware transform for a shadcn registry item object.
 * Guarantees valid structure and transforms metadata, dependencies, paths, and file contents.
 */
export function transformRegistryItem<T extends Record<string, unknown>>(item: T): T {
  if (!item || typeof item.name !== 'string' || !item.name.trim()) {
    throw new Error('Registry item must have a non-empty string "name" field.');
  }

  const transformed: Record<string, unknown> = { ...item };

  if (typeof transformed.title === 'string') {
    transformed.title = transformRegistryText(transformed.title);
  }
  if (typeof transformed.description === 'string') {
    transformed.description = transformRegistryText(transformed.description);
  }
  if (typeof transformed.author === 'string') {
    transformed.author = BRAND_NAME;
  }
  if (Array.isArray(transformed.registryDependencies)) {
    transformed.registryDependencies = transformed.registryDependencies.map((dep) =>
      typeof dep === 'string' ? transformRegistryText(dep) : dep,
    );
  }
  if (Array.isArray(transformed.files)) {
    transformed.files = (transformed.files as RegistryFileEntry[]).map((file) => {
      const nextFile: RegistryFileEntry = { ...file };
      if (typeof nextFile.path === 'string') {
        nextFile.path = transformRegistryText(nextFile.path);
      }
      if (typeof nextFile.target === 'string') {
        nextFile.target = transformRegistryText(nextFile.target);
      }
      if (typeof nextFile.content === 'string') {
        nextFile.content = transformRegistryText(nextFile.content);
      }
      return nextFile;
    });
  }
  if (typeof transformed.docs === 'string') {
    transformed.docs = transformRegistryText(transformed.docs);
  }

  return transformed as T;
}
