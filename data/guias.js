export const guias = [
  {
    slug: "orden-cronologico-dragon-ball",
    title: "Orden cronológico completo para ver Dragon Ball (series, sagas y películas)",
    shortTitle: "Orden cronológico de Dragon Ball",
    description:
      "Descubre en qué orden ver Dragon Ball, Dragon Ball Z, Kai, Super, GT y sus películas canon sin perderte en la historia.",
    category: "Guía para empezar",
    readTime: "8 min de lectura",
    publishedDate: "2026-12-19",
    intro:
      "Una de las dudas más comunes entre quienes empiezan a ver Dragon Ball o quieren revivir la historia completa es el orden correcto. Entre remasterizaciones, líneas alternativas y películas fuera de la continuidad principal, es fácil equivocarse. Aquí tienes la ruta clara, explicada en español sencillo y pensada para disfrutar la historia de principio a fin.",
    toc: [
      { id: "ruta-rapida", label: "Ruta rápida recomendada" },
      { id: "tabla-orden", label: "Tabla cronológica completa" },
      { id: "kai-o-z", label: "¿Dragon Ball Z o Dragon Ball Kai?" },
      { id: "super-vs-gt", label: "Dónde encajan Super, GT y Heroes" },
      { id: "peliculas", label: "Cuándo ver las películas canon" },
    ],
    sections: [
      {
        id: "ruta-rapida",
        heading: "La ruta rápida si es tu primera vez",
        paragraphs: [
          "Si buscas seguir la historia principal tal como fue concebida por Akira Toriyama, empieza por Dragon Ball clásico (episodios 1 al 153). Ahí conoces la infancia de Goku, el origen de las Esferas del Dragón, sus primeros amigos y la transformación tonal que lleva hasta Piccolo Jr.",
          "Después salta a Dragon Ball Z (291 episodios) o a Dragon Ball Kai (su versión recortada y fiel al manga, sin relleno). Al terminar la saga de Majin Boo, continúa con Dragon Ball Super (131 episodios) y cierra con las películas Dragon Ball Super: Broly y Dragon Ball Super: Super Hero.",
        ],
        links: [
          { href: "/category/dragon-ball/", label: "Ir a Dragon Ball Clásico" },
          { href: "/category/dragon-ball-z/", label: "Ir a Dragon Ball Z" },
          { href: "/category/dragon-ball-super-latino/", label: "Ir a Dragon Ball Super Latino" },
        ],
      },
      {
        id: "tabla-orden",
        heading: "Tabla cronológica de todas las series",
        paragraphs: [
          "Esta tabla resume el orden de historia (no solo el año de estreno) para que puedas seguir la evolución de los personajes sin saltos bruscos.",
        ],
        table: {
          headers: ["Orden", "Serie o película", "Estado", "Ubicación en la historia"],
          rows: [
            ["1", "Dragon Ball (Clásico)", "Canon principal", "Infancia y juventud de Goku (años 749–756)"],
            ["2", "Dragon Ball Z o Dragon Ball Kai", "Canon principal", "Sagas Saiyajin, Freezer, Cell y Majin Boo (años 761–774)"],
            ["3", "Dragon Ball Super (1–131)", "Canon principal", "Entre la derrota de Majin Boo y el epílogo de DBZ"],
            ["4", "Dragon Ball Super: Broly", "Canon principal", "Justo después del Torneo del Poder"],
            ["5", "Dragon Ball Super: Super Hero", "Canon principal", "Años después de Broly, enfocado en Gohan y Piccolo"],
            ["6", "Epílogo de Dragon Ball Z (caps. 289–291)", "Canon original", "10 años después de vencer a Majin Boo"],
            ["Opcional", "Dragon Ball GT", "Línea alternativa", "Continuación televisiva de los 90 fuera del canon de Super"],
            ["Opcional", "Super Dragon Ball Heroes", "Promocional", "Aventuras no canon con viajeros del tiempo"],
          ],
        },
      },
      {
        id: "kai-o-z",
        heading: "¿Conviene ver Dragon Ball Z o Dragon Ball Kai?",
        paragraphs: [
          "No son historias distintas. Dragon Ball Kai cuenta exactamente la misma trama que Dragon Ball Z, pero elimina la mayor parte de los capítulos de relleno y acelera el ritmo de las batallas.",
          "Si tienes poco tiempo o te desesperan los episodios largos de miradas y diálogos repetidos, Kai es la mejor entrada. Si buscas la nostalgia exacta del doblaje latino clásico de los noventa y la banda sonora original de Shunsuke Kikuchi, Dragon Ball Z sigue siendo insustituible.",
        ],
        links: [
          { href: "/blog/dragon-ball-z-vs-dragon-ball-kai/", label: "Comparativa completa: DBZ vs Kai" },
        ],
      },
      {
        id: "super-vs-gt",
        heading: "Dónde encajan Dragon Ball GT y Heroes",
        paragraphs: [
          "Dragon Ball GT se estrenó en 1996 como una secuela creada por Toei Animation tras el final de Z, sin el guion principal del manga. Aunque no forma parte de la continuidad oficial de Dragon Ball Super, tiene momentos muy queridos como el Super Saiyajin 4, Baby y el cierre emotivo con Shenlong.",
          "Super Dragon Ball Heroes nació para promocionar un juego de cartas japonés. Mezcla transformaciones imposibles, universos paralelos y enemigos clásicos con nuevas formas. Mírala solo como entretenimiento extra cuando ya conozcas la historia principal.",
        ],
        links: [
          { href: "/category/dragon-ball-gt/", label: "Explorar Dragon Ball GT" },
          { href: "/category/dragon-ball-heroes/", label: "Explorar Dragon Ball Heroes" },
        ],
      },
      {
        id: "peliculas",
        heading: "Cuándo ver las películas sin arruinarte sorpresas",
        paragraphs: [
          "La mayoría de las películas clásicas de Dragon Ball Z suceden en líneas paralelas que no encajan exactamente con el calendario del anime. Puedes verlas al terminar la saga que les corresponde por nivel de poder.",
          "En cambio, La Batalla de los Dioses y La Resurrección de Freezer están adaptadas en los primeros 27 capítulos de Dragon Ball Super. Cuando termines el episodio 131 de Super, pasa directo a Dragon Ball Super: Broly y luego a Super Hero.",
        ],
        links: [
          { href: "/blog/peliculas-canon-de-dragon-ball/", label: "Lista de películas canon y no canon" },
          { href: "/dragon-ball-todas-las-peliculas-y-especiales/", label: "Ver sección de películas y especiales" },
        ],
      },
    ],
    faqs: [
      {
        question: "¿Puedo saltarme Dragon Ball clásico e ir directo a Dragon Ball Z?",
        answer:
          "Sí puedes entender la historia básica desde Z, pero te pierdes el origen de la amistad entre Goku, Bulma, Krilin, Yamcha y Piccolo. Ver el clásico hace que los sacrificios y regresos en Z tengan mucho más peso.",
      },
      {
        question: "¿Dragon Ball Super va antes o después de Dragon Ball GT?",
        answer:
          "No comparten la misma continuidad. Super ocurre entre la pelea contra Majin Boo y el final original de Z. GT ocurre varios años después del final de Z, en una línea alternativa.",
      },
    ],
  },
  {
    slug: "capitulos-de-relleno-dragon-ball-z",
    title: "Capítulos de relleno de Dragon Ball Z: lista completa por saga",
    shortTitle: "Relleno de Dragon Ball Z",
    description:
      "Consulta qué episodios de Dragon Ball Z son relleno exclusivo del anime, cuáles sí vale la pena ver y cuáles puedes saltar sin perder la historia.",
    category: "Guía DBZ",
    readTime: "7 min de lectura",
    publishedDate: "2026-12-19",
    intro:
      "Dragon Ball Z tiene 291 episodios, pero no todos provienen del manga original de Akira Toriyama. Muchos fueron añadidos por el estudio para darle tiempo al manga de avanzar. Saber cuáles son relleno te ayuda a ahorrar horas o a elegir los episodios cómicos que sí valen la pena.",
    toc: [
      { id: "que-es-relleno", label: "Qué es el relleno y por qué existe" },
      { id: "lista-relleno", label: "Lista de relleno por saga" },
      { id: "cuales-no-saltar", label: "Relleno que sí vale la pena ver" },
      { id: "consejo-kai", label: "Alternativa sin relleno: Dragon Ball Kai" },
    ],
    sections: [
      {
        id: "que-es-relleno",
        heading: "¿Qué significa que un capítulo sea de relleno?",
        paragraphs: [
          "Un capítulo de relleno es una historia creada únicamente para la televisión que no modifica el curso principal del manga. En Dragon Ball Z esto suele notarse en misiones secundarias durante el viaje a Namek, entrenamientos extendidos o sagas completas entre arcos principales.",
          "En las fichas de capítulos de Dragon Ball Z de este sitio marcamos con una etiqueta clara si el episodio corresponde al canon o a la lista habitual de relleno para que decidas antes de reproducirlo.",
        ],
      },
      {
        id: "lista-relleno",
        heading: "Lista completa de episodios de relleno en Dragon Ball Z",
        paragraphs: [
          "Estos son los bloques y capítulos individuales que puedes omitir si quieres avanzar únicamente por la historia principal.",
        ],
        table: {
          headers: ["Saga", "Capítulos de relleno", "Cantidad", "Resumen rápido"],
          rows: [
            ["Saiyajin", "9 al 16", "8", "Entrenamiento de Gohan en la naturaleza y el Camino de la Serpiente"],
            ["Namek / Freezer", "39 al 44 y 100", "7", "Planetas falsos en el viaje espacial y escenas extendidas de Namek"],
            ["Garlic Jr.", "108 al 117", "10", "Arco completo de relleno entre Freezer y los Androides"],
            ["Androides / Cell", "124, 125 y 170 al 174", "7", "Episodio de la escuela de manejo y la espera previa a los Juegos de Cell"],
            ["Torneo del Otro Mundo", "195 al 199", "5", "Goku compite contra Paikuhan en el Otro Mundo"],
            ["Gran Saiyaman", "200 al 204", "5", "Vida escolar de Gohan en la Ciudad Satán antes del torneo"],
            ["Majin Boo / Final", "274 y 288", "2", "Combates breves añadidos y fiesta final antes del epílogo"],
          ],
        },
        links: [
          { href: "/category/dragon-ball-z/", label: "Explorar todos los capítulos de Dragon Ball Z" },
        ],
      },
      {
        id: "cuales-no-saltar",
        heading: "Los episodios de relleno que SÍ vale la pena ver",
        paragraphs: [
          "No todo el relleno es malo. El capítulo 125, en el que Goku y Piccolo intentan sacar su licencia de conducir, es considerado por muchos fans como uno de los episodios más divertidos de toda la franquicia.",
          "También destaca el Torneo del Otro Mundo (195 al 199), porque presenta a Paikuhan, ofrece combates muy dinámicos y sirve como puente entretenido entre el final de Cell y la saga de Majin Boo.",
        ],
      },
      {
        id: "consejo-kai",
        heading: "Si quieres cero relleno sin revisar listas",
        paragraphs: [
          "La forma más práctica de evitar el relleno sin ir saltando números de episodio es ver Dragon Ball Kai. Comprime las tres primeras sagas en 98 episodios con un ritmo mucho más ágil y respeta la estructura del manga original.",
        ],
        links: [
          { href: "/category/dragon-ball-kai/", label: "Ver Dragon Ball Kai" },
          { href: "/blog/dragon-ball-z-vs-dragon-ball-kai/", label: "Comparativa DBZ vs Kai" },
        ],
      },
    ],
    faqs: [
      {
        question: "¿La saga de Garlic Jr. es necesaria para entender la Saga de los Androides?",
        answer:
          "No. Puedes terminar la Saga de Freezer en el capítulo 107 y pasar directo al 118 cuando regresa Freezer a la Tierra junto con su padre y aparece el joven del futuro.",
      },
      {
        question: "¿Cuántos episodios se ahorran al saltar el relleno de DBZ?",
        answer:
          "Al omitir los 44 episodios listados ahorras más de 14 horas de reproducción sin perder eventos clave de la historia principal.",
      },
    ],
  },
  {
    slug: "peliculas-canon-de-dragon-ball",
    title: "¿Qué películas de Dragon Ball son canon y cuáles no? Lista clara",
    shortTitle: "Películas canon de Dragon Ball",
    description:
      "Separación clara entre las películas clásicas de Dragon Ball Z y las películas que sí forman parte de la historia oficial (canon).",
    category: "Guía de películas",
    readTime: "6 min de lectura",
    publishedDate: "2026-12-19",
    intro:
      "A lo largo de más de tres décadas se han estrenado más de veinte películas de Dragon Ball. Muchas tienen peleas memorables y villanos icónicos como Cooler, Broly clásico o Janemba, pero casi ninguna encaja en la línea temporal oficial. Esta guía separa las canon de las no canon para que sepas qué estás viendo.",
    toc: [
      { id: "peliculas-canon", label: "Las películas que SÍ son canon" },
      { id: "clasicas-no-canon", label: "Películas clásicas de DBZ (no canon)" },
      { id: "especiales-tv", label: "Especiales de TV que sí valen oro" },
    ],
    sections: [
      {
        id: "peliculas-canon",
        heading: "Películas que SÍ forman parte del canon oficial",
        paragraphs: [
          "Dentro de la continuidad principal moderna existen cuatro largometrajes clave. Los dos primeros fueron adaptados después en forma de episodios en Dragon Ball Super, mientras que los dos últimos continúan la historia directamente después del episodio 131.",
        ],
        table: {
          headers: ["Película", "Año", "Relación con el anime"],
          rows: [
            ["Dragon Ball Z: La Batalla de los Dioses", "2013", "Equivale a los capítulos 1 al 14 de Super (versión cine más ágil)"],
            ["Dragon Ball Z: La Resurrección de Freezer", "2015", "Equivale a los capítulos 15 al 27 de Super"],
            ["Dragon Ball Super: Broly", "2018", "Secuela directa del Torneo del Poder; canon oficial de Broly"],
            ["Dragon Ball Super: Super Hero", "2022", "Secuela directa de Broly; protagonizada por Gohan y Piccolo"],
          ],
        },
        links: [
          { href: "/dragon-ball-todas-las-peliculas-y-especiales/", label: "Ver catálogo de películas y especiales" },
        ],
      },
      {
        id: "clasicas-no-canon",
        heading: "Películas clásicas de Dragon Ball Z (historias paralelas)",
        paragraphs: [
          "Las trece películas originales de Dragon Ball Z estrenadas entre 1989 y 1995 ocurren en realidades alternas. Son perfectas para una tarde de nostalgia porque van directo a la acción, duran alrededor de una hora y presentan diseños de villanos legendarios.",
          "Entre las más recomendadas por los fans están: Los rivales más poderosos (Cooler), La galaxia corre peligro (Bojack), Guerra en dos mundos (Janemba y el debut en cine de Gogeta) y El ataque del dragón (Tapion y Hirudegarn).",
        ],
      },
      {
        id: "especiales-tv",
        heading: "Especiales de TV que enriquecen la historia",
        paragraphs: [
          "Además de las películas de cine, existen especiales de televisión muy queridos como La batalla del padre de Goku (Bardock) y Un futuro diferente: Gohan y Trunks. Aunque algunos detalles de Bardock fueron reinterpretados en Dragon Ball Super: Broly, ambos especiales son clásicos indispensables.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Broly de 1993 es el mismo que el de Dragon Ball Super: Broly?",
        answer:
          "No. La película de 1993 es una historia no canon de DBZ. Dragon Ball Super: Broly (2018) reinicia al personaje desde cero con un trasfondo distinto y sí es oficial dentro de la historia principal.",
      },
      {
        question: "¿Cooler o Janemba aparecen en el canon de Dragon Ball Super?",
        answer:
          "Hasta ahora siguen siendo personajes exclusivos de las películas clásicas de Dragon Ball Z y de entregas promocionales como Super Dragon Ball Heroes.",
      },
    ],
  },
  {
    slug: "todas-las-transformaciones-de-goku",
    title: "Todas las transformaciones de Goku en orden: del Ozaru al Ultra Instinto",
    shortTitle: "Transformaciones de Goku",
    description:
      "Recorrido ordenado por cada transformación y técnica de Goku en Dragon Ball, DBZ, GT y Super, con su papel en la historia.",
    category: "Personajes y lore",
    readTime: "8 min de lectura",
    publishedDate: "2026-12-19",
    intro:
      "La evolución de Goku es uno de los pilares de Dragon Ball. Desde el mono gigante de su infancia hasta los estados divinos del Torneo del Poder, cada transformación marcó una generación de fans y un cambio en el diseño de las peleas.",
    toc: [
      { id: "etapa-clasica", label: "Etapa clásica y Kaioken" },
      { id: "super-saiyajin", label: "Línea Super Saiyajin (1, 2, 3 y 4)" },
      { id: "etapa-divina", label: "Transformaciones divinas de Super" },
      { id: "ultra-instinto", label: "Ultra Instinto (Doctrina Egoísta)" },
    ],
    sections: [
      {
        id: "etapa-clasica",
        heading: "Ozaru y Kaioken: los primeros multiplicadores",
        paragraphs: [
          "Antes del cabello dorado, el único estado de transformación de Goku era el Ozaru (mono gigante), activado al mirar la luna llena mientras conservaba su cola saiyajin. Aunque multiplicaba su poder diez veces, lo hacía perder el control.",
          "En la Saga Saiyajin de Dragon Ball Z, Kaiosama le enseña el Kaioken. Técnicamente es una técnica y no una transformación biológica, pero permitió a Goku multiplicar su fuerza y velocidad a cambio de un desgaste físico extremo frente a Vegeta y Freezer.",
        ],
        links: [
          { href: "/category/dragon-ball/", label: "Ver Dragon Ball Clásico" },
          { href: "/category/dragon-ball-z/", label: "Ver Saga Saiyajin en DBZ" },
        ],
      },
      {
        id: "super-saiyajin",
        heading: "La línea clásica: Super Saiyajin 1, 2, 3 y 4",
        paragraphs: [
          "El Super Saiyajin original nació en Namek tras la muerte de Krilin a manos de Freezer. Se convirtió en la escena más icónica del anime mundial. Más tarde aparecieron el Super Saiyajin 2 (perfeccionado en la batalla contra Vegeta Majin) y el Super Saiyajin 3 (mostrado por primera vez frente a Majin Boo, con enorme desgaste de energía).",
          "En la continuidad alternativa de Dragon Ball GT, Goku alcanza el Super Saiyajin 4 al dominar el poder del Ozaru dorado con conciencia humana. Aunque no aparece en Super, sigue teniendo un diseño muy querido por la comunidad.",
        ],
        links: [
          { href: "/category/dragon-ball-gt/", label: "Ver Dragon Ball GT" },
        ],
      },
      {
        id: "etapa-divina",
        heading: "Super Saiyajin Dios y Super Saiyajin Blue",
        paragraphs: [
          "Con la llegada de Bills, Goku necesitó un nuevo tipo de energía: el ki divino. El Super Saiyajin Dios (cabello rojo y complexión más delgada) debutó mediante un ritual de seis saiyajin de corazón puro.",
          "Al aprender a controlar esa energía divina junto con Whis, Goku y Vegeta alcanzaron el Super Saiyajin Dios Super Saiyajin, abreviado como Super Saiyajin Blue. En el anime, Goku incluso logró combinarlo con el Kaioken durante los combates contra Hit y Jiren.",
        ],
        links: [
          { href: "/category/dragon-ball-super-latino/", label: "Ver Dragon Ball Super en Audio Latino" },
        ],
      },
      {
        id: "ultra-instinto",
        heading: "Ultra Instinto: la cima del anime en el Torneo del Poder",
        paragraphs: [
          "A diferencia de las fases basadas en ira, el Ultra Instinto (Doctrina Egoísta) permite que el cuerpo reaccione por sí solo sin pasar por el pensamiento consciente. Goku despierta la señal durante su pelea contra Jiren y alcanza la forma plateada en la recta final del Torneo del Poder.",
        ],
        links: [
          { href: "/blog/guia-sagas-dragon-ball-super/", label: "Leer guía de las sagas de Super" },
        ],
      },
    ],
    faqs: [
      {
        question: "¿El Kaioken es una transformación?",
        answer:
          "No. Es una técnica marcial creada por Kaiosama que aumenta temporalmente el ki del usuario a costa de dañar su cuerpo si excede su límite.",
      },
      {
        question: "¿Cuál es la forma más fuerte de Goku en el anime de Dragon Ball Super?",
        answer:
          "El Ultra Instinto completo (cabello plateado) visto en el desenlace del Torneo del Poder es su estado más poderoso en la versión animada.",
      },
    ],
  },
  {
    slug: "dragon-ball-z-vs-dragon-ball-kai",
    title: "Dragon Ball Z vs Dragon Ball Kai: diferencias reales y cuál conviene ver",
    shortTitle: "DBZ vs Dragon Ball Kai",
    description:
      "Comparamos duración, ritmo, relleno, censura, animación y doblaje latino entre Dragon Ball Z y Dragon Ball Kai.",
    category: "Comparativa",
    readTime: "6 min de lectura",
    publishedDate: "2026-12-19",
    intro:
      "Muchos usuarios nos preguntan si Dragon Ball Kai es una temporada nueva o si reemplaza a Dragon Ball Z. La respuesta corta es que cuentan la misma historia, pero la experiencia cambia bastante dependiendo de si priorizas nostalgia o ritmo.",
    toc: [
      { id: "comparativa", label: "Tabla comparativa directa" },
      { id: "ritmo-y-relleno", label: "Ritmo y eliminación de relleno" },
      { id: "doblaje-musica", label: "Doblaje latino y banda sonora" },
      { id: "cual-elegir", label: "Veredicto: cuál te conviene" },
    ],
    sections: [
      {
        id: "comparativa",
        heading: "Comparativa rápida entre DBZ y Kai",
        paragraphs: [
          "Usa esta tabla para elegir en segundos qué versión encaja mejor con lo que buscas.",
        ],
        table: {
          headers: ["Aspecto", "Dragon Ball Z", "Dragon Ball Kai"],
          rows: [
            ["Episodios totales", "291 episodios", "167 episodios (incluyendo Final Chapters)"],
            ["Relleno", "Aproximadamente 44 capítulos extra", "Mínimo; muy fiel al manga"],
            ["Imagen", "Formato clásico 4:3 de TV", "Remasterización HD en líneas más nítidas"],
            ["Ritmo de peleas", "Más pausado, con tensión larga", "Mucho más rápido y directo"],
            ["Factor nostalgia", "Máximo (música y doblaje original)", "Alto en Final Chapters, distinto en inicio"],
          ],
        },
        links: [
          { href: "/category/dragon-ball-z/", label: "Ver Dragon Ball Z" },
          { href: "/category/dragon-ball-kai/", label: "Ver Dragon Ball Kai" },
        ],
      },
      {
        id: "ritmo-y-relleno",
        heading: "Ritmo narrativo: la mayor diferencia práctica",
        paragraphs: [
          "En Dragon Ball Z la pelea final de Goku contra Freezer en Namek dura mucho más porque se intercalan episodios largos de espera y escenas añadidas en la Tierra. En Kai ese mismo tramo avanza sin desvíos y se siente mucho más cercano a leer el manga.",
        ],
      },
      {
        id: "doblaje-musica",
        heading: "Doblaje latino y música",
        paragraphs: [
          "El doblaje original de Dragon Ball Z es parte de la cultura popular de Latinoamérica. En la primera tanda de Kai hubo cambios importantes de reparto en la versión para TV, lo que hizo que muchos fans prefirieran volver a Z clásico. Aun así, en Final Chapters (la saga de Majin Boo) regresaron varias de las voces clásicas.",
        ],
      },
      {
        id: "cual-elegir",
        heading: "Entonces, ¿cuál deberías ver?",
        paragraphs: [
          "Elige Dragon Ball Z si quieres la experiencia original completa con su música y doblaje icónico de los noventa (puedes ayudarte de nuestra lista de relleno). Elige Dragon Ball Kai si quieres ponerte al día rápido con el canon o volver a ver las sagas principales en menos tiempo.",
        ],
        links: [
          { href: "/blog/capitulos-de-relleno-dragon-ball-z/", label: "Ver lista de relleno de DBZ" },
        ],
      },
    ],
    faqs: [
      {
        question: "¿Si veo Dragon Ball Kai me pierdo algo importante de la historia?",
        answer:
          "No. Todo lo esencial del manga original está incluido en Kai, y luego puedes pasar directamente a Dragon Ball Super sin problema.",
      },
    ],
  },
  {
    slug: "guia-sagas-dragon-ball-super",
    title: "Guía completa de las sagas de Dragon Ball Super (audio latino y sub)",
    shortTitle: "Guía de Dragon Ball Super",
    description:
      "Resumen ordenado de los 5 arcos de Dragon Ball Super, cuántos capítulos tiene cada uno y cómo verla en latino o subtitulado.",
    category: "Guía Super",
    readTime: "6 min de lectura",
    publishedDate: "2026-12-19",
    intro:
      "Dragon Ball Super retomó la historia oficial más de diez años después de la derrota de Majin Boo y amplió el universo de Akira Toriyama con doce universos, dioses de la destrucción, ángeles y nuevas transformaciones. Aquí tienes el mapa completo de sus cinco sagas.",
    toc: [
      { id: "cinco-sagas", label: "Las 5 sagas en orden" },
      { id: "latino-vs-sub", label: "Audio latino vs subtitulado" },
      { id: "despues-de-super", label: "Qué ver después del capítulo 131" },
    ],
    sections: [
      {
        id: "cinco-sagas",
        heading: "Los 5 arcos de Dragon Ball Super",
        paragraphs: [
          "La serie consta de 131 episodios divididos en cinco grandes arcos. Puedes elegir si prefieres saltarte las dos primeras sagas viendo las películas de 2013 y 2015, aunque la serie añade escenas cómicas y de desarrollo.",
        ],
        table: {
          headers: ["Arco", "Episodios", "Punto clave"],
          rows: [
            ["La Batalla de los Dioses", "1 al 14", "Bills y Whis llegan a la Tierra; debut del Super Saiyajin Dios"],
            ["La Resurrección de Freezer", "15 al 27", "Regreso de Freezer dorado y debut del Super Saiyajin Blue"],
            ["Torneo del Universo 6", "28 al 46", "Aparecen Champa, Hit y los saiyajin del Universo 6"],
            ["Trunks del Futuro / Goku Black", "47 al 76", "La saga más oscura de Super, con Zamasu y el regreso de Vegetto"],
            ["Supervivencia Universal", "77 al 131", "El Torneo del Poder entre ocho universos y el Ultra Instinto"],
          ],
        },
        links: [
          { href: "/category/dragon-ball-super-latino/", label: "Ver Dragon Ball Super (Audio Latino)" },
          { href: "/category/dragon-ball-super-sub/", label: "Ver Dragon Ball Super (Subtitulado)" },
        ],
      },
      {
        id: "latino-vs-sub",
        heading: "¿Ver Dragon Ball Super en audio latino o subtitulado?",
        paragraphs: [
          "Si creciste con Mario Castañeda, René García y Carlos Segundo, la versión en audio latino conserva esa química clásica. Si prefieres escuchar las voces originales japonesas y la interpretación de Masako Nozawa tal como se emitió en Japón, la categoría subtitulada incluye los episodios en idioma original.",
        ],
      },
      {
        id: "despues-de-super",
        heading: "Qué ver al terminar el episodio 131",
        paragraphs: [
          "Cuando termine el Torneo del Poder, el siguiente paso oficial es la película Dragon Ball Super: Broly y después Dragon Ball Super: Super Hero. Ambas forman parte de la línea principal y continúan la evolución de Goku, Vegeta, Gohan y Piccolo.",
        ],
        links: [
          { href: "/blog/peliculas-canon-de-dragon-ball/", label: "Ver guía de películas canon" },
          { href: "/blog/orden-cronologico-dragon-ball/", label: "Volver al orden cronológico completo" },
        ],
      },
    ],
    faqs: [
      {
        question: "¿Cuántos capítulos tiene Dragon Ball Super?",
        answer:
          "El anime televisivo de Dragon Ball Super tiene 131 capítulos completos, divididos en cinco sagas principales.",
      },
      {
        question: "¿Cuál es la mejor saga de Dragon Ball Super?",
        answer:
          "Entre los fans suelen destacar la saga de Goku Black por su tensión e historia de Trunks, y el Torneo del Poder por sus combates decisivos y la llegada del Ultra Instinto.",
      },
    ],
  },
];

export function getGuiaBySlug(slug) {
  return guias.find((g) => g.slug === slug) || null;
}
