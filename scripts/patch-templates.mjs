import fs from "fs";
import path from "path";
import { parse } from "node-html-parser";

const html = fs.readFileSync("snapshots/home.dom.after.html", "utf8");
const root = parse(html);
const hero = root.querySelector(".rev_slider_wrapper")?.toString() || "<!-- hero missing -->";
const tpl = path.join("components", "TEST-TEMP.HTML");
let content = fs.readFileSync(tpl, "utf8");
content = content.replace(/(id=["']main-content["'][^>]*>)/i, `$1\n<!-- LIVE_HERO_START -->\n${hero}\n<!-- LIVE_HERO_END -->`);
fs.writeFileSync(tpl, content);
console.log("✅ Injected hero section");
