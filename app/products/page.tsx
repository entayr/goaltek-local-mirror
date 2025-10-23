import Image from "next/image";
import { getProducts, mediaURL } from "../../lib/strapi";

export default async function ProductsPage() {
  const items: any[] = await getProducts();

  return (
    <main style={{ padding: 20 }}>
      <h1 className="mb-8 text-4xl font-bold text-red-600">Products</h1>

      {!items?.length && <p>Пока нет товаров.</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: 16,
        }}
      >
        {items.map((item) => {
          // Т.к. у тебя нет оболочки "attributes", читаем поля напрямую
          const title = item.title || "";
          // cover у тебя — массив. Берём medium, иначе оригинал
          const first = item.cover?.[0];
          const img = first?.formats?.medium?.url || first?.url || "";

          return (
            <article
              key={item.id}
              style={{
                border: "1px solid #eee",
                borderRadius: 12,
                padding: 12,
                background: "#fff",
              }}
            >
              {img && (
                <Image
                  src={mediaURL(img)}
                  alt={title}
                  width={400}
                  height={300}
                  style={{ width: "100%", height: "auto", borderRadius: 8 }}
                  priority
                />
              )}
              <h3 style={{ fontSize: 18, margin: "8px 0 4px" }}>{title}</h3>
              {/* category у тебя сейчас null — выведем, когда привяжешь */}
            </article>
          );
        })}
      </div>
    </main>
  );
}
