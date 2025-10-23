import { execSync } from "child_process";
execSync("node scripts/crawl-live.mjs",{stdio:"inherit"});
execSync("node scripts/download-assets.mjs",{stdio:"inherit"});
execSync("node scripts/patch-templates.mjs",{stdio:"inherit"});
execSync("node scripts/patch-layout.mjs",{stdio:"inherit"});
console.log("✅ Home page fully synced. You can now run npm run dev -- --port 3000");
