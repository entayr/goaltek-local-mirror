import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer";

const argv = process.argv.slice(2);
const params = {};
for (let i = 0; i < argv.length; i += 1) {
  const key = argv[i];
  if (key.startsWith("--")) {
    const value = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[i + 1] : true;
    params[key.slice(2)] = value;
    if (value !== true) i += 1;
  }
}

if (!params.url || !params.out) {
  console.error("Usage: node scripts/snapshot.mjs --url <url> --out <dir> [--wait ms]");
  process.exit(1);
}

const WAIT = Number(params.wait || 2500);
const OUT_DIR = path.resolve(params.out);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

await fs.promises.mkdir(OUT_DIR, { recursive: true });

const browser = await puppeteer.launch({ headless: "new", defaultViewport: { width: 1440, height: 900 } });
const page = await browser.newPage();
await page.goto(params.url, { waitUntil: "networkidle2", timeout: 120000 });
await new Promise(resolve => setTimeout(resolve, WAIT));

const html = await page.evaluate(() => document.documentElement.outerHTML);
await fs.promises.writeFile(path.join(OUT_DIR, "dom.html"), html, "utf8");
await page.screenshot({ path: path.join(OUT_DIR, "screenshot.png"), fullPage: true });

const perf = await page.evaluate(() => performance.getEntriesByType("resource"));
await fs.promises.writeFile(path.join(OUT_DIR, "har.json"), JSON.stringify(perf, null, 2));

await browser.close();
