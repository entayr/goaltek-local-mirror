// /Users/entayr/goaltek-local/frontend/app/page.tsx
import fs from "node:fs";
import path from "node:path";

import HeroMock from "@/components/HeroMock";

// Codex: тянем зеркальный HTML главной страницы WP и рендерим его как есть,
// но с локальными путями вместо https://goaltek.cn для ассетов.
const HOME_TEMPLATE_PATH = path.join(process.cwd(), "components", "TEST-TEMP.HTML");

const homeMarkup = (() => {
  try {
    const rawHtml = fs.readFileSync(HOME_TEMPLATE_PATH, "utf8");
    const regex = new RegExp(
      "<main[^>]*id=[\"\\']main-content[\"\\'][^>]*>([\\s\\S]*?)<\\/main>",
      "i",
    );
    const match = rawHtml.match(regex);

    if (!match) {
      return "";
    }

    // ✅ заменили регулярку на обычную строковую замену
    return match[1].replaceAll("https://goaltek.cn", "/https_/goaltek.cn");
  } catch (error) {
    console.error("Codex: failed to load TEST-TEMP.HTML", error);
    return "";
  }
})();

export default function HomePage() {
  if (!homeMarkup) {
    return (
      <>
        <HeroMock />
        <main className="wd-content-layout content-layout-wrapper container" role="main">
          {/* Codex: fallback – покажем заглушку, если зеркальный HTML не загрузился. */}
          <div className="wd-content-area site-content">
            <p>
              Frontend template is missing. Please verify <code>components/TEST-TEMP.HTML</code>.
            </p>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <HeroMock />
      <main
        id="main-content"
        className="wd-content-layout content-layout-wrapper container"
        role="main"
        dangerouslySetInnerHTML={{ __html: homeMarkup }}
      />
    </>
  );
}
