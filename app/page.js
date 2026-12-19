import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { ContinueWatchingBanner } from "@/components/WatchProgress";
import capitulos from "@/data/capitulos.json";
import { guias } from "@/data/guias";
import {
  episodeHref,
  generateHomeFeaturedItemListSchema,
  generateHomeSagasItemListSchema,
  siteUrl,
} from "@/lib/site";

export const dynamic = "force-static";

export const metadata = {
  title: { absolute: "Dragon Ball en español latino | Sagas, capítulos y guías HD" },
  description:
    "Explora Dragon Ball, Dragon Ball Z, Kai, GT, Super, Heroes y películas en audio latino y subtitulado. Sagas ordenadas por arco, orden cronológico y guías de relleno.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: `${siteUrl}/`,
    title: "Dragon Ball en español latino | Sagas, capítulos y guías HD",
    description:
      "Todas las sagas de Dragon Ball ordenadas por arco, con guías de orden cronológico y relleno de DBZ.",
    siteName: "Dragon Ball HD Sin Limites",
    images: [
      {
        url: `${siteUrl}/og-image.webp`,
        width: 1200,
        height: 630,
        alt: "Dragon Ball HD Sin Límites - Sagas y Guías en Español Latino",
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dragon Ball en español latino | Sagas, capítulos y guías HD",
    description:
      "Todas las sagas de Dragon Ball ordenadas por arco y guías completas en español.",
    images: [`${siteUrl}/og-image.webp`],
  },
};

const quickSections = [
  {
    title: "Dragon Ball Clásico",
    shortDesc: "Infancia de Goku, Pilaf, Patrulla Roja y Piccolo",
    audio: "Latino",
    href: "/category/dragon-ball/",
    match: (c) => c.saga === "db",
  },
  {
    title: "Dragon Ball Z",
    shortDesc: "Saiyajin, Freezer, Cell y Majin Boo",
    audio: "Latino",
    href: "/category/dragon-ball-z/",
    match: (c) => c.saga === "z",
  },
  {
    title: "Dragon Ball Kai",
    shortDesc: "Edición remasterizada y sin relleno de Z",
    audio: "Latino",
    href: "/category/dragon-ball-kai/",
    match: (c) => c.saga === "kai",
  },
  {
    title: "Dragon Ball Super Latino",
    shortDesc: "Bills, Goku Black y el Torneo del Poder",
    audio: "Latino",
    href: "/category/dragon-ball-super-latino/",
    match: (c) => c.categoriaSlug === "dragon-ball-super-latino",
  },
  {
    title: "Dragon Ball Super Sub",
    shortDesc: "Voces originales en japonés con subtítulos",
    audio: "Subtitulado",
    href: "/category/dragon-ball-super-sub/",
    match: (c) => c.categoriaSlug === "dragon-ball-super-sub",
  },
  {
    title: "Dragon Ball GT",
    shortDesc: "Baby, Super 17 y los Dragones Oscuros",
    audio: "Latino",
    href: "/category/dragon-ball-gt/",
    match: (c) => c.saga === "gt",
  },
  {
    title: "Dragon Ball Heroes",
    shortDesc: "Prisión Planetaria e historias alternativas",
    audio: "Sub / Latino",
    href: "/category/dragon-ball-heroes/",
    match: (c) => c.saga === "heroes",
  },
  {
    title: "Películas y Especiales",
    shortDesc: "Clásicas de DBZ, Broly, Super Hero y OVAs",
    audio: "Latino / Sub",
    href: "/dragon-ball-todas-las-peliculas-y-especiales/",
    match: (c) => c.saga === "peliculas",
  },
];

const homeFaqs = [
  {
    q: "¿En qué orden se debe ver Dragon Ball?",
    a: "La historia principal sigue este orden: Dragon Ball clásico, Dragon Ball Z (o Kai si quieres evitar el relleno), Dragon Ball Super y las películas Dragon Ball Super: Broly y Super Hero.",
  },
  {
    q: "¿Dragon Ball Kai es una continuación de Dragon Ball Z?",
    a: "No. Kai remasteriza y recorta Dragon Ball Z para apegarse al manga original sin relleno. Puedes ver una u otra y luego pasar a Dragon Ball Super.",
  },
  {
    q: "¿Cómo saber qué capítulos de Dragon Ball Z son relleno?",
    a: "Dentro de cada ficha de Dragon Ball Z indicamos si el episodio pertenece al canon o al relleno, y además contamos con una tabla completa en nuestra guía de relleno.",
  },
  {
    q: "¿Qué hago si una opción de video no carga?",
    a: "Cada capítulo muestra sus servidores disponibles arriba del reproductor. Si una opción externa tarda o no responde, cambia a la siguiente pestaña.",
  },
];

export default function HomePage() {
  const playable = capitulos.filter((c) => c.players?.length);
  const total = playable.length;
  const featured = playable.filter((c) => c.imagen).slice(0, 4);
  const lead = featured[0];
  const secondaryFeatured = featured.slice(1, 4);

  const sections = quickSections.map((section) => {
    const matches = playable.filter(section.match);
    const cover = matches.find((c) => c.imagen)?.imagen || "";
    return { ...section, count: matches.length, cover };
  });

  const featuredItemListSchema = generateHomeFeaturedItemListSchema(featured);
  const sagasItemListSchema = generateHomeSagasItemListSchema(sections);
  const homeFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main className="min-h-screen">
      {lead?.imagen && <link rel="preload" as="image" href={lead.imagen} fetchPriority="high" />}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(featuredItemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sagasItemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />
      <SiteHeader />

      <section
        id="contenido"
        className="hero-backdrop overflow-x-clip border-b border-white/10 px-4 py-10 sm:px-6 sm:py-14 lg:px-8"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="min-w-0">
            <h1 className="max-w-2xl text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl">
              Todo Dragon Ball, ordenado por sagas y arcos
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-zinc-300">
              Encuentra {total.toLocaleString("es-MX")} capítulos con opciones de reproducción en
              español latino y subtitulado, sin relleno innecesario y con guías claras para saber
              qué ver después.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#sagas" className="primary-button">Explorar sagas</a>
              <a href="/blog/orden-cronologico-dragon-ball/" className="secondary-button">
                Ver orden cronológico
              </a>
            </div>
            <form action="/buscar/" role="search" className="mt-5 flex max-w-md gap-2 md:hidden">
              <label htmlFor="hero-search" className="sr-only">Buscar capítulo</label>
              <input
                id="hero-search"
                name="q"
                type="search"
                placeholder="Ej: Freezer, Broly, Super 130"
                className="focus-ring h-11 min-w-0 flex-1 rounded-lg border border-white/15 bg-white/[0.06] px-3.5 text-sm text-white placeholder:text-zinc-400"
              />
              <button type="submit" className="primary-button h-11 px-4 text-sm">Ir</button>
            </form>
            <ContinueWatchingBanner />
          </div>

          {lead && (
            <a
              href={episodeHref(lead)}
              className="group block min-w-0 w-full overflow-hidden rounded-2xl border border-white/10 bg-db-panel shadow-card transition hover:border-db-orange/75"
            >
              <div className="aspect-video overflow-hidden bg-zinc-950">
                <img
                  src={lead.imagen}
                  alt={lead.titulo}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4 sm:p-5">
                <p className="text-xs font-semibold text-db-orange">Por donde empezar</p>
                <p className="mt-1 text-base font-bold leading-snug text-white sm:text-lg">
                  {lead.titulo}
                </p>
              </div>
            </a>
          )}
        </div>
      </section>

      <section id="sagas" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Explora por saga
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Cada serie está agrupada por arcos oficiales para avanzar sin perderte.
            </p>
          </div>
          <a href="/buscar/" className="text-sm font-semibold text-db-orange hover:underline">
            Abrir buscador completo
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {sections.map((section) => (
            <a
              key={section.href}
              href={section.href}
              className="group overflow-hidden rounded-xl border border-white/10 bg-db-panel transition hover:border-db-orange/70"
            >
              <div className="aspect-video bg-zinc-950">
                {section.cover && (
                  <img
                    src={section.cover}
                    alt={section.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                )}
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between gap-2 text-xs text-zinc-400">
                  <span className="font-semibold text-db-orange">{section.audio}</span>
                  <span>{section.count} capítulos</span>
                </div>
                <h3 className="mt-1.5 text-base font-bold text-white">{section.title}</h3>
                <p className="mt-1 text-xs leading-5 text-zinc-400">{section.shortDesc}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-surface-1 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Guías para fans de Dragon Ball
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                Resolvemos las dudas más buscadas: orden cronológico, relleno de DBZ y canon.
              </p>
            </div>
            <a href="/blog/" className="text-sm font-semibold text-db-orange hover:underline">
              Ver todas las guías
            </a>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guias.map((guia) => (
              <a
                key={guia.slug}
                href={`/blog/${guia.slug}/`}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-db-panel p-5 transition hover:border-db-orange/70"
              >
                <div>
                  <p className="text-xs font-semibold text-db-orange">{guia.category}</p>
                  <h3 className="mt-2 text-base font-bold leading-snug text-white">
                    {guia.shortTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">{guia.description}</p>
                </div>
                <span className="mt-4 text-xs font-semibold text-zinc-300">{guia.readTime}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {secondaryFeatured.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="mb-5 text-2xl font-extrabold tracking-tight text-white">
            Primeros episodios para arrancar hoy
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {secondaryFeatured.map((cap) => (
              <a key={cap.slug} href={episodeHref(cap)} className="ep-card">
                <div className="ep-thumb">
                  <img src={cap.imagen} alt={cap.titulo} loading="lazy" decoding="async" />
                </div>
                <div className="ep-body">
                  <h3 className="ep-title">{cap.titulo}</h3>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      <section className="border-t border-white/10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-extrabold tracking-tight text-white">
            Preguntas frecuentes
          </h2>
          <div className="space-y-3">
            {homeFaqs.map((faq) => (
              <details key={faq.q} className="rounded-xl border border-white/10 bg-db-panel p-5">
                <summary className="cursor-pointer text-sm font-bold text-white sm:text-base">
                  {faq.q}
                </summary>
                <p className="mt-3 text-sm leading-7 text-zinc-300">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
