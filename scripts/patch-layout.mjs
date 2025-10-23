import fs from "node:fs";
import * as cheerio from "cheerio";

const LIVE = fs.readFileSync("snapshots/dom.html", "utf8");
const $ = cheerio.load(LIVE);

const liveLinks = $('link[rel="stylesheet"]').map((_,el)=>$(el).attr("href")).get();
const liveScripts = $('script[src]').map((_,el)=>$(el).attr("src")).get();

const layoutPath = "app/layout.tsx";
let t = fs.readFileSync(layoutPath, "utf8");

const mapUrl = (u) => {
  if (!u) return null;
  if (u.startsWith("//")) u = "https:" + u;
  if (u.startsWith("http")) u = new URL(u).pathname;
  return "/https_/goaltek.cn" + u;
};

const missingCss = liveLinks
  .map(mapUrl)
  .filter(Boolean)
  .filter(href => !t.includes(href));

const missingJs = liveScripts
  .map(mapUrl)
  .filter(Boolean)
  .filter(src => !t.includes(src));

if (missingCss.length) {
  const block = missingCss.map(h => `  <link rel="stylesheet" href="${h}" />`).join("\n") + "\n";
  t = t.replace(/<\/head>/i, block + "</head>");
}

if (missingJs.length) {
  const block = missingJs.map(s => `  <script src="${s}" defer></script>`).join("\n") + "\n";
  t = t.replace(/<\/body>\s*<\/html>/i, block + "</body>\n</html>");
}

if (!t.includes("elementorFrontendConfig")) {
  t = t.replace(/<head>/i, `<head>\n  <script>window.elementorFrontendConfig=window.elementorFrontendConfig||{environment_mode:{edit:false,wp_preview:false,is_script_debug:false},i18n:{},urls:{},breakpoints:{mobile:767,tablet:1024},version:"stub"};</script>`);
}

fs.writeFileSync(layoutPath, t);
console.log("Patched", layoutPath, { addCss: missingCss.length, addJs: missingJs.length });
