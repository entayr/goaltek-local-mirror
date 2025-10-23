import Image from "next/image";
import Link from "next/link";
import { mediaURL, getProductsByCategorySlug } from "@/lib/strapi";

export const revalidate = 0;

export default async function ExProofTorchesPage() {
  // было: getProductsByCategorySlug("ex-proof-torches")
  const items = await getProductsByCategorySlug("torches-ex-proof-torches");
  const products = items.filter((p: any) => Array.isArray(p.cover) && p.cover[0]?.url);

  return (
    <main className="bg-[#101010] text-white">
      {/* Титул как в оригинале */}
      <section className="bg-black py-10 md:py-16">
        <div className="mx-auto max-w-[1222px] px-4">
          <h1 className="text-3xl font-semibold md:text-5xl">Ex-proof Torches</h1>
          <div className="mt-2 text-sm opacity-80">
            <Link href="/">Home</Link> &nbsp;&raquo;&nbsp; <Link href="/torches">Torches</Link>{" "}
            &nbsp;&raquo;&nbsp; <span>Ex-proof Torches</span>
          </div>
        </div>
      </section>

      {/* Сетка карточек 4 колонки на десктопе, 2 на планшете, 1 на мобиле */}
      <section className="py-10 md:py-14">
        <div className="mx-auto max-w-[1222px] px-4">
          <div className="grid grid-cols-1 gap-x-[30px] gap-y-[35px] sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p: any) => {
              const img = p.cover?.[0];
              // Берём medium, чтобы размеры были стабильнее
              const imgUrl = mediaURL(img?.formats?.medium?.url || img?.url);
              const slug = p.slug || String(p.id);
              const href = `/products/${slug}`;

              return (
                <article key={p.id} className="group">
                  <Link href={href} className="block">
                    {/* Квадратный контейнер + object-contain: одинаковая плитка, без обрезки */}
                    <div className="relative w-full overflow-hidden rounded border border-white/10 bg-[#0f0f0f] pb-[100%]">
                      <Image
                        src={imgUrl}
                        alt={img?.alternativeText || p.title}
                        fill
                        sizes="(max-width: 1024px) 50vw, 25vw"
                        className="object-contain p-4 transition duration-300 ease-out group-hover:scale-[1.02]"
                        priority={false}
                      />
                    </div>
                  </Link>
                  <h3 className="mt-4 text-center text-[16px] font-semibold">
                    <Link href={href} className="hover:opacity-80">
                      {p.title}
                    </Link>
                  </h3>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
