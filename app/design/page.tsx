// /Users/entayr/goaltek-local/frontend/app/design/page.tsx
// Временная тестовая страница, чтобы проверять Header/Footer и контейнеры.
export const revalidate = 0;

export default function DesignPreviewPage() {
  return (
    <section className="py-10 md:py-16">
      <div className="mx-auto max-w-[1222px] px-4">
        <h1 className="text-3xl font-semibold md:text-5xl">Design preview</h1>
        <p className="mt-3 opacity-80">
          Здесь мы сначала собираем каркас (шапка/футер/контейнеры), затем начнём переносить HTML из
          WordPress по блокам.
        </p>

        {/* Временные блоки-секции, чтобы видеть сетки/отступы */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded border border-white/10 bg-black/40 p-6">Блок A (hero/баннер)</div>
          <div className="rounded border border-white/10 bg-black/40 p-6">Блок B (категории)</div>
          <div className="rounded border border-white/10 bg-black/40 p-6">
            Блок C (преимущества)
          </div>
        </div>
      </div>
    </section>
  );
}
