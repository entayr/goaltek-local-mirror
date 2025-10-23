import fs from "node:fs";
import path from "node:path";

const argv = process.argv.slice(2);
const options = {
  apply: false,
  preserve: new Set(),
  ensureRs: false,
  ensureSearch: false,
};

let harPath = "goaltek.cn.har";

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
  } else if (token.startsWith("--har=")) {
    harPath = token.slice(6);
  } else if (!token.startsWith("--")) {
    harPath = token;
  }
}

if (!fs.existsSync(harPath)) {
  console.error(`HAR file not found: ${harPath}`);
  process.exit(1);
}

const har = JSON.parse(fs.readFileSync(harPath, "utf8"));
const entries = [...(har?.log?.entries || [])].sort(
  (a, b) => new Date(a.startedDateTime) - new Date(b.startedDateTime),
);

const cssLinks = [];
const jsScripts = [];
const seenCss = new Set();
const seenJs = new Set();

function toLocal(url) {
  if (!url) return null;
  if (url.startsWith("/")) return url;
  if (!/^https?:\/\//i.test(url)) return url;
  const parsed = new URL(url);
  if (parsed.hostname && parsed.hostname.includes("goaltek.cn")) {
    return `/https_/${parsed.hostname}${parsed.pathname}`;
  }
  return url;
}

entries.forEach((entry) => {
  const url = entry.request?.url;
  if (!url) return;
  const local = toLocal(url);
  if (!local) return;
  if (local.includes("recaptcha")) return;
  if (/\.(css)(\?.*)?$/i.test(url)) {
    if (!seenCss.has(local)) {
      seenCss.add(local);
      cssLinks.push(local);
    }
  } else if (/\.(js)(\?.*)?$/i.test(url)) {
    if (!seenJs.has(local)) {
      seenJs.add(local);
      jsScripts.push(local);
    }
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
const voidTagPattern = /^(meta|link|base|br|hr|input)$/i;
function normalizeVoidTag(markup) {
  if (!markup) return markup;
  const trimmed = markup.trim();
  if (!trimmed.startsWith("<")) return markup;
  const [firstToken] = trimmed.slice(1).split(/\s+/);
  const tagName = firstToken?.replace(/\/?>$/, "") ?? "";
  if (voidTagPattern.test(tagName) && !trimmed.endsWith("/>")) {
    return `${trimmed.replace(/>$/, "")} />`;
  }
  return trimmed;
}

const preserved = headFragment
  .split("\n")
  .map((line) => line.trim())
  .filter((line) => line && !line.startsWith("</head>"))
  .filter(
    (line) =>
      !line.startsWith('<link rel="stylesheet"') && !line.startsWith("<link rel='stylesheet'"),
  )
  .filter((line) => !line.includes("/styles/overrides.css"))
  .map(normalizeVoidTag);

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
preserved.forEach((line) => headLines.push(`        ${line}`));
cssFinal.forEach((href) => headLines.push(`        <link rel="stylesheet" href="${href}" />`));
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
  console.log("layout.tsx updated from HAR");
} else {
  process.stdout.write(layout);
}
