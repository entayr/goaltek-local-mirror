import fs from "node:fs";
import path from "node:path";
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

const url = params.url || "http://localhost:3000";
const outDir = params.out ? path.resolve(params.out) : path.resolve("snapshots/audit");
await fs.promises.mkdir(outDir, { recursive: true });

const browser = await puppeteer.launch({ headless: "new", args: ["--no-sandbox"] });
const page = await browser.newPage();

const missing = new Set();
page.on("response", (res) => {
  if (res.status() === 404) {
    const requestUrl = res.url();
    if (requestUrl.includes("/https_/goaltek.cn/")) {
      missing.add(requestUrl);
    }
  }
});

await page.goto(url, { waitUntil: "networkidle2", timeout: 120000 });
await new Promise((resolve) => setTimeout(resolve, 3000));
await browser.close();

const listPath = path.join(outDir, "local-404.txt");
const curlPath = path.join(outDir, "local-404.curl.sh");
const commands = [];
for (const missingUrl of missing) {
  const rel = missingUrl.replace(/^https?:\/\/[^/]+/, "");
  const src = "https://goaltek.cn" + rel.replace("/https_", "");
  const dest = path.join("public", rel);
  const dir = path.dirname(dest);
  commands.push(`mkdir -p "${dir}" && curl -fsSL "${src}" -o "${dest}" || true`);
}
fs.writeFileSync(listPath, Array.from(missing).join("\n"), "utf8");
fs.writeFileSync(curlPath, commands.join("\n") + (commands.length ? "\n" : ""), "utf8");
console.log(`Wrote ${listPath}`);
console.log(`Wrote ${curlPath}`);
