import { chromium } from "playwright";
import fs from "node:fs";
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";

const SITES = [
  { name: "orig", url: "https://goaltek.cn/" },
  { name: "local", url: "http://localhost:3000/" },
];

const OUT = "./.snap";
fs.mkdirSync(OUT, { recursive: true });

const viewport = { width: 1440, height: 900 };

const browser = await chromium.launch();
const page = await browser.newPage({ viewport });

for (const s of SITES) {
  await page.goto(s.url, { waitUntil: "networkidle" });
  // отключим анимации, чтобы не «шумели»
  await page.addStyleTag({ content: `*{animation: none !important; transition: none !important}` });
  await page.screenshot({ path: `${OUT}/${s.name}.png`, fullPage: true });
}
await browser.close();

const img1 = PNG.sync.read(fs.readFileSync(`${OUT}/orig.png`));
const img2 = PNG.sync.read(fs.readFileSync(`${OUT}/local.png`));
const { width, height } = img1;
const diff = new PNG({ width, height });
const mismatched = pixelmatch(img1.data, img2.data, diff.data, width, height, { threshold: 0.1 });
fs.writeFileSync(`${OUT}/diff.png`, PNG.sync.write(diff));
console.log(`Diff pixels: ${mismatched}. See ${OUT}/diff.png`);
