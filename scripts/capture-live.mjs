import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer";
import * as cheerio from "cheerio";

const URL = "https://goaltek.cn/";
const OUT_DIR = "snapshots";
const DOM_FILE = path.join(OUT_DIR, "dom.html");
const ASSETS_FILE = path.join(OUT_DIR, "assets.json");

const collectAssetUrls = ($) => {
  const set = new Set();

  $('link[rel="stylesheet"]').each((_, el) => {
    const href = $(el).attr("href");
    if (href && !href.startsWith("data:")) set.add(href);
  });

  $("script[src]").each((_, el) => {
    const src = $(el).attr("src");
    if (src && !src.startsWith("data:")) set.add(src);
  });

  $("img[src], source[src], image[href], use[xlink\\:href]").each((_, el) => {
    const src = $(el).attr("src") || $(el).attr("href") || $(el).attr("xlink:href");
    if (src && !src.startsWith("data:")) set.add(src);
  });

  $('[style*="background"]').each((_, el) => {
    const s = ($(el).attr("style") || "");
    const m = [...s.matchAll(/url\(([^)]+)\)/gi)];
    m.forEach(mm => {
      let u = mm[1].trim().replace(/^['"]|['"]$/g, "");
      if (u && !u.startsWith("data:")) set.add(u);
    });
  });

  return [...set];
};

const absolutize = (u) => {
  if (u.startsWith("//")) return "https:" + u;
  if (u.startsWith("http")) return u;
  if (u.startsWith("/")) return "https://goaltek.cn" + u;
  return new URL(u, URL).toString();
};

(async () => {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const browser = await puppeteer.launch({ headless: "new" });
  const page = await browser.newPage();
  await page.setUserAgent("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36");
  await page.goto(URL, { waitUntil: "networkidle0", timeout: 90000 });

  const html = await page.evaluate(() => document.documentElement.outerHTML);
  fs.writeFileSync(DOM_FILE, html, "utf8");

  const $ = cheerio.load(html);
  const raw = collectAssetUrls($);
  const assets = raw.map(absolutize);
  fs.writeFileSync(ASSETS_FILE, JSON.stringify(assets, null, 2), "utf8");

  await browser.close();
  console.log("Captured:", { DOM_FILE, ASSETS_FILE, count: assets.length });
})();
