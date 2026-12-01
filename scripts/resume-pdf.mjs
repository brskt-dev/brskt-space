#!/usr/bin/env node
// resume-pdf.mjs: exports the unlisted résumé pages (/pt/curriculo/, /en/resume/) to PDF.
//
//   npm run resume:pdf        build the site, then write resume-pdf/*.pdf
//   node scripts/resume-pdf.mjs [--dist <path>] [--out <dir>]   (uses an existing build)
//
// Serves dist/ on a local port and prints each page with headless Chromium, using the page's
// own print rules (A4, only the sheet). The PDF is tagged and keeps real, selectable text,
// which is what ATS parsers read. Needs Playwright with Chromium:
//   npm i --no-save playwright && npx playwright install chromium
// (or a global install: `npm i -g playwright`).

import { createServer } from 'node:http';
import { mkdir, readFile, stat } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const PAGES = [
  { path: '/pt/curriculo/', file: 'Bruno-Anhezini-Curriculo-PT.pdf' },
  { path: '/en/resume/', file: 'Bruno-Anhezini-Resume-EN.pdf' },
];

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { values: args } = parseArgs({ options: { dist: { type: 'string' }, out: { type: 'string' } } });
const DIST = path.resolve(args.dist ?? path.join(root, 'dist'));
const OUT = path.resolve(args.out ?? path.join(root, 'resume-pdf'));

async function loadPlaywright() {
  try {
    return await import('playwright');
  } catch {
    try {
      const globalRoot = execSync('npm root -g', { encoding: 'utf8' }).trim();
      return createRequire(path.join(globalRoot, '/'))('playwright');
    } catch {
      console.error('resume-pdf: Playwright not found. Run: npm i --no-save playwright && npx playwright install chromium');
      process.exit(1);
    }
  }
}

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
};

const server = createServer(async (req, res) => {
  try {
    let file = path.join(DIST, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (!file.startsWith(DIST)) throw new Error('outside dist');
    if ((await stat(file)).isDirectory()) file = path.join(file, 'index.html');
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream' });
    res.end(await readFile(file));
  } catch {
    res.writeHead(404).end();
  }
});

await stat(path.join(DIST, 'pt/curriculo/index.html')).catch(() => {
  console.error(`resume-pdf: no résumé in ${DIST}. Run \`npm run build\` first (or \`npm run resume:pdf\`).`);
  process.exit(1);
});

const { chromium } = await loadPlaywright();
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;
await mkdir(OUT, { recursive: true });

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  // count.js would try to reach GoatCounter; it ignores localhost anyway, so skip the request.
  await page.route('https://gc.zgo.at/**', (route) => route.abort());
  for (const p of PAGES) {
    await page.goto(origin + p.path, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const target = path.join(OUT, p.file);
    await page.pdf({ path: target, format: 'A4', preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
    console.log(`resume-pdf: ${path.relative(root, target)}`);
  }
} finally {
  await browser.close();
  server.close();
}
