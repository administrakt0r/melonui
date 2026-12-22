/**
 * Captures real WebP screenshots for every animated component, block, dashboard,
 * and template in MelonUI using the installed headless Chrome via CDP + sharp.
 *
 * Run after `bun run build` so `dist/` is up-to-date:
 *   bun run scripts/capture-previews.mjs
 *
 * Use `--force` to regenerate existing WebPs.
 */
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import sharp from 'sharp';
import { catalog } from '../mcp/catalog.generated';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST_DIR = path.join(ROOT, 'dist');
const OUT_ROOT = path.join(ROOT, 'public/previews/generated');
const CHROME_PATH = process.env.CHROME_PATH || '/usr/bin/google-chrome';
const CONCURRENCY = Number(process.env.PREVIEW_CONCURRENCY || '4');
const FORCE = process.argv.includes('--force');
const ONLY_SMALL = process.argv.includes('--only-small');
const ONLY_HERO = process.argv.includes('--only-hero');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.json': 'application/json; charset=utf-8',
};

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer(async (req, res) => {
      const reqPath = decodeURIComponent((req.url || '/').split('?')[0]);
      let filePath = path.join(DIST_DIR, reqPath === '/' ? 'index.html' : reqPath);
      try {
        const s = await stat(filePath);
        if (s.isDirectory()) filePath = path.join(filePath, 'index.html');
      } catch {
        // SPA fallback
        filePath = path.join(DIST_DIR, 'index.html');
      }
      try {
        const body = await readFile(filePath);
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
        res.end(body);
      } catch {
        res.writeHead(404);
        res.end('Not found');
      }
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.openPromise = new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve);
      this.ws.addEventListener('error', reject);
    });
    this.ws.addEventListener('message', (event) => {
      const msg = JSON.parse(String(event.data));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
        else resolve(msg.result);
      }
    });
  }
  async connect() {
    await this.openPromise;
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  close() {
    this.ws.close();
  }
}

async function waitForDebugPort(port, retries = 40) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (res.ok) return res.json();
    } catch {}
    await Bun.sleep(200);
  }
  throw new Error(`Chrome debug port ${port} never opened`);
}

function buildJobs() {
  const jobs = [];
  for (const item of catalog['animated-components'] || []) {
    jobs.push({
      type: 'animated',
      slug: item.slug,
      out: path.join(OUT_ROOT, 'animated', `${item.slug}.webp`),
      width: 640,
      height: 480,
      scale: 1,
      waitMs: 700,
    });
  }
  for (const item of catalog.blocks || []) {
    jobs.push({
      type: 'block',
      slug: item.slug,
      out: path.join(OUT_ROOT, 'blocks', `${item.slug}.webp`),
      width: 1280,
      height: 720,
      scale: 1,
      waitMs: 550,
    });
  }
  for (const item of catalog.dashboards || []) {
    jobs.push({
      type: 'dashboard',
      slug: item.slug,
      out: path.join(OUT_ROOT, 'dashboards', `${item.slug}.webp`),
      width: 1280,
      height: 720,
      scale: 1,
      waitMs: 800,
    });
  }
  for (const item of catalog.templates || []) {
    jobs.push({
      type: 'template',
      slug: item.slug,
      out: path.join(OUT_ROOT, 'templates', `${item.slug}.webp`),
      width: 1280,
      height: 800,
      scale: 1,
      waitMs: 800,
    });
  }
  return jobs;
}

async function captureJob(cdp, baseUrl, job) {
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: job.width,
    height: job.height,
    deviceScaleFactor: job.scale,
    mobile: false,
  });

  const targetUrl = `${baseUrl}/preview/${job.type}/${job.slug}`;
  await cdp.send('Page.navigate', { url: targetUrl });

  // Wait for #preview-root to mount non-empty content and fonts to settle (max 8s)
  const deadline = Date.now() + 8000;
  while (Date.now() < deadline) {
    const check = await cdp.send('Runtime.evaluate', {
      expression: `(() => {
        const el = document.getElementById('preview-root');
        if (!el || el.children.length === 0) return false;
        const rect = el.firstElementChild.getBoundingClientRect();
        return rect.height > 8 && document.fonts.status === 'loaded';
      })()`,
      returnByValue: true,
    });
    if (check?.result?.value) break;
    await Bun.sleep(150);
  }
  // Wait a moment for Motion/React entrance animations, then finish CSS/Motion states
  await Bun.sleep(ONLY_SMALL ? 1000 : job.waitMs);
  await cdp.send('Runtime.evaluate', {
    expression: `(() => {
      document.getAnimations({ subtree: true }).forEach((a) => {
        try { if (a.playState === 'running' && a.effect?.getComputedTiming?.().iterations === 1) a.finish(); } catch {}
      });
      const root = document.getElementById('preview-root');
      if (root) {
        root.querySelectorAll('[style]').forEach((el) => {
          const st = el.style;
          if (st.opacity !== '' && parseFloat(st.opacity) < 0.99) {
            st.opacity = '1';
          }
          if (st.filter && st.filter.includes('blur')) {
            st.filter = 'none';
          }
        });
      }
    })()`,
  });
  await Bun.sleep(150);

  const shot = await cdp.send('Page.captureScreenshot', { format: 'png' });
  const pngBuffer = Buffer.from(shot.data, 'base64');
  const outWidth = job.type === 'animated' ? 640 : 800;
  const webpBuffer = await sharp(pngBuffer)
    .resize({ width: outWidth, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer();

  await mkdir(path.dirname(job.out), { recursive: true });
  await writeFile(job.out, webpBuffer);
}

async function main() {
  const allJobs = buildJobs();
  let jobs = allJobs;
  if (ONLY_HERO) {
    jobs = allJobs.filter((j) => j.type === 'block' && j.slug.startsWith('hero-'));
  } else if (ONLY_SMALL) {
    const filtered = [];
    for (const j of allJobs) {
      if (!existsSync(j.out)) {
        filtered.push(j);
        continue;
      }
      const s = await stat(j.out);
      if (s.size < 1200 || j.type === 'template') filtered.push(j);
    }
    jobs = filtered;
  } else if (!FORCE) {
    jobs = allJobs.filter((j) => !existsSync(j.out));
  }
  console.log(`Total preview targets: ${allJobs.length}, to capture: ${jobs.length}`);
  if (jobs.length === 0) return;

  const { server, port } = await startStaticServer();
  const baseUrl = `http://127.0.0.1:${port}`;
  const debugPort = 9222 + Math.floor(Math.random() * 500);

  const chrome = spawn(
    CHROME_PATH,
    [
      '--headless=new',
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu',
      '--disable-background-timer-throttling',
      '--disable-renderer-backgrounding',
      '--disable-backgrounding-occluded-windows',
      '--hide-scrollbars',
      `--remote-debugging-port=${debugPort}`,
      '--window-size=1280,720',
      'about:blank',
    ],
    { stdio: 'ignore' },
  );

  let done = 0;
  let failed = 0;
  try {
    await waitForDebugPort(debugPort);

    // Open CONCURRENCY tabs
    const targets = [];
    for (let i = 0; i < Math.min(CONCURRENCY, jobs.length); i++) {
      const res = await fetch(`http://127.0.0.1:${debugPort}/json/new?about:blank`, { method: 'PUT' });
      const info = await res.json();
      const cdp = new CDPClient(info.webSocketDebuggerUrl);
      await cdp.connect();
      await cdp.send('Page.enable');
      await cdp.send('Runtime.enable');
      // Force light-ish crisp default theme or leave system default
      await cdp.send('Emulation.setEmulatedMedia', {
        features: [{ name: 'prefers-color-scheme', value: 'light' }],
      });
      targets.push(cdp);
    }

    let cursor = 0;
    async function worker(cdp) {
      while (true) {
        const idx = cursor++;
        if (idx >= jobs.length) break;
        const job = jobs[idx];
        try {
          await captureJob(cdp, baseUrl, job);
          done++;
          if (done % 25 === 0 || done === jobs.length) {
            console.log(`Captured ${done}/${jobs.length} (failed: ${failed})`);
          }
        } catch (err) {
          failed++;
          console.warn(`Failed ${job.type}/${job.slug}:`, err?.message || err);
        }
      }
    }

    await Promise.all(targets.map((cdp) => worker(cdp)));
    for (const cdp of targets) cdp.close();
  } finally {
    chrome.kill('SIGTERM');
    server.close();
  }
  console.log(`Done. Captured: ${done}, Failed: ${failed}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
