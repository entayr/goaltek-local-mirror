import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, '..', 'public', 'https_', 'goaltek.cn', 'snapshots', 'hero');
const TEMPLATE = path.join(__dirname, '..', 'components', 'TEST-TEMP.HTML');

function absolutize(url) {
  if (!url) return null;
  if (url.startsWith('http')) return url;
  if (url.startsWith('//')) return 'https:' + url;
  return new URL(url, 'https://goaltek.cn/').toString();
}

function sanitizeFilename(u) {
  return u.replace(/[^a-z0-9._-]+/gi, '_');
}

async function download(browser, url, outPath) {
  const page = await browser.newPage();
  const res = await page.goto(url, { waitUntil: 'networkidle2' });
  if (!res || !res.ok()) throw new Error(`HTTP ${res?.status()} for ${url}`);
  const buf = await res.buffer();
  await fs.writeFile(outPath, buf);
  await page.close();
}

async function main() {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();

  // 1) open home and let JS build the slider
  await page.goto('https://goaltek.cn/', { waitUntil: 'networkidle2' });

  // 2) wait for a candidate hero container (try common selectors)
  const SELS = [
    'rs-module',
    '.rev_slider_wrapper',
    '.elementor-widget-slider_revolution',
    '.elementor-location-header .elementor-widget-slider',
    '.elementor-section .swiper',
    '.home .swiper',
  ];

  let foundSel = null;
  for (const s of SELS) {
    const ok = await page.$(s);
    if (ok) {
      foundSel = s;
      break;
    }
  }
  if (!foundSel) throw new Error('Hero slider container not found. Inspect the page selectors.');

  // 3) grab HTML of the container outerHTML (already hydrated by JS)
  const html = await page.$eval(foundSel, (el) => el.outerHTML);

  // 4) collect image URLs used inside hero (src + background-image)
  const imgs = await page.$$eval(`${foundSel} img`, (els) => els.map((e) => e.getAttribute('src')).filter(Boolean));
  const bgImgs = await page.$$eval(`${foundSel} [style*="background-image"]`, (els) => {
    const out = [];
    els.forEach((e) => {
      const s = e.getAttribute('style') || '';
      const m = s.match(/background-image:\s*url\(["']?([^"')]+)["']?\)/i);
      if (m && m[1]) out.push(m[1]);
    });
    return out;
  });
  const urls = Array.from(new Set([...imgs, ...bgImgs].map((u) => absolutize(u)).filter(Boolean)));

  await fs.mkdir(OUT_DIR, { recursive: true });

  // 5) download assets locally and rewrite URLs in HTML to our /https_/goaltek.cn path
  let patched = html;
  for (const u of urls) {
    try {
      const fname = sanitizeFilename(new URL(u).pathname.split('/').slice(-1)[0] || 'asset');
      const localRel = `/https_/goaltek.cn/snapshots/hero/${fname}`;
      const outPath = path.join(OUT_DIR, fname);
      await download(browser, u, outPath);
      const safe = u.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      patched = patched.replace(new RegExp(safe, 'g'), localRel);
    } catch (e) {
      console.warn('Skip asset:', u, e.message);
    }
  }

  // 6) wrap with markers to allow reinsertion
  const wrapped = ['<!-- SNAPSHOT_HERO_START -->', patched, '<!-- SNAPSHOT_HERO_END -->'].join('\n');

  // 7) inject into template right after <main id="main-content">
  const raw = await fs.readFile(TEMPLATE, 'utf8');
  const cleaned = raw.replace(/<!-- SNAPSHOT_HERO_START -->(.|\n|\r)*?<!-- SNAPSHOT_HERO_END -->/g, '');
  const lines = cleaned.split('\n');
  let out = [];
  let inserted = false;
  for (const line of lines) {
    out.push(line);
    if (!inserted && /<main[^>]*id=["']main-content["'][^>]*>/i.test(line)) {
      out.push(wrapped);
      inserted = true;
    }
  }
  if (!inserted) throw new Error('main#main-content not found in TEST-TEMP.HTML');
  await fs.writeFile(TEMPLATE, out.join('\n'), 'utf8');

  await browser.close();
  console.log('Snapshot hero injected into components/TEST-TEMP.HTML');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
