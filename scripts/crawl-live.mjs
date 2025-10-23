import fs from "fs";
import path from "path";
import puppeteer from "puppeteer";

const BASE = "https://goaltek.cn/";
const OUT = path.join(process.cwd(), "snapshots");
await fs.promises.mkdir(OUT, { recursive: true });

const browser = await puppeteer.launch({ headless: true, defaultViewport: { width: 1920, height: 1080 } });
const page = await browser.newPage();
const assets = [];

page.on("response", async (res) => {
  try {
    const url = res.url();
    const ct = res.headers()["content-type"] || "";
    const status = res.status();
    if (!url.startsWith(BASE)) return;
    if (status !== 200 && status !== 304) return;
    assets.push({ url, type: ct, status });
  } catch {}
});

await page.goto(BASE, { waitUntil: "networkidle2" });
await new Promise((resolve) => setTimeout(resolve, 5000));

const html = await page.content();
await fs.promises.writeFile(path.join(OUT, "home.dom.after.html"), html, "utf8");
await fs.promises.writeFile(path.join(OUT, "home.png"), await page.screenshot({ fullPage: true }));
await fs.promises.writeFile(path.join(OUT, "assets.json"), JSON.stringify(assets, null, 2));
await browser.close();
