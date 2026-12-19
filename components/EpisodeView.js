import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import PlayerTabs from "@/components/PlayerTabs";
import { MarkWatchedButton } from "@/components/WatchProgress";
import {
  getEpisodeArc,
  getEpisodeAudioLabel,
  getRelatedGuideForSaga,
  isDbzFiller,
} from "@/lib/arcs";
import { episodeHref, getCategoryHref, getRelatedEpisodes, cleanSynopsis } from "@/lib/site";

export default function EpisodeView({ capitulo, capitulos }) {
  const index = capitulos.findIndex((item) => item.slug === capitulo.slug);
  const anterior = index > 0 ? capitulos[index - 1] : null;
  const siguiente = index < capitulos.length - 1 ? capitulos[index + 1] : null;
  const relacionados = getRelatedEpisodes(capitulo, capitulos, 6);
  const arc = getEpisodeArc(capitulo);
  const filler = isDbzFiller(capitulo);
  const audioLabel = getEpisodeAudioLabel(capitulo);
  const guide = getRelatedGuideForSaga(capitulo.saga);
  const displayNumber = capitulo.numero && capitulo.numero !== 9999 ? capitulo.numero : null;
  const serverCount = capitulo.players?.length || 0;

  return (
    <main className="min-h-screen">
      {capitulo.imagen && <link rel="preload" as="image" href={capitulo.imagen} fetchPriority="high" />}
      <SiteHeader />

      <article id="contenido" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <nav className="mb-5 text-sm font-medium text-zinc-400" aria-label="Breadcrumb">
          <a className="hover:text-db-orange" href="/">Inicio</a>
          <span className="mx-2 text-zinc-600">/</span>
          <a className="hover:text-db-orange" href={getCategoryHref(capitulo.categoriaSlug)}>
            {capitulo.categoria}
          </a>
          <span className="mx-2 text-zinc-600">/</span>
          <span className="text-zinc-200">{displayNumber ? `Cap. ${displayNumber}` : capitulo.titulo}</span>
        </nav>

        <header className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
              <a
                href={getCategoryHref(capitulo.categoriaSlug)}
                className="rounded-md bg-db-orange px-2.5 py-1 text-[#140b04]"
              >
                {capitulo.categoria}
              </a>
              {arc && (
                <span className="rounded-md border border-white/15 bg-white/[0.05] px-2.5 py-1 text-zinc-200">
                  {arc.name}
                </span>
              )}
              {capitulo.saga === "z" && displayNumber && (
                <span
                  className={`rounded-md border px-2.5 py-1 ${
                    filler
                      ? "border-amber-400/40 bg-amber-500/10 text-amber-200"
                      : "border-emerald-400/40 bg-emerald-500/10 text-emerald-200"
                  }`}
                >
                  {filler ? "Relleno del anime" : "Canon principal"}
                </span>
              )}
            </div>
            <h1 className="max-w-4xl text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
              {capitulo.titulo}
            </h1>
          </div>
          <div className="shrink-0">
            <MarkWatchedButton
              slug={capitulo.slug}
              titulo={capitulo.titulo}
              categoria={capitulo.categoria}
              url={episodeHref(capitulo)}
            />
          </div>
        </header>

        <section className="rounded-2xl border border-white/10 bg-db-panel p-2 shadow-card sm:p-4">
          <PlayerTabs
            players={capitulo.players?.length ? capitulo.players : [{ label: "Opcion 1", embed: capitulo.iframe }]}
            coverImage={capitulo.imagen}
            title={capitulo.titulo}
          />
          {serverCount > 1 && (
            <p className="mt-3 px-1 text-xs text-zinc-400">
              Si una opción tarda en cargar o aparece caída, selecciona otro servidor arriba del
              reproductor.
            </p>
          )}
        </section>

        <nav className="mt-5 grid gap-3 sm:grid-cols-2" aria-label="Navegación de capítulos">
          {anterior ? (
            <a
              href={episodeHref(anterior)}
              className="focus-ring rounded-xl border border-white/10 bg-db-panel p-4 transition hover:border-db-orange"
            >
              <span className="text-xs font-bold text-db-orange">Capítulo anterior</span>
              <p className="mt-1 line-clamp-2 text-sm font-bold text-white">{anterior.titulo}</p>
            </a>
          ) : (
            <div />
          )}
          {siguiente && (
            <a
              href={episodeHref(siguiente)}
              className="focus-ring rounded-xl border border-white/10 bg-db-panel p-4 transition hover:border-db-orange sm:text-right"
            >
              <span className="text-xs font-bold text-db-orange">Siguiente capítulo</span>
              <p className="mt-1 line-clamp-2 text-sm font-bold text-white">{siguiente.titulo}</p>
            </a>
          )}
        </nav>

        <section className="mt-6 grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="space-y-4 rounded-xl border border-white/10 bg-db-panel p-5 sm:p-6">
            <div>
              <h2 className="text-xl font-bold text-white">Resumen del capítulo</h2>
              <p className="mt-2.5 max-w-[70ch] text-base leading-7 text-zinc-300">
                {cleanSynopsis(capitulo.descripcion)}
              </p>
            </div>
            {arc && (
              <div className="border-t border-white/10 pt-4">
                <h3 className="text-sm font-bold text-db-orange">Contexto de {arc.name}</h3>
                <p className="mt-1.5 text-sm leading-6 text-zinc-300">{arc.summary}</p>
              </div>
            )}
            <div className="border-t border-white/10 pt-4">
              <a href={guide.href} className="text-sm font-semibold text-db-gold hover:underline">
                {guide.label}
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <dl className="rounded-xl border border-white/10 bg-db-panel p-5 text-sm">
              <h2 className="mb-3 text-base font-bold text-white">Ficha del episodio</h2>
              <div className="space-y-2.5">
                <div className="flex justify-between gap-2 border-b border-white/5 pb-2">
                  <dt className="text-zinc-400">Serie</dt>
                  <dd className="font-semibold text-white">{capitulo.categoria}</dd>
                </div>
                {displayNumber && (
                  <div className="flex justify-between gap-2 border-b border-white/5 pb-2">
                    <dt className="text-zinc-400">Episodio</dt>
                    <dd className="font-semibold text-white">{displayNumber}</dd>
                  </div>
                )}
                <div className="flex justify-between gap-2 border-b border-white/5 pb-2">
                  <dt className="text-zinc-400">Audio</dt>
                  <dd className="font-semibold text-white">{audioLabel}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-zinc-400">Opciones</dt>
                  <dd className="font-semibold text-white">
                    {serverCount > 0 ? `${serverCount} servidor${serverCount > 1 ? "es" : ""}` : "Sin fuente"}
                  </dd>
                </div>
              </div>
            </dl>

            {capitulo.links?.length > 0 && (
              <div className="rounded-xl border border-white/10 bg-db-panel p-5">
                <h2 className="text-base font-bold text-white">Enlaces externos</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {capitulo.links.map((link, linkIndex) => (
                    <a
                      key={`${link.url}-${linkIndex}`}
                      href={link.url}
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="secondary-button min-h-[38px] px-3 py-1.5 text-xs text-db-gold"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="mb-4 text-xl font-extrabold text-white sm:text-2xl">
            Más episodios de {capitulo.categoria}
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {relacionados.map((item) => (
              <a key={item.slug} href={episodeHref(item)} className="ep-card">
                <div className="ep-thumb">
                  {item.imagen ? (
                    <img src={item.imagen} alt={item.titulo} loading="lazy" decoding="async" />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-[#141a28] px-2 text-center text-xs font-bold text-db-orange">
                      Dragon Ball
                    </div>
                  )}
                </div>
                <div className="ep-body">
                  <h3 className="ep-title">{item.titulo}</h3>
                </div>
              </a>
            ))}
          </div>
        </section>
      </article>

      <SiteFooter />
    </main>
  );
}
