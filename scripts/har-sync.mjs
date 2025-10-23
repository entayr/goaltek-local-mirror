import fs from "node:fs";
import path from "node:path";
import axios from "axios";

/** CONFIG **/
const HAR_PATH = path.resolve("goaltek.cn.har");
const OUT_ROOT = path.resolve("public/https_/goaltek.cn");

const REQUEST_TIMEOUT_MS = Number(process.env.HAR_TIMEOUT_MS || 300000);
const CONCURRENCY = Number(process.env.HAR_CONCURRENCY || 6);
const RETRIES = Number(process.env.HAR_RETRIES || 2);

const ALLOW_HOSTS = new Set([
  "goaltek.cn","www.goaltek.cn","fonts.googleapis.com","fonts.gstatic.com"
]);

const ALLOW_TYPES = [
  "text/css","text/javascript","application/javascript","application/x-javascript",
  "font/woff2","font/woff","font/ttf","image/png","image/jpeg","image/svg+xml","image/webp"
];

const MUST_HAVE_PATTERNS = [
  "/wp-content/litespeed/",
  "/wp-content/themes/woodmart/",
  "/wp-content/plugins/elementor/",
  "/wp-content/plugins/revslider/",
  "/wp-includes/js/",
  "/wp-content/uploads/",
];

function isAllowed(entry) {
  const u = new URL(entry.request.url);
  if (!ALLOW_HOSTS.has(u.host)) return false;
  const ct = entry.response?.content?.mimeType || "";
  const okType = ALLOW_TYPES.some(t => ct.includes(t)) || MUST_HAVE_PATTERNS.some(p => u.pathname.includes(p));
  return okType;
}

function mapToLocal(u) {
  const parsed = new URL(u);
  const local = path.join(OUT_ROOT, parsed.pathname.replace(/^\//,""));
  return local;
}

async function download(urlStr, outPath) {
  const dir = path.dirname(outPath);
  await fs.promises.mkdir(dir, { recursive: true });
  const resp = await axios.get(urlStr, {
    responseType: "arraybuffer",
    timeout: REQUEST_TIMEOUT_MS,
    validateStatus: (s) => s >= 200 && s < 400,
  });
  await fs.promises.writeFile(outPath, resp.data);
}

try {
  if (!fs.existsSync(HAR_PATH)) {
    console.error("HAR not found:", HAR_PATH);
    process.exit(2);
  }
  const raw = JSON.parse(fs.readFileSync(HAR_PATH, "utf8"));
  const entries = raw.log?.entries ?? [];
  if (!entries.length) {
    console.error("No entries in HAR");
    process.exit(3);
  }
  const list = entries
    .filter(isAllowed)
    .sort((a, b) => new Date(a.startedDateTime) - new Date(b.startedDateTime));

  const seen = new Set();
  const manifest = [];
  for (const e of list) {
    const u = e.request.url;
    if (!u || seen.has(u)) continue;
    seen.add(u);
    manifest.push({ url: u, local: mapToLocal(u) });
  }

  const toDownload = manifest.filter((item) => {
    try {
      const st = fs.statSync(item.local);
      if (st && st.size > 0) {
        console.log(`[har-sync] skip existing: ${item.local}`);
        return false;
      }
    } catch (err) {
      // file missing
    }
    return true;
  });

  let index = 0;
  async function worker() {
    while (index < toDownload.length) {
      const item = toDownload[index++];
      let ok = false;
      let err = null;
      for (let attempt = 0; attempt <= RETRIES && !ok; attempt += 1) {
        try {
          await download(item.url, item.local);
          console.log(`OK  ${item.url}`);
          ok = true;
        } catch (e) {
          err = e;
          console.warn("[har-sync] retry", attempt + 1, item.url);
        }
      }
      if (!ok) {
        console.error("[har-sync] give up", item.url, err?.message || err);
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

  const manifestPath = path.resolve("snapshots/har-assets.json");
  await fs.promises.mkdir(path.dirname(manifestPath), { recursive: true });
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log("\nSaved manifest:", manifestPath, "Total:", manifest.length);
  process.exit(0);
} catch (e) {
  console.error(e);
  process.exit(1);
}
