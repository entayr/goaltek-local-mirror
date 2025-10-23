import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import axios from "axios";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const notFoundList = path.join(root, "snapshots", "local-404.txt");
const remapPath = path.join(root, "snapshots", "assets-remap.json");

const PUB_ROOT = path.join(root, "public", "https_/goaltek.cn");
const ORIGIN = "https://goaltek.cn";

function ensureDirFor(p) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
}

async function tryDownload(url, outFile) {
  try {
    const res = await axios.get(url, { responseType: "arraybuffer", timeout: 20000, maxRedirects: 5 });
    ensureDirFor(outFile);
    fs.writeFileSync(outFile, res.data);
    return true;
  } catch (e) {
    return false;
  }
}

function transparentPNG() {
  return Buffer.from(
    "89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000a49444154789c636000000200015a0b2a0000000049454e44ae426082",
    "hex"
  );
}

async function main() {
  const remap = {};
  if (!fs.existsSync(notFoundList)) {
    console.log("No snapshots/local-404.txt; nothing to do.");
    fs.writeFileSync(remapPath, JSON.stringify(remap, null, 2));
    return;
  }

  const lines = fs.readFileSync(notFoundList, "utf8")
    .split("\n")
    .map(s => s.trim())
    .filter(Boolean);

  const targets = lines.filter(p =>
    p.startsWith("/https_/goaltek.cn/wp-content/uploads/") ||
    p.startsWith("/https_/goaltek.cn/snapshots/hero/")
  );

  for (const localURL of targets) {
    const rel = localURL.replace(/^\/https_\/goaltek\.cn\//, "");
    const outFile = path.join(PUB_ROOT, rel);

    if (fs.existsSync(outFile)) continue;

    const urlPath = "/" + rel;

    const variants = new Set();
    variants.add(ORIGIN + urlPath);

    const m = urlPath.match(/^(.*)-\d+x\d+(\.\w{3,4})$/i);
    if (m) {
      variants.add(ORIGIN + m[1] + m[2]);
      variants.add(ORIGIN + m[1] + "-scaled" + m[2]);
    } else {
      const scaled = urlPath.replace(/(\.\w{3,4})$/, "-scaled$1");
      if (scaled !== urlPath) variants.add(ORIGIN + scaled);
    }

    if (/\.(jpg|jpeg)$/i.test(urlPath)) {
      variants.add(ORIGIN + urlPath.replace(/\.(jpg|jpeg)$/i, ".webp"));
    } else if (/\.webp$/i.test(urlPath)) {
      variants.add(ORIGIN + urlPath.replace(/\.webp$/i, ".jpg"));
    }

    let ok = false;
    for (const v of variants) {
      if (await tryDownload(v, outFile)) {
        remap[localURL] = localURL;
        ok = true;
        console.log("Downloaded:", v, "->", localURL);
        break;
      }
    }

    if (!ok) {
      ensureDirFor(outFile);
      fs.writeFileSync(outFile, transparentPNG());
      remap[localURL] = localURL + "  # placeholder";
      console.warn("Placeholder created for:", localURL);
    }
  }

  fs.writeFileSync(remapPath, JSON.stringify(remap, null, 2));
  console.log("Wrote remap:", remapPath);
}

main().catch(e => {
  console.error(e);
  process.exit(1);
});
