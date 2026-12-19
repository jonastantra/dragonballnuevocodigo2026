import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export default function UtilityPage({ page }) {
  return (
    <main className="min-h-screen">
      <SiteHeader />
      <section id="contenido" className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <nav className="mb-6 text-sm font-medium text-zinc-400" aria-label="Breadcrumb">
          <a className="hover:text-db-orange" href="/">
            Inicio
          </a>
          <span className="mx-2 text-zinc-600">/</span>
          <span className="text-zinc-200">{page.title}</span>
        </nav>
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          {page.title}
        </h1>
        <div className="mt-8 space-y-5 rounded-xl border border-white/10 bg-db-panel p-6 text-base leading-8 text-zinc-300 sm:p-8">
          {page.path === "/sobre-nosotros/" ? (
            <>
              <p>
                <strong>Dragon Ball HD Sin Límites</strong> es un proyecto independiente creado por
                fans en español para organizar de forma clara las series, sagas, películas y
                especiales del universo Dragon Ball.
              </p>
              <h2 className="pt-2 text-xl font-bold text-white">Qué hacemos</h2>
              <p>
                Mantenemos un índice ordenado por arcos oficiales (Saiyajin, Namek, Freezer,
                Androides, Cell, Majin Boo, Torneo del Poder y más) junto con guías prácticas para
                quienes empiezan a ver la serie o quieren evitar los episodios de relleno.
              </p>
              <h2 className="pt-2 text-xl font-bold text-white">Cómo funciona nuestro catálogo</h2>
              <p>
                Este sitio no aloja archivos de video en servidores propios. Cada ficha organiza la
                información del capítulo y muestra opciones de reproducción provenientes de
                proveedores externos cuya disponibilidad puede cambiar con el tiempo.
              </p>
              <h2 className="pt-2 text-xl font-bold text-white">Criterio editorial y derechos</h2>
              <p>
                Todas las guías de orden cronológico, listas de relleno y comparativas están
                escritas y revisadas en español natural para aportar contexto real. Dragon Ball y
                sus personajes son propiedad de Akira Toriyama, Bird Studio, Shueisha, Toei
                Animation y Fuji TV.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a href="/blog/" className="primary-button">Explorar guías</a>
                <a href="/contacto/" className="secondary-button">Contacto y avisos DMCA</a>
              </div>
            </>
          ) : page.path === "/politica-de-privacidad/" ? (
            <>
              <p>
                En Dragon Ball HD Sin Límites respetamos la privacidad de los visitantes. Este sitio
                funciona como un catálogo estático: no exigimos registro, ni solicitamos datos
                bancarios, ni almacenamos cuentas de usuario en servidores propios.
              </p>
              <h2 className="pt-2 text-xl font-bold text-white">Progreso guardado en tu navegador</h2>
              <p>
                Las funciones de «Marcar como visto» y «Continuar viendo» guardan el progreso
                únicamente en el almacenamiento local (localStorage) de tu propio dispositivo.
                Puedes borrarlo en cualquier momento desde la configuración de tu navegador.
              </p>
              <h2 className="pt-2 text-xl font-bold text-white">Servicios de terceros</h2>
              <p>
                Este portal utiliza herramientas de medición y publicidad de Google (Google Tag
                Manager y Google AdSense). Al reproducir un video externo, tu navegador se conecta
                directamente con el proveedor correspondiente, sujeto a sus propias políticas de
                privacidad y cookies.
              </p>
            </>
          ) : page.path === "/contacto/" ? (
            <>
              <p>
                Si encontraste un enlace roto, una sinopsis con error o un capítulo mal clasificado,
                ayuda a mantener el catálogo al día siguiendo estas indicaciones:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  Incluye la URL exacta del capítulo (por ejemplo:{" "}
                  <code>/capitulo/...</code>).
                </li>
                <li>Describe si falló la carga del servidor externo o la información de la ficha.</li>
                <li>
                  Para reportes de reproductores, indica qué número de opción probaste antes de
                  reportar.
                </li>
              </ul>
              <h2 className="pt-2 text-xl font-bold text-white">
                Avisos de derechos de autor (DMCA)
              </h2>
              <p>
                Dragon Ball HD Sin Límites respeta la propiedad intelectual de terceros y no aloja
                videos en sus propios servidores. Si eres titular de derechos o representante
                autorizado y solicitas la retirada de un enlace externo de nuestro índice, prepara
                la URL exacta de la ficha y la acreditación correspondiente para gestionar la
                revisión prioritaria a través del canal administrativo del dominio (
                <strong>admin@dragonballhdsinlimites.net</strong>).
              </p>
            </>
          ) : page.path === "/terminos-y-condiciones/" ? (
            <>
              <p>
                El uso de este sitio es gratuito y tiene fines informativos y de organización de
                catálogo. Al navegar por las páginas aceptas que los enlaces de reproducción y
                descarga pertenecen a servicios de terceros independientes.
              </p>
              <p>
                La disponibilidad, velocidad y calidad de cada reproductor dependen exclusivamente
                de su proveedor externo. Una ficha publicada en el índice no garantiza que todos sus
                enlaces permanezcan activos de forma permanente.
              </p>
            </>
          ) : (
            <>
              <p>
                Dragon Ball, Dragon Ball Z, Dragon Ball GT, Dragon Ball Kai, Dragon Ball Super y
                Super Dragon Ball Heroes, junto con sus logotipos y personajes, son marcas y obras
                protegidas de Akira Toriyama, Bird Studio, Shueisha, Toei Animation y Fuji TV.
              </p>
              <p>
                Este sitio es un proyecto informativo de fans sin afiliación oficial con los
                titulares de la franquicia ni con las plataformas externas de reproducción.
              </p>
            </>
          )}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
