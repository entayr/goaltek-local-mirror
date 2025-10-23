import fs from "node:fs";
import path from "node:path";

const cssPath = path.join(process.cwd(), "public", "styles", "overrides.css");
const additions = `#menu-main-menu{white-space:nowrap;flex-wrap:nowrap}
.wd-nav .woodmart-nav-link{font-weight:500;letter-spacing:.02em}
.whb-general-header .container{max-width:1222px}
.menu .btn{white-space:nowrap}
.wd-header-main-nav{overflow:visible}
.wd-tools-element.wd-header-search{display:block}`;

let content = "";
if (fs.existsSync(cssPath)) content = fs.readFileSync(cssPath, "utf8");
if (!content.includes("#menu-main-menu{white-space:nowrap")) {
  content += (content.endsWith("\n") ? "" : "\n") + additions + "\n";
  fs.writeFileSync(cssPath, content);
  console.log("fix-overflows: overrides updated");
} else {
  console.log("fix-overflows: overrides already contain rules");
}
