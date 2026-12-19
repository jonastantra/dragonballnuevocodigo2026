import { episodeHref } from "@/lib/site";

export default function CapituloGrid({ capitulos, eagerCount = 1 }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {capitulos.map((capitulo, index) => (
        <a key={capitulo.slug} href={episodeHref(capitulo)} className="ep-card">
          <div className="ep-thumb">
            {capitulo.imagen ? (
              <img
                src={capitulo.imagen}
                alt={capitulo.titulo}
                loading={index < eagerCount ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
                decoding="async"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-[#141a28] px-3 text-center text-xs font-bold text-db-orange">
                Dragon Ball
              </div>
            )}
          </div>
          <div className="ep-body">
            <h3 className="ep-title">{capitulo.titulo}</h3>
          </div>
        </a>
      ))}
    </div>
  );
}
