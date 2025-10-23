import fs from "node:fs";
import path from "node:path";
import { JSDOM } from "jsdom";
import htmldiff from "htmldiff-js";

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

if (!params.a || !params.b || !params.out) {
  console.error("Usage: node scripts/diff-html.mjs --a pathA --b pathB --out outDir");
  process.exit(1);
}

const htmlA = fs.readFileSync(params.a, "utf8");
const htmlB = fs.readFileSync(params.b, "utf8");
const diffModule = htmldiff?.default ?? htmldiff;
let diff;
if (diffModule && typeof diffModule.execute === "function") {
  diff = diffModule.execute(htmlA, htmlB);
} else if (typeof diffModule === "function") {
  diff = diffModule(htmlA, htmlB);
} else {
  console.error("Unable to load htmldiff-js function");
  process.exit(1);
}

await fs.promises.mkdir(params.out, { recursive: true });
fs.writeFileSync(
  path.join(params.out, "diff.html"),
  `<!DOCTYPE html><html><head><meta charset="utf-8"><title>HTML Diff</title><style>ins{background:#c6ffe0;text-decoration:none;}del{background:#ffd4d4;text-decoration:none;}</style></head><body>${diff}</body></html>`,
);

const domA = new JSDOM(htmlA);
const domB = new JSDOM(htmlB);
const selectors = [
  "header .whb-main-header",
  "nav#menu-main-menu",
  ".rev_slider_wrapper",
  ".elementor-section",
  ".footer-container",
];
const missing = [];
for (const sel of selectors) {
  const nodesA = Array.from(domA.window.document.querySelectorAll(sel));
  if (!nodesA.length) continue;
  const nodesB = Array.from(domB.window.document.querySelectorAll(sel));
  if (!nodesB.length) {
    missing.push({ selector: sel, count: nodesA.length });
  }
}
fs.writeFileSync(path.join(params.out, "nodes-missing.json"), JSON.stringify(missing, null, 2));
