import fs from "node:fs";

const HAR_PATH = "goaltek.cn.har";
const har = JSON.parse(fs.readFileSync(HAR_PATH, "utf8"));

const urls = new Set();
for (const entry of har.log.entries) {
  const u = entry.request.url;
  if (!u) continue;
  if (/\.(css|js|png|jpg|jpeg|webp|svg|gif|woff2?|ttf|eot|ico)$/i.test(u)) {
    urls.add(u.split("?")[0]);
  }
}
console.log("Found", urls.size, "assets");
fs.writeFileSync("snapshots/har-assets.json", JSON.stringify([...urls], null, 2));
