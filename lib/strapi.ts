// frontend/lib/strapi.ts

export const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";

/**
 * Превращает относительный путь от Strapi (например, /uploads/xxx.png)
 * в полный URL (http://localhost:1337/uploads/xxx.png).
 */
export function mediaURL(path?: string) {
  if (!path) return "";
  return path.startsWith("http") ? path : `${STRAPI_URL}${path}`;
}

/**
 * Получить список товаров из Strapi.
 * Возвращает массив объектов с полями attributes.
 */
export async function getProducts() {
  const url = new URL("/api/products", STRAPI_URL);

  // Забираем все связанные поля (cover, category и т.д.)
  url.searchParams.set("populate", "*");

  // Важно для мультиязычности — иначе вернёт только дефолтную локаль
  url.searchParams.set("locale", "all");

  const res = await fetch(url.toString(), { cache: "no-store" });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Strapi error ${res.status}: ${text}`);
  }

  const json = await res.json();
  return json.data || [];
}

/**
 * Получить один товар по slug.
 */
export async function getProductBySlug(slug: string) {
  const url = new URL("/api/products", STRAPI_URL);

  url.searchParams.set("populate", "*");
  url.searchParams.set("locale", "all");
  url.searchParams.set("filters[slug][$eq]", slug);

  const res = await fetch(url.toString(), { cache: "no-store" });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Strapi error ${res.status}: ${text}`);
  }

  const json = await res.json();
  return json.data?.[0] || null;
}
export async function getProductsByCategorySlug(slug: string) {
  const url = new URL("/api/products", STRAPI_URL);

  // v5: одного populate="*" достаточно (или можно точечно: populate[cover]=true и populate[category]=true)
  url.searchParams.set("populate", "*");
  url.searchParams.set("locale", "all");

  // фильтр по slug категории
  url.searchParams.set("filters[category][slug][$eq]", slug);

  const res = await fetch(url.toString(), { cache: "no-store" });
  if (!res.ok) throw new Error(`Strapi ${res.status}: ${await res.text()}`);
  const json = await res.json();
  return json.data ?? [];
}
