import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer";
import sharp from "sharp";
import pixelmatch from "pixelmatch";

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

if (!params.url1 || !params.url2 || !params.out) {
  console.error("Usage: node scripts/compare-screens.mjs --url1=... --url2=... --out dir");
  process.exit(1);
}

await fs.promises.mkdir(params.out, { recursive: true });

async function capture(url, outPath) {
  const browser = await puppeteer.launch({
    headless: "new",
    defaultViewport: { width: 1440, height: 900 },
  });
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "networkidle2", timeout: 120000 });
  await new Promise((resolve) => setTimeout(resolve, 2500));
  await page.screenshot({ path: outPath, fullPage: false });
  await browser.close();
}

const livePath = path.join(params.out, "live.png");
const localPath = path.join(params.out, "local.png");
const diffPath = path.join(params.out, "diff.png");

await capture(params.url1, livePath);
await capture(params.url2, localPath);

const liveImage = sharp(livePath).ensureAlpha();
const localImage = sharp(localPath).ensureAlpha();
const { width, height } = await liveImage.metadata();
if (!width || !height) {
  throw new Error("Unable to read screenshot dimensions for diff");
}
const buf1 = await liveImage.raw().toBuffer();
const buf2 = await localImage.raw().toBuffer();
const channelCount = 4;
const diff = Buffer.alloc(width * height * channelCount);
const mismatched = pixelmatch(buf1, buf2, diff, width, height, { threshold: 0.1 });
await sharp(diff, { raw: { width, height, channels: channelCount } })
  .png()
  .toFile(diffPath);
console.log(`Pixel diff mismatched: ${mismatched}`);
