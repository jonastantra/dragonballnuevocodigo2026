import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { guias } from "@/data/guias";
import { getUtilityBreadcrumbSchema, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export const metadata = {
  title: { absolute: "Guías y blog de Dragon Ball | Dragon Ball HD Sin Límites" },
  description:
    "Guías editoriales en español sobre el orden cronológico de Dragon Ball, capítulos de relleno de DBZ, películas canon, transformaciones de Goku y comparativas.",
  alternates: {
    canonical: "/blog/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    url: `${siteUrl}/blog/`,
    title: "Guías y blog de Dragon Ball | Dragon Ball HD Sin Límites",
    description:
      "Guías completas para ver Dragon Ball en orden, evitar relleno y entender qué es canon.",
    siteName: "Dragon Ball HD Sin Limites",
    images: [`${siteUrl}/og-image.webp`],
  },
};

export default function BlogPage() {
  const breadcrumbSchema = getUtilityBreadcrumbSchema({ path: "/blog/", title: "Guías y Blog" });
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Guías y Blog de Dragon Ball",
    url: `${siteUrl}/blog/`,
    description: metadata.description,
    hasPart: guias.map((g) => ({
      "@type": "Article",
      headline: g.title,
      url: `${siteUrl}/blog/${g.slug}/`,
      description: g.description,
    })),
  };

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <SiteHeader />

      <section id="contenido" className="border-b border-white/10 bg-surface-1 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <nav className="mb-4 text-sm font-medium text-zinc-400" aria-label="Breadcrumb">
            <a className="hover:text-db-orange" href="/">Inicio</a>
            <span className="mx-2 text-zinc-600">/</span>
            <span className="text-zinc-200">Blog</span>
          </nav>
          <h1 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Blog y guías de Dragon Ball
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-300">
            Resuelve dudas reales antes de empezar o repetir una saga: orden cronológico, lista de
            relleno de DBZ, qué películas son canon y cómo se comparan las distintas ediciones.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {guias.map((guia) => (
            <a
              key={guia.slug}
              href={`/blog/${guia.slug}/`}
              className="group flex flex-col justify-between rounded-xl border border-white/10 bg-db-panel p-6 transition hover:border-db-orange/70"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2 text-xs font-semibold text-zinc-400">
                  <span className="text-db-orange">{guia.category}</span>
                  <span>{guia.readTime}</span>
                </div>
                <h2 className="text-xl font-bold leading-snug text-white group-hover:text-db-orange">
                  {guia.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-zinc-300">{guia.description}</p>
              </div>
              <span className="mt-6 text-sm font-semibold text-db-gold">Leer guía completa</span>
            </a>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
