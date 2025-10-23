import fs from "node:fs";
import path from "node:path";
import axios from "axios";

const ASSETS = JSON.parse(fs.readFileSync("snapshots/har-assets.json", "utf8"));
const ROOT = "public/https_/goaltek.cn";

const toLocalPath = (url) => {
  const u = new URL(url);
  let p = u.pathname;
  if (p.endsWith("/")) p += "index.html";
  return path.join(ROOT, p);
};

const run = async () => {
  for (const url of ASSETS) {
    try {
      const out = toLocalPath(url);
      fs.mkdirSync(path.dirname(out), { recursive: true });
      const res = await axios.get(url, {
        responseType: "arraybuffer",
        timeout: 60000,
        validateStatus: (s) => s < 400,
      });
      fs.writeFileSync(out, res.data);
      console.log("OK", url);
    } catch (e) {
      console.warn("SKIP", url, e.response?.status || e.message);
    }
  }
};
run();
