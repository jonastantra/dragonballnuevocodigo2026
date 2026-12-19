import ArcFilterBar from "@/components/ArcFilterBar";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getRelatedGuideForSaga, groupCapitulosByArc } from "@/lib/arcs";
import { episodeHref } from "@/lib/site";

function normSearch(text) {
  return String(text || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export default function CategoryView({ category, capitulos }) {
  const firstImage = capitulos.find((c) => c.imagen)?.imagen;
  const editorial = category.editorial;
  const groups = groupCapitulosByArc(capitulos, category.saga);
  const relatedGuide = getRelatedGuideForSaga(category.saga);
  let rendered = 0;

  return (
    <main className="min-h-screen">
      {firstImage && <link rel="preload" as="image" href={firstImage} fetchPriority="high" />}
      <SiteHeader />

      <section
        id="contenido"
        className="hero-backdrop border-b border-white/10 px-4 py-10 sm:px-6 sm:py-14 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <nav className="mb-4 text-sm font-medium text-zinc-400" aria-label="Breadcrumb">
            <a href="/" className="hover:text-db-orange">Inicio</a>
            <span className="mx-2 text-zinc-600">/</span>
            <span className="text-zinc-200">{category.shortTitle || category.title}</span>
          </nav>

          <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                {category.title}
              </h1>
              <p className="mt-3 max-w-3xl text-base leading-7 text-zinc-300">
                {category.description}
              </p>
              <p className="mt-4 text-sm font-semibold text-db-orange">
                {capitulos.length} capítulos disponibles
              </p>
            </div>
            <div className="lg:justify-self-end">
              <ArcFilterBar totalCount={capitulos.length} targetId="arc-catalog" />
            </div>
          </div>

          {groups.length > 1 && (
            <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1" aria-label="Ir a un arco">
              {groups.map((arc) => (
                <a
                  key={arc.id}
                  href={`#arco-${arc.id}`}
                  className="focus-ring shrink-0 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-zinc-200 transition hover:border-db-orange hover:text-white"
                >
                  {arc.name} ({arc.items.length})
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      <div id="arc-catalog" className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
        {groups.map((arc) => (
          <section key={arc.id} id={`arco-${arc.id}`} data-arc-section className="scroll-mt-24">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-white/10 pb-3">
              <div>
                <h2 className="text-xl font-extrabold text-white sm:text-2xl">{arc.name}</h2>
                {arc.summary && (
                  <p className="mt-1 max-w-2xl text-sm text-zinc-400">{arc.summary}</p>
                )}
              </div>
              {arc.isFillerArc && (
                <span className="rounded-md border border-amber-400/40 bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-200">
                  Arco de relleno
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {arc.items.map((cap) => {
                const isFirst = rendered === 0;
                rendered += 1;
                return (
                  <a
                    key={cap.slug}
                    href={episodeHref(cap)}
                    data-ep-search={normSearch(`${cap.titulo} ${cap.numero || ""}`)}
                    className="ep-card"
                  >
                    <div className="ep-thumb">
                      {cap.imagen ? (
                        <img
                          src={cap.imagen}
                          alt={cap.titulo}
                          loading={isFirst ? "eager" : "lazy"}
                          fetchPriority={isFirst ? "high" : "auto"}
                          decoding="async"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center bg-[#141a28] px-3 text-center text-xs font-bold text-db-orange">
                          Dragon Ball
                        </div>
                      )}
                    </div>
                    <div className="ep-body">
                      <h3 className="ep-title">{cap.titulo}</h3>
                    </div>
                  </a>
                );
              })}
            </div>
          </section>
        ))}

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-db-panel p-5">
          <div>
            <p className="text-xs font-semibold text-db-orange">Guía recomendada</p>
            <p className="mt-1 text-base font-bold text-white">{relatedGuide.label}</p>
          </div>
          <a href={relatedGuide.href} className="secondary-button">
            Leer guía
          </a>
        </div>
      </div>

      {editorial && (
        <section className="border-t border-white/10 bg-surface-1 px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <h2 className="text-2xl font-extrabold text-white">Guía y sinopsis</h2>
                <p className="mt-4 max-w-[72ch] text-base leading-8 text-zinc-300">
                  {editorial.synopsis}
                </p>
                {editorial.cast && (
                  <div className="mt-6 rounded-xl border border-white/10 bg-db-panel p-4">
                    <h3 className="text-sm font-bold text-db-orange">Voces principales</h3>
                    <p className="mt-2 text-sm leading-6 text-zinc-300">{editorial.cast}</p>
                  </div>
                )}
              </div>

              {editorial.arcs && (
                <div className="rounded-xl border border-white/10 bg-db-panel p-5">
                  <h2 className="text-lg font-bold text-white">Arcos principales</h2>
                  <div className="mt-4 space-y-2.5">
                    {editorial.arcs.map((arc) => (
                      <div
                        key={arc.name}
                        className="flex items-center justify-between gap-3 rounded-lg border border-white/5 bg-white/[0.02] p-3 text-sm"
                      >
                        <span className="font-semibold text-zinc-200">{arc.name}</span>
                        <span className="shrink-0 text-xs font-bold text-db-orange">
                          {arc.episodes}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {editorial.faqs?.length > 0 && (
              <div className="mt-10 border-t border-white/10 pt-8">
                <h2 className="text-2xl font-extrabold text-white">Preguntas frecuentes</h2>
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {editorial.faqs.map((faq, index) => (
                    <details
                      key={index}
                      className="rounded-xl border border-white/10 bg-db-panel p-5"
                    >
                      <summary className="cursor-pointer text-sm font-bold text-white">
                        {faq.question}
                      </summary>
                      <p className="mt-3 text-sm leading-6 text-zinc-300">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      <SiteFooter />
    </main>
  );
}
