import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getGuiaBySlug, guias } from "@/data/guias";
import { siteUrl } from "@/lib/site";
import { notFound } from "next/navigation";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return guias.map((guia) => ({ slug: guia.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guia = getGuiaBySlug(slug);
  if (!guia) {
    return { title: "Guía no encontrada", robots: { index: false, follow: false } };
  }
  const url = `${siteUrl}/blog/${guia.slug}/`;
  return {
    title: { absolute: `${guia.title} | Dragon Ball HD Sin Límites` },
    description: guia.description,
    alternates: { canonical: `/blog/${guia.slug}/` },
    robots: { index: true, follow: true },
    openGraph: {
      type: "article",
      url,
      title: guia.title,
      description: guia.description,
      siteName: "Dragon Ball HD Sin Limites",
      images: [`${siteUrl}/og-image.webp`],
      publishedTime: guia.publishedDate,
    },
    twitter: {
      card: "summary_large_image",
      title: guia.title,
      description: guia.description,
      images: [`${siteUrl}/og-image.webp`],
    },
  };
}

export default async function GuiaArticlePage({ params }) {
  const { slug } = await params;
  const guia = getGuiaBySlug(slug);
  if (!guia) notFound();

  const url = `${siteUrl}/blog/${guia.slug}/`;
  const otras = guias.filter((item) => item.slug !== guia.slug).slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guia.title,
    description: guia.description,
    inLanguage: "es",
    datePublished: guia.publishedDate,
    dateModified: guia.publishedDate,
    mainEntityOfPage: url,
    image: `${siteUrl}/og-image.webp`,
    author: {
      "@type": "Organization",
      name: "Equipo Editorial Dragon Ball HD Sin Límites",
      url: `${siteUrl}/sobre-nosotros/`,
    },
    publisher: {
      "@type": "Organization",
      name: "Dragon Ball HD Sin Límites",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/og-image.webp`,
      },
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog/` },
      { "@type": "ListItem", position: 3, name: guia.shortTitle, item: url },
    ],
  };

  const faqSchema = guia.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: guia.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      }
    : null;

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <SiteHeader />

      <article id="contenido" className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <nav className="mb-6 text-sm font-medium text-zinc-400" aria-label="Breadcrumb">
          <a className="hover:text-db-orange" href="/">Inicio</a>
          <span className="mx-2 text-zinc-600">/</span>
          <a className="hover:text-db-orange" href="/blog/">Blog</a>
          <span className="mx-2 text-zinc-600">/</span>
          <span className="text-zinc-200">{guia.shortTitle}</span>
        </nav>

        <header className="border-b border-white/10 pb-8">
          <div className="mb-3 flex flex-wrap items-center gap-3 text-sm font-medium text-zinc-400">
            <span className="text-db-orange">{guia.category}</span>
            <span>{guia.readTime}</span>
            <time dateTime={guia.publishedDate}>Actualizado el 19 de diciembre de 2026</time>
          </div>
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
            {guia.title}
          </h1>
          <p className="mt-5 max-w-[70ch] text-lg leading-8 text-zinc-300">{guia.intro}</p>
        </header>

        {guia.toc?.length > 0 && (
          <nav
            aria-label="Contenido de la guía"
            className="my-8 rounded-xl border border-white/10 bg-db-panel p-5"
          >
            <p className="mb-3 text-sm font-bold text-white">En esta guía</p>
            <ol className="grid gap-2 text-sm text-zinc-300 sm:grid-cols-2">
              {guia.toc.map((item, idx) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="hover:text-db-orange">
                    {idx + 1}. {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="space-y-10">
          {guia.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {section.heading}
              </h2>
              <div className="mt-4 max-w-[72ch] space-y-4 text-base leading-8 text-zinc-300">
                {section.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              {section.table && (
                <div className="mt-6 overflow-x-auto rounded-xl border border-white/10 bg-db-panel">
                  <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                    <thead className="border-b border-white/10 bg-white/[0.03] text-zinc-200">
                      <tr>
                        {section.table.headers.map((h) => (
                          <th key={h} className="px-4 py-3 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-zinc-300">
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3 ${cIdx === 0 ? "font-semibold text-white" : ""}`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {section.links?.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-3">
                  {section.links.map((link) => (
                    <a key={link.href} href={link.href} className="secondary-button">
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        {guia.faqs?.length > 0 && (
          <section className="mt-12 border-t border-white/10 pt-8">
            <h2 className="text-2xl font-bold text-white">Preguntas frecuentes</h2>
            <div className="mt-4 space-y-3">
              {guia.faqs.map((faq, idx) => (
                <details
                  key={idx}
                  className="rounded-xl border border-white/10 bg-db-panel p-5"
                >
                  <summary className="cursor-pointer font-semibold text-white">
                    {faq.question}
                  </summary>
                  <p className="mt-3 max-w-[72ch] text-sm leading-7 text-zinc-300">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        <section className="mt-12 border-t border-white/10 pt-8">
          <h2 className="text-xl font-bold text-white">Otras guías que te pueden servir</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {otras.map((item) => (
              <a
                key={item.slug}
                href={`/blog/${item.slug}/`}
                className="rounded-xl border border-white/10 bg-db-panel p-4 transition hover:border-db-orange/70"
              >
                <p className="text-xs font-semibold text-db-orange">{item.category}</p>
                <p className="mt-2 text-sm font-bold leading-snug text-white">{item.shortTitle}</p>
              </a>
            ))}
          </div>
        </section>
      </article>

      <SiteFooter />
    </main>
  );
}
