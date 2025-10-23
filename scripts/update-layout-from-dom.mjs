import fs from "node:fs";
import path from "node:path";
import { JSDOM } from "jsdom";

const argv = process.argv.slice(2);
let src = null;
const options = {
  apply: false,
  preserve: new Set(),
  ensureRs: false,
  ensureSearch: false,
};

for (let i = 0; i < argv.length; i += 1) {
  const token = argv[i];
  if (token === "--apply") {
    options.apply = true;
  } else if (token === "--ensure-rs") {
    options.ensureRs = true;
  } else if (token === "--ensure-search") {
    options.ensureSearch = true;
  } else if (token.startsWith("--preserve")) {
    const value = token.includes("=") ? token.split("=")[1] : argv[i + 1];
    if (value && !value.startsWith("--")) {
      value.split(",").forEach((entry) => options.preserve.add(entry.trim()));
      if (!token.includes("=")) i += 1;
    }
  } else if (token.startsWith("--src=")) {
    src = token.slice(6);
  } else if (!token.startsWith("--") && !src) {
    src = token;
  }
}

if (!src) {
  console.error(
    "Usage: node scripts/update-layout-from-dom.mjs <dom.html> [--apply] [--preserve=Header,Footer,children] [--ensure-rs] [--ensure-search]",
  );
  process.exit(1);
}

const domHtml = fs.readFileSync(path.resolve(src), "utf8");
const { document } = new JSDOM(domHtml).window;

const seenCss = new Set();
const cssLinks = [];
const seenJs = new Set();
const jsScripts = [];

function toLocal(url) {
  if (!url) return null;
  if (url.startsWith("/")) return url;
  if (!/^https?:\/\//i.test(url)) return url;
  const parsed = new URL(url);
  const hostname = parsed.hostname;
  if (hostname && hostname.includes("goaltek.cn")) {
    return `/https_/${hostname}${parsed.pathname}`;
  }
  return url;
}

document.querySelectorAll('link[rel="stylesheet"]').forEach((link) => {
  const href = toLocal(link.getAttribute("href"));
  if (!href) return;
  if (href.includes("recaptcha")) return;
  if (!seenCss.has(href)) {
    seenCss.add(href);
    cssLinks.push(href);
  }
});

document.querySelectorAll("script").forEach((script) => {
  const srcAttr = script.getAttribute("src") || script.getAttribute("data-src");
  const local = toLocal(srcAttr);
  if (!local) return;
  if (local.includes("recaptcha")) return;
  if (!seenJs.has(local)) {
    seenJs.add(local);
    jsScripts.push(local);
  }
});

const requiredScripts = [];
function ensureScript(src) {
  if (!src) return;
  if (!seenJs.has(src)) {
    seenJs.add(src);
    requiredScripts.push(src);
  }
}

if (options.ensureRs) {
  ensureScript("/https_/goaltek.cn/wp-content/plugins/revslider/public/assets/js/rbtools.min.js");
  ensureScript("/https_/goaltek.cn/wp-content/plugins/revslider/public/assets/js/rs6.min.js");
  ensureScript("/scripts/init-revslider.js");
}

if (options.ensureSearch) {
  ensureScript(
    "/https_/goaltek.cn/wp-content/plugins/litespeed-cache/assets/js/instant_click.min.js",
  );
  ensureScript("/scripts/ui-tweaks-2.js");
}

const scriptsOrdered = [...jsScripts, ...requiredScripts];

const layoutPath = path.join(process.cwd(), "app", "layout.tsx");
let layout = fs.readFileSync(layoutPath, "utf8");

const headMatch = layout.match(/<head>[\s\S]*?<\/head>/);
if (!headMatch) {
  console.error("Cannot find <head>...</head> in layout.tsx");
  process.exit(1);
}

const headFragment = headMatch[0];
const headDom = new JSDOM(`<html>${headFragment}</html>`);
const preservedHead = [];
const voidTagPattern = /^(meta|link|base|br|hr|input)$/i;
function normalizeVoidTag(markup) {
  if (!markup) return markup;
  const trimmed = markup.trim();
  if (!trimmed.startsWith("<")) return markup;
  const tagName = trimmed.slice(1, trimmed.indexOf(" ")).replace(/\/?>$/, "");
  if (voidTagPattern.test(tagName) && !trimmed.endsWith("/>")) {
    return `${trimmed.replace(/>$/, "")} />`;
  }
  return trimmed;
}
headDom.window.document.head.childNodes.forEach((node) => {
  if (node.nodeType !== 1) return;
  const tag = node.tagName.toLowerCase();
  if (tag === "link" && node.getAttribute("rel") === "stylesheet") return;
  preservedHead.push(normalizeVoidTag(node.outerHTML.trim()));
});

const filteredCss = cssLinks.filter((href) => href !== "/styles/overrides.css");
const fallbackCssOrder = [
  "/https_/goaltek.cn/wp-content/themes/woodmart/style.css",
  "/https_/goaltek.cn/wp-content/themes/woodmart/css/parts/header.min.css",
  "/https_/goaltek.cn/wp-content/themes/woodmart/css/parts/navigation.min.css",
  "/https_/goaltek.cn/wp-content/themes/woodmart/css/parts/buttons.min.css",
  "/https_/goaltek.cn/wp-content/litespeed/css/190fb4ebe5c262b3f3a6024fe785deec.css",
  "/https_/goaltek.cn/wp-content/litespeed/css/76bb8241697f6a2711dad83e438893b0.css",
  "/https_/goaltek.cn/wp-content/litespeed/css/8e4b845f0634a85e5b46bc34d915d61d.css",
  "/https_/goaltek.cn/wp-content/litespeed/css/5b3e074180c1b3648d5888b2fb8cb986.css",
  "/https_/goaltek.cn/wp-content/litespeed/css/38ce33f07dd9c1fe86705a277d138aad.css",
  "/https_/goaltek.cn/wp-content/litespeed/css/1df2a2fcb6958a21863f36f0c4449398.css",
  "/https_/goaltek.cn/wp-content/litespeed/ucss/407af6f1244046ca5f12488b203a2b0c.css",
];
const cssFinal = [];
fallbackCssOrder.forEach((href) => {
  if (!cssFinal.includes(href)) cssFinal.push(href);
});
filteredCss.forEach((href) => {
  if (!cssFinal.includes(href)) cssFinal.push(href);
});
const headLines = ["      <head>"];
preservedHead.forEach((line) => {
  if (line) headLines.push(`        ${line}`);
});
cssFinal.forEach((href) => {
  headLines.push(`        <link rel="stylesheet" href="${href}" />`);
});
headLines.push('        <link rel="stylesheet" href="/styles/overrides.css" />');
headLines.push("      </head>");
layout = layout.replace(headFragment, headLines.join("\n"));

if (!layout.includes('import Script from "next/script";')) {
  layout = layout.replace(
    /import ".\/globals.css";/,
    'import "./globals.css";\nimport Script from "next/script";',
  );
}

const footerBlockMatch = layout.match(/ {8}<Footer[\s\S]*?<\/body>/);
if (!footerBlockMatch) {
  console.error("Cannot locate <Footer /> block in layout.tsx");
  process.exit(1);
}

function strategyFor(src) {
  if (src.includes("jquery")) return "beforeInteractive";
  return "afterInteractive";
}

const scriptLines = scriptsOrdered.map(
  (src) => `        <Script src="${src}" strategy="${strategyFor(src)}" />`,
);

const footerBlock = [
  "        <Footer />",
  '        <div id="backToTop" />',
  ...scriptLines,
  "      </body>",
].join("\n");

layout = layout.replace(footerBlockMatch[0], footerBlock);

if (options.apply) {
  fs.writeFileSync(layoutPath, layout);
  console.log("layout.tsx updated from DOM snapshot");
} else {
  process.stdout.write(layout);
}
