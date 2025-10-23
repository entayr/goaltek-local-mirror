import Head from "next/head";
import Image from "next/image";
import { getProductBySlug, mediaURL } from "../../../lib/strapi";

type Props = { params: { slug: string } };

export default async function ProductPage({ params }: Props) {
  const product = await getProductBySlug(params.slug);
  if (!product) return <div className="py-12">Product not found.</div>;

  // ==== ДАННЫЕ ИЗ STRAPI ====
  const title = product.title || "";
  const first = product.cover?.[0];
  const img = first?.formats?.large?.url || first?.formats?.medium?.url || first?.url || "";

  // description у тебя — rich text массив. Сведём в текст (можно улучшить позже)
  const bodyBlocks = Array.isArray(product.description) ? product.description : [];
  const description = bodyBlocks
    .map((blk: any) => (blk.children || []).map((c: any) => c.text).join(" "))
    .join("\n\n");

  return (
    <>
      {/* 1) Подключаем ОРИГИНАЛЬНЫЕ стили (если нужны) */}
      <Head>
        {/* примеры — подключай те CSS, что на странице */}
        <link rel="stylesheet" href="/https_/goaltek.cn/wp-content/themes/your-theme/style.css" />
        <link
          rel="stylesheet"
          href="/https_/goaltek.cn/wp-content/plugins/some-plugin/styles.css"
        />
        {/* если в исходнике были шрифты/иконки — их тоже сюда */}
      </Head>

      {/* 2) Твой ОРИГИНАЛЬНЫЙ HTML (почищенный) с подстановкой данных */}
      <div className="goaltek-product">
        {/* Пример: хедер/крошки/герой из твоего HTML */}
        <header className="site-header">{/* ...оригинальная верстка... */}</header>

        <main className="product-page">
          {/* Заголовок из Strapi */}
          <h1 className="product-title">{title}</h1>

          {/* Главная картинка из Strapi */}
          {img && (
            <div className="product-hero">
              <Image
                src={mediaURL(img)}
                alt={title}
                width={1000}
                height={750}
                className="h-auto w-full"
                priority
              />
            </div>
          )}

          {/* Описание из Strapi */}
          {description && (
            <section className="product-description">
              {description.split("\n\n").map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </section>
          )}

          {/* Здесь вставляй остальную оригинальную разметку:
              таблицы, блоки преимуществ, сертификаты и т.д.
              Статический текст оставляем, а данные подменяем на {title} / {description} / картинки из Strapi */}
          {/* ...оригинальная верстка с подстановками... */}
        </main>

        <footer className="site-footer">{/* ...оригинальная верстка... */}</footer>
      </div>

      {/* 3) Если у страницы были нужные JS (слайдеры и т.п.) — подключи ниже. 
            Если они не критичны — лучше переписать на небольшие React-компоненты позже. */}
      {/* <script src="/https_/goaltek.cn/wp-content/themes/your-theme/main.js" /> */}
    </>
  );
}
