import { menuItems } from "@/lib/site";

function DragonBallLogoMark() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="18" cy="18" r="17" fill="#F97316" />
      <circle cx="13" cy="12" r="5" fill="#FDBA74" fillOpacity="0.45" />
      <path d="M18 9.2l1.4 3 3.3.3-2.5 2.2.7 3.2-2.9-1.7-2.9 1.7.7-3.2-2.5-2.2 3.3-.3 1.4-3z" fill="#991B1B" />
      <circle cx="12.5" cy="21" r="1.7" fill="#991B1B" />
      <circle cx="23.5" cy="21" r="1.7" fill="#991B1B" />
      <circle cx="18" cy="25" r="1.7" fill="#991B1B" />
    </svg>
  );
}

export default function SiteHeader() {
  const desktopItems = menuItems.filter(
    (item) => item.href !== "/"
  );

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0d12]/95 backdrop-blur-md">
      <a
        href="#contenido"
        className="focus-ring sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-db-orange focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-black"
      >
        Saltar al contenido
      </a>

      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <a
          href="/"
          className="focus-ring flex items-center gap-2.5 rounded-lg pr-1"
          aria-label="Dragon Ball HD Sin Límites, inicio"
        >
          <DragonBallLogoMark />
          <span className="leading-none">
            <span className="block text-[15px] font-extrabold tracking-tight text-white sm:text-[17px]">
              Dragon Ball
            </span>
            <span className="block text-[11px] font-semibold text-db-orange">
              HD Sin Límites
            </span>
          </span>
        </a>

        <form
          action="/buscar/"
          role="search"
          className="ml-auto hidden items-center gap-2 md:flex md:w-72 lg:w-80"
        >
          <label htmlFor="site-search" className="sr-only">
            Buscar capítulos
          </label>
          <input
            id="site-search"
            name="q"
            type="search"
            placeholder="Buscar capítulo o personaje"
            className="focus-ring h-10 min-w-0 flex-1 rounded-lg border border-white/15 bg-white/[0.06] px-3.5 text-sm text-white placeholder:text-zinc-400"
          />
          <button
            type="submit"
            className="focus-ring h-10 rounded-lg bg-db-orange px-3.5 text-sm font-bold text-[#140b04] hover:bg-db-orangeHover"
          >
            Buscar
          </button>
        </form>

        <div className="ml-auto flex items-center gap-2 md:hidden">
          <a
            href="/buscar/"
            aria-label="Buscar capítulos"
            className="focus-ring inline-flex h-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] px-3 text-sm font-semibold text-white"
          >
            Buscar
          </a>
        </div>
      </div>

      <nav
        className="mx-auto hidden max-w-7xl items-center gap-1 overflow-x-auto border-t border-white/5 px-4 py-1.5 md:flex sm:px-6 lg:px-8"
        aria-label="Menú principal"
      >
        {desktopItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="focus-ring shrink-0 rounded-md px-2.5 py-1.5 text-[13px] font-semibold text-zinc-300 transition hover:bg-white/[0.08] hover:text-white"
          >
            {item.label}
          </a>
        ))}
      </nav>

      <details className="group border-t border-white/5 md:hidden">
        <summary className="cursor-pointer px-4 py-2 text-center text-[13px] font-semibold text-zinc-200">
          Menú de sagas y guías
        </summary>
        <nav
          className="grid grid-cols-2 gap-1.5 px-4 pb-3 pt-1"
          aria-label="Menú móvil"
        >
          {menuItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="focus-ring rounded-lg border border-white/5 bg-white/[0.04] px-3 py-2.5 text-[13px] font-semibold text-zinc-100"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </details>
    </header>
  );
}
