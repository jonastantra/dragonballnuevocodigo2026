import { legalPages, menuItems } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#080a0f] px-4 py-12 text-sm text-zinc-400 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-lg font-extrabold tracking-tight text-white">
            <span className="text-db-orange">Dragon Ball</span> HD Sin Límites
          </p>
          <p className="mt-3 max-w-xl leading-7 text-zinc-400">
            Catálogo organizado por arcos y guías editoriales en español de Dragon Ball, Z, Kai,
            GT, Super, Heroes y películas. Dragon Ball pertenece a Akira Toriyama, Bird Studio,
            Shueisha, Toei Animation y Fuji TV.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <h2 className="mb-3 text-sm font-bold text-white">Sagas y guías</h2>
            <ul className="space-y-2">
              {menuItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-db-orange">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-3 text-sm font-bold text-white">Proyecto y legal</h2>
            <ul className="space-y-2">
              {legalPages.map((page) => (
                <li key={page.path}>
                  <a href={page.path} className="hover:text-db-orange">
                    {page.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
