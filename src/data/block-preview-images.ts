// ─── Block Preview Image Configuration ──────────────────────────────────────
//
// Maps each block category slug (lowercase) to its preview image URL parts.
// To add a new category, add an entry here — the rest is automatic.
//
// Image URL pattern:
//   local repo-owned preview asset or `/media/placeholder-preview.svg`

export interface BlockPreviewImageConfig {
  /** URL path segment after the base domain (e.g. "announce", "auth") */
  urlPath: string;
  /** Filename prefix before the number (e.g. "announcement", "auth") */
  filePrefix: string;
  /** Optional direct URL for categories that use a repo-owned preview asset */
  directUrl?: string;
}

/**
 * Registry of preview image configs keyed by **lowercase** category slug.
 *
 * Category slugs come from MDX frontmatter and may have mixed casing
 * (e.g. "Announcement", "FAQ", "CTA"). We normalise to lowercase at lookup.
 */
export const blockPreviewImages: Record<string, BlockPreviewImageConfig> = {
  announcement:  { urlPath: 'announce',     filePrefix: 'announcement' },
  auth:          { urlPath: 'auth',         filePrefix: 'auth' },
  bento:         { urlPath: 'bento',        filePrefix: 'bento', directUrl: '/previews/block-categories/bento.svg' },
  stats:         { urlPath: 'stats',        filePrefix: 'stats' },
  blog:          { urlPath: 'blog',         filePrefix: 'blog' },
  hero:          { urlPath: 'hero',         filePrefix: 'hero' },
  testimonials:  { urlPath: 'testimonial',  filePrefix: 'testimonial' },
  team:          { urlPath: 'team',         filePrefix: 'team' },
  career:        { urlPath: 'career',       filePrefix: 'career' },
  newsletter:    { urlPath: 'news-letter',  filePrefix: 'news-letter' },
  integrations:  { urlPath: 'integration',  filePrefix: 'integration' },
  notification:  { urlPath: 'notification', filePrefix: 'notification' },
  navigation:    { urlPath: 'navigation',   filePrefix: 'navigation' },
  pricing:       { urlPath: 'pricing',      filePrefix: 'pricing' },
  widget:        { urlPath: 'widget',       filePrefix: 'widget' },
  contact:       { urlPath: 'contact',      filePrefix: 'contact' },
  faq:           { urlPath: 'faq',          filePrefix: 'faq' },
  error:         { urlPath: 'error',        filePrefix: 'error' },
  'file-upload': { urlPath: 'file-upload',  filePrefix: 'file-upload' },
  feature:       { urlPath: 'feature',      filePrefix: 'feature' },
  cta:           { urlPath: 'cta',          filePrefix: 'cta' },
  footer:        { urlPath: 'footer',       filePrefix: 'footer' },
};

// All remote upstream previews are replaced with local MelonUI assets.

/**
 * Build the preview image URL for a given block.
 * All previews are captured locally during build into `/previews/generated/blocks/`.
 */
export function getBlockPreviewImageUrl(
  _categorySlug: string,
  blockSlug: string,
): string | null {
  if (!blockSlug) return null;
  return `/previews/generated/blocks/${blockSlug}.webp`;
}
