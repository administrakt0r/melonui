import { cp, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { generateShadcnRegistry } from './generate-shadcn-registry';

const ROOT = path.resolve(import.meta.dirname, '..');
const VENDOR_DIR = path.join(ROOT, 'vendor/upstream-registry');
const UPSTREAM_REPO =
  process.env.MELONUI_UPSTREAM_REGISTRY_REPO ??
  'https://github.com/WatermelonCorp/watermellon-registry.git';

async function main() {
  const tempRoot = await mkdtemp(path.join(tmpdir(), 'melonui-sync-'));
  const cloneDir = path.join(tempRoot, 'registry');

  try {
    console.log(`Cloning ${UPSTREAM_REPO} ...`);
    execFileSync('git', ['clone', '--depth', '1', UPSTREAM_REPO, cloneDir], {
      stdio: 'inherit',
    });

    await rm(path.join(VENDOR_DIR, 'r'), { recursive: true, force: true });
    await cp(path.join(cloneDir, 'public/r'), path.join(VENDOR_DIR, 'r'), {
      recursive: true,
    });

    console.log('Rebuilding MelonUI registry from refreshed snapshots ...');
    const { items } = await generateShadcnRegistry(undefined, undefined, {
      includeVendored: true,
    });
    console.log(`Synced and generated ${items.length} MelonUI registry items.`);
  } finally {
    await rm(tempRoot, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
